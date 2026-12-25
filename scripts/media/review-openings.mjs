// Review branch only. Build unapproved opening images in an isolated catalog.
// No store access, release receipts or production assets are changed.
import { mkdir, readFile, writeFile, copyFile, mkdtemp, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
import sharp from 'sharp';

const load = async path => JSON.parse(await readFile(path, 'utf8'));
const save = async (path, value) => {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(value, null, 2) + '\n');
};
const drafts = await load('docs/research/world-history-openings.json');
const catalog = 'media/catalog.json';
const runtime = 'content/media/generated/chronos-media.json';
const release = 'media/manifests/chronos-release.json';
const current = await load(catalog);
const ids = new Set(current.assets.map(a => a.id));
const pending = drafts.filter(n => !ids.has('media.wh' + n + '.hero'));
if (!pending.length) process.exit(0);
if (pending.some(n => !Number.isInteger(n) || n < 53 || n > 182)) throw Error('Unexpected review number');
await mkdir('tmp', { recursive: true });
async function prepare(n) {
  const base = await mkdtemp(resolve('tmp/world-history-'));
  const assets = [];
  try {
    {
      const collection = 'wh' + n;
      const sourcePath = 'public/images/' + collection + '/hero.jpg';
      const fallbackPath = '/images/optimized/' + collection + '/hero.optimized.jpg';
      const id = 'media.' + collection + '.hero';
      const original = 'docs/research/art/' + collection + '-hero.png';
      const dest = join(base, sourcePath);
      await mkdir(dirname(dest), { recursive: true });
      let bytes;
      for (const quality of [94,92,90,88,86,84]) {
        bytes = await sharp(original).rotate().resize({width:1600,withoutEnlargement:true})
          .jpeg({ quality, mozjpeg:true, chromaSubsampling:'4:4:4' }).toBuffer();
        if (bytes.length <= 768*1024) break;
      }
      if (bytes.length > 768*1024) throw Error('Oversize opening ' + n);
      await writeFile(dest, bytes);
      assets.push({ id, collection, sourcePath, fallbackPath, preset:'photo', widths:[480,960,1600] });
    }
    await save(join(base,catalog), {schemaVersion:1, assets});
    const build = resolve('scripts/media/build.ts');
    const generate = () => run(process.execPath, ['--import','tsx',build], {cwd:base});
    try {
      await generate();
    } catch (error) {
      // The quality policy can choose WebP over the source JPEG, even at full resolution.
      const asset = assets[0];
      if (!error.stderr?.includes(asset.id + ' fallback extension must be .webp for the selected candidate')) throw error;
      asset.fallbackPath = asset.fallbackPath.replace(/\.jpg$/, '.webp');
      await save(join(base,catalog), {schemaVersion:1, assets});
      await generate();
    }
    for (const asset of assets) {
      for (const path of [asset.sourcePath, 'public'+asset.fallbackPath]) {
        await mkdir(dirname(path), {recursive:true});
        await copyFile(join(base,path),path);
      }
    }
  
    const result = {};
    for (const path of [runtime,release,catalog]) result[path] = (await load(join(base,path))).assets;
    return result;
  } finally {
    await rm(base,{recursive:true,force:true});
  }
}

// Use disjoint working directories. Do not replace a manifest unless every group passes.
const queue = [...pending];
const groups = [];
async function worker() {
  while (queue.length) {
    const number = queue.shift();
    groups.push(await prepare(number));
  }
}
await Promise.all([worker(),worker(),worker()]);
for (const path of [runtime,release,catalog]) {
  const previous = await load(path);
  for (const group of groups) previous.assets.push(...group[path]);
  previous.assets.sort((a,b) => a.id.localeCompare(b.id));
  await save(path,previous);
}
console.log('Prepared', pending.length, 'draft opening paintings.');
