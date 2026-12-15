import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { media } from '../../content/chronos';
import { backup, checked, fromDisk, plan, publicCheck, sync } from '../../tools/asset-kit/kit.mjs';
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

// Manually invoked pilot only. No normal app build or PR hook publishes assets.
async function pilot() {
  if (process.argv.length !== 3 || process.env.VERCEL_ENV === 'production')
    throw Error('Run the pilot explicitly outside production');
  const ids = [
    'media.animals.ganj-dareh-hoofprints',
    'media.animals.ganj-dareh-survival-chart',
    'media.animals.herding-regions-map',
  ];
  const objects = plan(catalog, ids);
  prepare(ids);
  const remote = await openStores();
  const sources = objects.filter(o => o.access === 'private');
  const result = await sync(sources, remote, fromDisk(staging));
  for (const original of sources) await remote.verifyPrivacy(original);
  console.log('Verified stored bytes and anonymous denial for all originals', result);
  const link = await remote.preview(objects[0]);
  const response = await fetch(link.presignedUrl, { redirect: 'error' }).catch(() => { throw Error('Private preview request failed'); });
  if (!response.ok) throw Error('Private preview failed with status ' + response.status);
  checked(objects[0], Buffer.from(await response.arrayBuffer()));
  console.log('Signed preview verified');
  const variants = objects.filter(o => o.access === 'public');
  console.log('Verifying approved variants against', remote.base);
  await sync(variants, remote, fromDisk(staging));
  const receipt = await publicCheck(objects, remote.base);
  console.log('Anonymous public delivery verified', receipt.delivered.length);
  const snapshot = join(output, 'backup');
  await backup(objects, remote, snapshot);
  for (const o of objects) checked(o, await fromDisk(snapshot)(o));
  console.log('Backup checksums verified', objects.length);
  const rerun = await sync(objects, remote);
  console.log('Verified backup and read-only rerun', rerun);
  const path = join(root, 'content/media/blob-delivery.json');
  const previous = JSON.parse(await readFile(path, 'utf8'));
  if (previous.base && previous.base !== receipt.base) throw Error('Receipt belongs to another store');
  receipt.delivered = [...new Set<string>([...previous.delivered, ...receipt.delivered])].sort();
  await writeFile(path, JSON.stringify(receipt, null, 2) + '\n');
  return { verified: rerun.verified, publicOrigin: receipt.base, delivered: receipt.delivered.length };
}

try {
  const result = process.argv[2] === 'pilot' ? await pilot() :
    await run({ catalog, prepare, staging, output }, process.argv.slice(2));
  if (result !== undefined) console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Asset command failed');
  process.exitCode = 1;
}
