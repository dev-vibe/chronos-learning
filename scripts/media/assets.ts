import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chronosContent, media } from '../../content/chronos';
import { checkDelivery } from './coverage';
import { BLOB_ORIGIN } from '../../src/media/blob';
import { materialize } from './materialize';
import { backup, checked, digest, fromDisk, plan, publicCheck, sync } from '../../tools/asset-kit/kit.mjs';
import { openStores, run } from '../../tools/asset-kit/cli.mjs';
import type { Manifest } from './publisher';

const root = fileURLToPath(new URL('../../', import.meta.url));
const manifest: Manifest = JSON.parse(await readFile(join(root, 'media/manifests/chronos-release.json'), 'utf8'));
const catalog = manifest.assets.map(({ id, source, locator }) => {
  const record = media.find(item => item.id === id);
  if (source.bucket !== 'media-source' || locator.bucket !== 'media-public') throw Error('Unexpected bucket: ' + id);
  return {
    id, label: record?.alt ?? '', source, variants: locator.variants,
    approved: record?.reviewStatus === 'approved' && record.locator.provider === 'object-storage'
      && JSON.stringify(record.locator.variants.map(v => [v.objectKey, v.sha256])) ===
         JSON.stringify(locator.variants.map(v => [v.objectKey, v.sha256])),
  };
});

function prepare(ids: string[]) {
  execFileSync(process.execPath, ['--import', 'tsx', 'scripts/media/build.ts', '--check',
    ...ids.flatMap(id => ['--asset', id])], { cwd: root, stdio: ['ignore', 2, 2] });
}

const staging = join(root, 'tmp/chronos-media');
const output = join(root, 'tmp/blob-assets');

// A trusted release runs explicitly against reviewed IDs. Ordinary builds are read-only.
async function release(ids: string[]) {
  if (process.env.VERCEL_ENV === 'preview' &&
      (!process.env.VERCEL_GIT_COMMIT_SHA || process.env.CHRONOS_RELEASE_SHA !== process.env.VERCEL_GIT_COMMIT_SHA))
    throw Error('Use a trusted release job pinned to this reviewed commit');
  const objects = plan(catalog, ids);
  const remote = await openStores();
  const path = join(root, 'content/media/blob-delivery.json');
  const previous = JSON.parse(await readFile(path, 'utf8'));
  if (previous.base !== BLOB_ORIGIN || previous.base !== remote.base) throw Error('Receipt belongs to another store');
  console.log('Preparing approved assets', ids.length);
  await materialize(root, staging, ids);
  console.log('Prepared and checked', objects.length, 'objects');

  const sources = objects.filter(o => o.access === 'private');
  const variants = objects.filter(o => o.access === 'public');
  const staged = fromDisk(staging);
  for (const o of objects) checked(o, await staged(o));
  const result = await sync(sources, remote, staged);
  for (const original of sources) await remote.verifyPrivacy(original);
  console.log('Verified private checksums and anonymous denial', result);
  const published = await sync(variants, remote, staged);
  console.log('Verified public uploads', published);
  const receipt = await publicCheck(objects, remote.base);
  console.log('Verified public MIME and SHA-256', receipt.delivered.length);
  const snapshot = join(output, 'backup');
  await backup(objects, remote, snapshot);
  console.log('Backup checksums verified', objects.length);
  receipt.delivered = [...new Set<string>([...previous.delivered, ...receipt.delivered])].sort();
  const json = JSON.stringify(receipt, null, 2) + '\n';
  await writeFile(path, json);
  return { private: sources.length, public: variants.length, receiptSha256: digest(json) };
}


async function main() {
  const [command, ...args] = process.argv.slice(2);
  const path = join(root, 'content/media/blob-delivery.json');
  if (command === 'check') {
    if (args.length) throw Error('check covers all published lessons and takes no IDs');
    return checkDelivery(chronosContent, manifest, JSON.parse(await readFile(path, 'utf8')));
  }
  // A remote release writes its receipt in a disposable checkout. Import only
  // the exact same set of public paths and compare the remote digest first.
  if (command === 'record') {
    const [expected, ...ids] = args;
    const previous = JSON.parse(await readFile(path, 'utf8'));
    if (previous.base !== BLOB_ORIGIN) throw Error('Unexpected store');
    const paths = plan(catalog, ids).filter(o => o.access === 'public').map(o => o.path);
    const delivered = [...new Set<string>([...previous.delivered, ...paths])].sort();
    const json = JSON.stringify({ base: BLOB_ORIGIN, delivered }, null, 2) + '\n';
    if (digest(json) !== expected) throw Error('Receipt mismatch. Check release IDs and branch revision.');
    await writeFile(path, json);
    return { recorded: paths.length };
  }
  // Also accept the old media:* -- --asset ID syntax, with explicit IDs only.
  const ids = args[0] === '--asset' ? args.filter((value, i) => {
    if (i % 2 === 0 && (value !== '--asset' || !args[i + 1])) throw Error('Expected --asset ID pairs');
    return i % 2 === 1;
  }) : args;
  if (command === 'release' || command === 'publish') return release(ids);
  return run({ catalog, prepare, staging, output }, [command, ...ids]);
}

try {
  const result = await main();
  if (result !== undefined) console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Asset command failed');
  process.exitCode = 1;
}
