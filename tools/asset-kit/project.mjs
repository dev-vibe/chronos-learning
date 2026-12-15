#!/usr/bin/env node
// Standalone adapter for games and other repositories without their own media compiler.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { run } from './cli.mjs';
import { checked, digest } from './kit.mjs';

const catalogDir = 'asset-manifests';
const output = 'tmp/blob-assets';
const staging = join(output, 'staged');
const types = {
  '.png':'image/png', '.webp':'image/webp', '.avif':'image/avif', '.jpg':'image/jpeg', '.jpeg':'image/jpeg',
  '.mp3':'audio/mpeg', '.wav':'audio/wav', '.ogg':'audio/ogg', '.m4a':'audio/mp4', '.flac':'audio/flac',
  '.mp4':'video/mp4', '.webm':'video/webm', '.glb':'model/gltf-binary', '.ktx2':'image/ktx2',
  '.psd':'application/octet-stream', '.blend':'application/octet-stream', '.tiff':'image/tiff',
};

async function ingest(id, file, folder) {
  const ext = extname(file).toLowerCase();
  const mimeType = types[ext];
  if (!mimeType || (folder === 'media-public' && mimeType === 'application/octet-stream'))
    throw Error('Unsupported file type: ' + ext);
  const bytes = await readFile(file);
  if (!bytes.length) throw Error('Empty input');
  const sha256 = digest(bytes);
  const entry = { objectKey: id + '/' + sha256 + ext, sha256, bytes: bytes.length, mimeType };
  const dest = join(staging, folder, entry.objectKey);
  await mkdir(join(staging, folder, id), { recursive: true });
  await writeFile(dest, bytes, { flag: 'wx', mode: 0o600 }).catch(async e => {
    if (e.code !== 'EEXIST') throw e;
    checked(entry, await readFile(dest));
  });
  return entry;
}

async function main([action, ...args]) {
  if (action === 'init') {
    await mkdir(catalogDir, { recursive: true });
    await mkdir(output, { recursive: true });
    await writeFile(join(output, '.gitignore'), '*\n', { flag: 'wx' }).catch(error => {
      if (error.code !== 'EEXIST') throw error;
    });
    return { catalogDir, output };
  }
  if (action === 'add') {
    const [id, original, ...files] = args;
    if (!/^[a-z0-9][a-z0-9._-]*$/.test(id ?? '') || !original || !files.length)
      throw Error('add <id> <original> <delivery-file> [other variants...]');
    await main(['init']);
    const source = await ingest(id, original, 'media-source');
    const variants = [];
    for (const file of files) variants.push(await ingest(id, file, 'media-public'));
    const path = join(catalogDir, id + '.json');
    await writeFile(path, JSON.stringify({ id, label: id, approved: false, source, variants }, null, 2) + '\n', { flag: 'wx' });
    return { id, path, approved: false };
  }
  const catalog = [];
  for (const name of (await readdir(catalogDir)).sort()) {
    if (!name.endsWith('.json')) continue;
    const item = JSON.parse(await readFile(join(catalogDir, name), 'utf8'));
    if (name !== item.id + '.json') throw Error('Mismatched asset ID: ' + name);
    catalog.push({ ...item, approved: item.approved === true });
  }
  return run({ catalog, output, staging, prepare: async () => {} }, [action, ...args]);
}

try {
  const result = await main(process.argv.slice(2));
  if (result !== undefined) console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
