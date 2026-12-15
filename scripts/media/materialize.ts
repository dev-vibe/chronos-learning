import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import sharp, { type WebpOptions } from 'sharp';
import catalog from '../../media/catalog.json';
import release from '../../media/manifests/chronos-release.json';
import { createReference, webpOptions } from './quality';
import { checked } from '../../tools/asset-kit/kit.mjs';

// Replay only the reviewed encodings. The full quality search stays in media:build
// and media:verify. A different byte sequence stops the release before any upload.
export async function materialize(root: string, staging: string, ids: string[]) {
  const work = [...new Set(ids)];
  async function worker() {
    while (work.length) {
      const id = work.pop()!;
      const entry = catalog.assets.find(a => a.id === id);
      const asset = release.assets.find(a => a.id === id);
      if (!entry || !asset || !entry.sourcePath.startsWith('public/') ||
          !entry.fallbackPath.startsWith('/images/optimized/') ||
          [entry.sourcePath, entry.fallbackPath].some(path => path.includes('..') || path.includes('\\')) ||
          entry.fallbackPath !== asset.locator.fallback.path) throw Error('Invalid catalog entry: ' + id);
      async function stage(record: { objectKey: string; sha256: string; bytes: number }, bucket: string, bytes: Buffer) {
        const path = bucket + '/' + record.objectKey;
        if (!/^media-(source|public)\/[a-z0-9._/-]+$/i.test(path) || path.includes('..')) throw Error('Invalid object key');
        checked({ ...record, path }, bytes);
        const target = join(staging, path);
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, bytes);
      }
      const source = await readFile(join(root, entry.sourcePath));
      await stage(asset.source, 'media-source', source);
      for (const variant of asset.locator.variants) {
        let bytes: Buffer;
        if (variant.width === asset.locator.fallback.width) {
          bytes = await readFile(join(root, 'public', entry.fallbackPath.slice(1)));
        } else {
          const ref = await createReference(source, variant.width);
          const opts = webpOptions(variant.compression.quality, entry.preset as WebpOptions['preset']);
          bytes = await sharp(ref.data, { raw: { width: ref.width, height: ref.height, channels: 4 } })
            .webp(opts).toBuffer();
        }
        await stage(variant, 'media-public', bytes);
      }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
}
