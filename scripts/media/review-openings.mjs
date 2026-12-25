// Review branch only. Build unapproved opening images in an isolated catalog.
// No store access, release receipts or production assets are changed.
import { mkdir, readFile, writeFile, copyFile, mkdtemp, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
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
const base = await mkdtemp(resolve('tmp/world-history-'));
const assets = [];
try {
  for (const n of pending) {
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
  execFileSync(process.execPath, ['--import','tsx',build], {cwd:base, stdio:'inherit'});
  for (const asset of assets) {
    for (const path of [asset.sourcePath, 'public'+asset.fallbackPath]) {
      await mkdir(dirname(path), {recursive:true});
      await copyFile(join(base,path),path);
    }
  }
  for (const path of [runtime,release,catalog]) {
    const previous = await load(path);
    const generated = await load(join(base,path));
    previous.assets.push(...generated.assets);
    previous.assets.sort((a,b) => a.id.localeCompare(b.id));
    await save(path,previous);
  }
  console.log('Prepared', assets.length, 'draft opening paintings.');
} finally {
  await rm(base,{recursive:true,force:true});
}
