import type { ChronosContentBundle } from '../../content/assemble';
import { BLOB_ORIGIN, hasBlobDelivery, type BlobDelivery } from '../../src/media/blob';
import type { Manifest } from './publisher';

// Pre-existing Uruk images with unresolved provenance. Only these exact sources
// can stay local. Approval immediately makes the ordinary Blob rule apply.
const pending: Record<string, string> = {
  "media.uruk.clay-envelope": "b7fede35d1d9bcef065f722d319dbc81ce45a37cb975b81a6908436dede575ad",
  "media.uruk.reconstruction": "bfbc7a72535957939d835274f13dabaccfb65b74b644ae50e0e12460eb444420",
  "media.uruk.site": "53dbaa3d51bc8b0e856750c9061234ca9b7ffe40e513edcdb18688a9182555f1",
  "media.uruk.southern-mesopotamia-map": "5294a3a24342d844c3d6cb1b5cd0be6d05511973f6172ba6752441eb6631da9b"
};

export function checkDelivery(bundle: ChronosContentBundle, manifest: Manifest, receipt: BlobDelivery) {
  if (receipt.base !== BLOB_ORIGIN || !Array.isArray(receipt.delivered) ||
      receipt.delivered.some(key => !/^media-public\/[a-z0-9._/-]+$/i.test(key) || key.includes('..')))
    throw Error('Invalid Chronos Blob delivery receipt');
  const published = bundle.lessons.filter(lesson => lesson.status === 'published');
  const ids = new Set(published.flatMap(lesson => [...lesson.mediaIds, ...(lesson.heroMediaId ? [lesson.heroMediaId] : [])]));
  for (const card of bundle.cards) {
    if (card.mediaId && published.some(lesson => lesson.id === card.unlockLessonId)) ids.add(card.mediaId);
  }
  const missing: string[] = [];
  const local: string[] = [];
  for (const id of ids) {
    const asset = bundle.media.find(m => m.id === id);
    const record = manifest.assets.find(m => m.id === id);
    if (asset?.reviewStatus === 'provenance-review-required' && record && pending[id] === record.source.sha256) {
      local.push(id);
      continue;
    }
    if (!asset || !record || !hasBlobDelivery(asset, receipt) || asset.locator.provider !== 'object-storage' ||
        JSON.stringify(asset.locator.variants.map(v => [v.objectKey, v.sha256])) !==
        JSON.stringify(record.locator.variants.map(v => [v.objectKey, v.sha256]))) missing.push(id);
  }
  if (missing.length) throw Error('Missing approved Blob delivery for ' + missing.join(', ') +
    '. Follow docs/architecture/media-publishing.md#lesson-releases before merging.');
  return { lessons: published.length, verifiedImages: ids.size - local.length, pendingProvenance: local };
}
