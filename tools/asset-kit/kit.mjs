import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const normalized = id => id?.replace(/^store_/, '').toLowerCase();
const safePath = key => typeof key === 'string' && key.split('/').every(part => /^[a-z0-9][a-z0-9._-]*$/i.test(part));

export function credentials(env, access) {
  const prefix = access === 'private' ? 'ORIGINALS'
    : env.DELIVERY_STORE_ID || env.DELIVERY_BLOB_STORE_ID ? 'DELIVERY' : 'PUBLISHED';
  const storeId = env[prefix + '_BLOB_STORE_ID'] || env[prefix + '_STORE_ID'];
  if (!storeId || !/^(store_)?[a-z0-9]+$/i.test(storeId))
    throw Error('Set ' + prefix + '_BLOB_STORE_ID on this project');
  const token = env[prefix + '_BLOB_READ_WRITE_TOKEN'];
  if (token && !env.VERCEL_OIDC_TOKEN) {
    if (normalized(token.split('_')[3]) !== normalized(storeId))
      throw Error(prefix + ' token and store ID disagree');
    return { storeId, token };
  }
  // Never let the SDK silently fall back to another project's default write token.
  if (env.BLOB_READ_WRITE_TOKEN && !env.VERCEL_OIDC_TOKEN)
    throw Error('Remove the default Blob token and use project OIDC');
  return { storeId };
}

export function plan(catalog, ids, sourcesOnly = false) {
  if (!ids.length) throw Error('Specify at least one asset ID');
  const seen = new Set();
  const objects = [];
  for (const id of new Set(ids)) {
    const matches = catalog.filter(item => item.id === id);
    if (matches.length !== 1) throw Error('Unknown or ambiguous ID: ' + id);
    const item = matches[0];
    if (!sourcesOnly && (!item.approved || !item.variants.length))
      throw Error('Publication blocked: ' + id);
    function add(record, access) {
      const path = (access === 'private' ? 'media-source/' : 'media-public/') + record.objectKey;
      if (!safePath(path) || !/^[a-f0-9]{64}$/.test(record.sha256) ||
          !record.objectKey.includes(record.sha256.slice(0, 16)) ||
          !Number.isSafeInteger(record.bytes) || record.bytes <= 0 ||
          !/^[\w.+-]+\/[\w.+-]+$/.test(record.mimeType))
        throw Error('Invalid immutable object for ' + id);
      if (seen.has(path)) throw Error('Duplicate path: ' + path);
      seen.add(path);
      objects.push({ id, access, path, bytes: record.bytes, sha256: record.sha256, mimeType: record.mimeType });
    }
    add(item.source, 'private');
    if (!sourcesOnly) for (const variant of item.variants) add(variant, 'public');
  }
  return objects;
}

export function checked(object, bytes) {
  if (bytes.length !== object.bytes || digest(bytes) !== object.sha256)
    throw Error('Checksum mismatch: ' + object.path);
  return bytes;
}

// A public URL may temporarily return a miss immediately after a write. Only
// retry a missing response for known files. Never retry mismatches or denials.
async function publicBytes(o, base, request) {
  for (const delay of [0, 250, 1000, 3000, 6000]) {
    if (delay) await new Promise(resolve => setTimeout(resolve, delay));
    const response = await request(base + '/' + o.path, { redirect: 'error', signal: AbortSignal.timeout(30000) });
    if (response.status === 404) {
      await response.body?.cancel();
      continue;
    }
    if (response.status !== 200 || response.headers.get('content-type')?.split(';')[0] !== o.mimeType)
      throw Error('Public delivery failed (' + response.status + '): ' + o.path);
    return checked(o, Buffer.from(await response.arrayBuffer()));
  }
  throw Error('Public delivery still missing after retries: ' + o.path);
}

export function blobStore(sdk, env, publicNeeded, request = fetch) {
  const originals = credentials(env, 'private');
  const published = publicNeeded ? credentials(env, 'public') : null;
  if (published && normalized(originals.storeId) === normalized(published.storeId))
    throw Error('Separate private and public stores required');
  const base = published ? 'https://' + normalized(published.storeId) + '.public.blob.vercel-storage.com' : null;
  function options(o) {
    if (o.access === 'private') return { ...originals, access: 'private' };
    if (o.access === 'public' && published) return { ...published, access: 'public' };
    throw Error('Unexpected store');
  }
  return {
    async read(o) {
      const auth = options(o);
      if (o.access === 'public') {
        // Check the store API first so we don't cache a CDN miss before uploading.
        try {
          await sdk.head(o.path, auth);
        } catch (err) {
          if (err instanceof sdk.BlobNotFoundError) return null;
          throw err;
        }
        return publicBytes(o, base, request);
      }
      const result = await sdk.get(o.path, { ...auth, useCache: false });
      if (result === null) return null;
      if (result.statusCode !== 200 || result.blob.contentType.split(';')[0] !== o.mimeType)
        throw Error('Unexpected response or MIME type: ' + o.path);
      return Buffer.from(await new Response(result.stream).arrayBuffer());
    },
    async write(o, bytes) {
      await sdk.put(o.path, bytes, {
        ...options(o), addRandomSuffix: false, allowOverwrite: false,
        contentType: o.mimeType, cacheControlMaxAge: o.access === 'public' ? 31536000 : 60,
        multipart: o.bytes > 10 * 1024 * 1024,
      });
    },
    async preview(o) {
      if (o.access !== 'private') throw Error('Expected a private original');
      const validUntil = Date.now() + 10 * 60 * 1000;
      const token = await sdk.issueSignedToken({ ...originals, pathname: o.path, operations: ['get'], validUntil });
      const { presignedUrl } = await sdk.presignUrl(token, {
        access: 'private', operation: 'get', pathname: o.path, validUntil,
      });
      return { presignedUrl, validUntil };
    },
    async verifyPrivacy(o) {
      if (o.access !== 'private') throw Error('Expected a private original');
      const url = 'https://' + normalized(originals.storeId) + '.private.blob.vercel-storage.com/' + o.path;
      const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
      await response.body?.cancel();
      if (![401, 403, 404].includes(response.status)) throw Error('Private access check failed: ' + o.path);
    },
    base,
  };
}

// Preflight the entire selection. A bad local file or unexpected remote value must
// block the batch before the first write. A rerun completes interrupted uploads.
export async function sync(objects, remote, load) {
  const missing = [];
  for (const o of objects) {
    const data = await remote.read(o);
    if (data !== null) checked(o, data);
    else if (!load) throw Error('Missing remote object: ' + o.path);
    else {
      checked(o, await load(o));
      missing.push(o);
    }
  }
  for (const o of missing) {
    const bytes = checked(o, await load(o));
    try {
      await remote.write(o, bytes);
    } catch (err) {
      // Two publishers may race. Only an identical, readable object counts as success.
      const found = await remote.read(o);
      if (found === null) throw err;
      checked(o, found);
      continue;
    }
    const data = await remote.read(o);
    if (data === null) throw Error('Missing after upload: ' + o.path);
    checked(o, data);
  }
  return { verified: objects.length, alreadyPresent: objects.length - missing.length };
}

export const fromDisk = root => o => readFile(join(root, o.path));

export async function backup(objects, remote, root) {
  for (const o of objects) {
    const bytes = await remote.read(o);
    if (bytes === null) throw Error('Missing remote object: ' + o.path);
    checked(o, bytes);
    const path = join(root, o.path);
    await mkdir(dirname(path), { recursive: true });
    try {
      await writeFile(path, bytes, { flag: 'wx', mode: 0o600 });
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
    checked(o, await readFile(path));
  }
  const manifest = JSON.stringify(objects, null, 2) + '\n';
  const path = join(root, digest(manifest) + '.json');
  await writeFile(path, manifest, { mode: 0o600, flag: 'wx' }).catch(async error => {
    if (error.code !== 'EEXIST' || await readFile(path, 'utf8') !== manifest) throw error;
  });
  return { verified: objects.length, manifest: path };
}

export async function publicCheck(objects, base, request = fetch) {
  if (!/^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com$/.test(base))
    throw Error('Expected the public Blob store origin');
  const delivered = [];
  for (const o of objects.filter(o => o.access === 'public')) {
    await publicBytes(o, base, request);
    delivered.push(o.path);
  }
  if (!delivered.length) throw Error('No public objects');
  return { base, delivered };
}
