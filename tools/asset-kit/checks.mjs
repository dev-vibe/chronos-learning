import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { backup, blobStore, digest, fromDisk, plan, publicCheck, sync } from './kit.mjs';
import { run } from './cli.mjs';

const data = Buffer.from('approved image');
const object = { mimeType: 'image/webp', bytes: data.length, sha256: digest(data),
  objectKey: 'art/scene/' + digest(data) + '.webp' };
const catalog = [{ id: 'hero', label: 'Sunrise', approved: true, source: object, variants: [object] }];
const objects = plan(catalog, ['hero']);
const load = async () => data;
const env = { ORIGINALS_BLOB_STORE_ID: 'store_one', PUBLISHED_BLOB_STORE_ID: 'store_two' };
function memory() {
  const values = new Map();
  return { values, read: async o => values.get(o.path) ?? null,
    write: async (o, bytes) => { assert.ok(!values.has(o.path)); values.set(o.path, bytes); } };
}

test('reject empty, unknown, duplicate, unsafe, mutable and unapproved selections', () => {
  assert.throws(() => plan(catalog, []));
  assert.throws(() => plan(catalog, ['hero','typo']));
  assert.throws(() => plan([...catalog,...catalog], ['hero']));
  for (const key of ['../' + object.objectKey, 'hero.jpg', 'a\\b/' + digest(data), 'https://host/' + digest(data)]) {
    assert.throws(() => plan([{ ...catalog[0], source: { ...object, objectKey: key } }], ['hero']));
  }
  const blocked = [{ ...catalog[0], approved: false }];
  assert.throws(() => plan(blocked, ['hero']), /blocked/);
  assert.equal(plan(blocked, ['hero'], true)[0].access, 'private');
});

test('safe defaults for agents and preview builds', async () => {
  assert.equal((await run({ catalog }, ['search','sun']))[0].id, 'hero');
  await assert.rejects(run({ catalog }, ['publish']), /Specify/);
  await assert.rejects(run({ catalog }, ['restore','hero'], { VERCEL_ENV: 'preview' }), /disabled/);
  assert.throws(() => blobStore({}, { ...env, PUBLISHED_BLOB_STORE_ID: 'one' }, true), /Separate/);
  assert.throws(() => blobStore({}, { ...env, BLOB_READ_WRITE_TOKEN: 'fallback' }, true), /default/);
  assert.throws(() => blobStore({}, { ...env, ORIGINALS_BLOB_READ_WRITE_TOKEN: 'test_only_for_two' }, true), /disagree/);
  assert.throws(() => blobStore({}, {}, false), /ORIGINALS/);
});

test('explicit stores, immutable uploads and a ten-minute single-file private preview', async () => {
  const writes = [];
  const remote = blobStore({
    put: async (key, bytes, opts) => writes.push([key, opts]),
    issueSignedToken: async opts => {
      assert.equal(opts.storeId, 'store_one');
      assert.deepEqual(opts.operations, ['get']);
      assert.equal(opts.pathname, objects[0].path);
      return {};
    },
    presignUrl: async (_, opts) => {
      assert.equal(opts.access, 'private');
      assert.equal(opts.operation, 'get');
      assert.ok(opts.validUntil - Date.now() <= 600000);
      return { presignedUrl: 'signed' };
    },
  }, env, true);
  for (const o of objects) await remote.write(o, data);
  assert.deepEqual(writes.map(([, v]) => [v.storeId,v.access,v.allowOverwrite,v.addRandomSuffix]),
    [['store_one','private',false,false],['store_two','public',false,false]]);
  assert.equal((await remote.preview(objects[0])).presignedUrl, 'signed');
  await assert.rejects(remote.preview(objects[1]));
});

test('preflight checks all local and remote bytes before mutations', async () => {
  const store = memory();
  await assert.rejects(sync(objects, store, async o => o.access === 'private' ? data : Buffer.alloc(0)), /Checksum/);
  assert.equal(store.values.size, 0);
  store.values.set(objects[1].path, Buffer.from('unexpected'));
  await assert.rejects(sync(objects, store, load), /Checksum/);
  assert.equal(store.values.size, 1);
  await assert.rejects(sync(objects, { ...store, read() { throw Error('403'); } }, load), /403/);
  await assert.rejects(sync(objects, memory()), /Missing remote/);
});

test('verified reruns, interrupted and concurrent uploads', async () => {
  const store = memory();
  const first = await sync(objects, store, load);
  assert.equal(first.verified, 2);
  assert.equal((await sync(objects, store)).alreadyPresent, 2);
  const race = memory();
  await sync(objects, { ...race, async write(o, bytes) { await race.write(o, bytes); throw Error('409'); } }, load);
  await assert.rejects(sync(objects, { ...memory(), async write() {} }, load), /Missing after/);
  await assert.rejects(sync(objects, { ...memory(), async write() { throw Error('denied'); } }, load), /denied/);
});

test('only anonymous, correct public images yield a delivery receipt', async () => {
  const base = 'https://two.public.blob.vercel-storage.com';
  const receipt = await publicCheck(objects, base, async url => {
    assert.equal(url, base + '/' + objects[1].path);
    return new Response(data, { headers: { 'Content-Type': 'image/webp' } });
  });
  assert.deepEqual(receipt.delivered, [objects[1].path]);
  await assert.rejects(publicCheck(objects, base, async () => new Response('HTML')), /delivery/);
  await assert.rejects(publicCheck(objects, 'https://example.com'), /origin/);
});

test('verified backup, restore to a fresh store and refusal of corrupted backups', async () => {
  const root = await mkdtemp(join(tmpdir(), 'kit-'));
  try {
    const store = memory();
    await sync(objects, store, load);
    const saved = await backup(objects, store, root);
    assert.deepEqual(await backup(objects, store, root), saved);
    const restored = memory();
    await sync(objects, restored, fromDisk(root));
    assert.deepEqual(restored.values, store.values);
    await writeFile(join(root, objects[0].path), 'bad');
    await assert.rejects(sync(objects, memory(), fromDisk(root)), /Checksum/);
    await assert.rejects(backup(objects, store, root), /Checksum/);
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('standalone game: register, block drafts, verify files and reject duplicate IDs', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'asset-game-'));
  try {
    const script = fileURLToPath(new URL('./project.mjs', import.meta.url));
    const invoke = (...args) => JSON.parse(execFileSync(process.execPath, [script, ...args], { cwd, stdio: 'pipe' }));
    await writeFile(join(cwd, 'raw.wav'), data);
    await writeFile(join(cwd, 'final.ogg'), data);
    const args = ['add','harbor.wave','raw.wav','final.ogg'];
    const { path } = invoke(...args);
    assert.throws(() => invoke(...args), /EEXIST/);
    assert.equal(invoke('search','harbor')[0].approved, false);
    assert.throws(() => invoke('plan','harbor.wave'), /blocked/);
    const entry = JSON.parse(await readFile(join(cwd, path), 'utf8'));
    entry.approved = true;
    await writeFile(join(cwd, path), JSON.stringify(entry));
    assert.equal(invoke('prepare','harbor.wave').verified, 2);
  } finally { await rm(cwd, { recursive: true, force: true }); }
});

test('public preflight avoids CDN misses and a temporary 404 never triggers a duplicate write', async () => {
  const missing = class extends Error {};
  let exists = false, requests = 0, writes = 0;
  const store = blobStore({
    BlobNotFoundError: missing,
    async head(path, opts) {
      assert.equal(opts.storeId, 'store_two');
      if (!exists) throw new missing();
    },
    async put() { exists = true; writes++; },
  }, env, true, async url => {
    assert.ok(exists);
    assert.equal(url, 'https://two.public.blob.vercel-storage.com/' + objects[1].path);
    if (++requests === 1) return new Response(null, { status: 404 });
    return new Response(data, { headers: { 'content-type': 'image/webp' } });
  });
  await sync([objects[1]], store, load);
  await sync([objects[1]], store, load);
  assert.equal(requests, 3);
  assert.equal(writes, 1);
});

test('API failures and public access denials fail closed', async () => {
  const store = blobStore({
    BlobNotFoundError: class extends Error {},
    async head() { throw Error('unauthorized'); },
  }, env, true);
  await assert.rejects(store.read(objects[1]), /unauthorized/);
  let count = 0;
  await assert.rejects(publicCheck(objects, store.base, async () => {
    count++;
    return new Response(null, { status: 403 });
  }), /403/);
  assert.equal(count, 1);
});
