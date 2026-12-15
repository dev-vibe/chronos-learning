import { describe, expect, it } from 'vitest';
import { chronosContent } from '../../content/chronos';
import delivery from '../../content/media/blob-delivery.json';
import manifest from '../../media/manifests/chronos-release.json';
import { checkDelivery } from '../../scripts/media/coverage';

describe('published lesson media', () => {
  it('covers published media and identifies the remaining provenance holds', () => {
    const result = checkDelivery(chronosContent, manifest, delivery);
    expect(result.verifiedImages).toBeGreaterThan(0);
    expect(result.pendingProvenance.every(id => id.startsWith('media.uruk.'))).toBe(true);
  });

  it('blocks an incomplete receipt, including when the image is used only on a card', () => {
    const id = 'media.animals.herding-regions-map';
    const item = manifest.assets.find(a => a.id === id)!;
    const partial = { ...delivery, delivered: delivery.delivered.filter(p => !p.endsWith(item.locator.variants[0].objectKey)) };
    const lesson = chronosContent.lessons.find(l => l.status === 'published')!;
    const bundle = {
      ...chronosContent,
      lessons: [{ ...lesson, mediaIds: [], heroMediaId: undefined }],
      cards: [{ ...chronosContent.cards[0], unlockLessonId: lesson.id, mediaId: id }],
    };
    expect(() => checkDelivery(bundle, manifest, partial)).toThrow(id);
    expect(checkDelivery({ ...bundle, lessons: [] }, manifest, partial).verifiedImages).toBe(0);
  });

  it('rejects repository-only replacements, another store and accidental private paths', () => {
    const id = 'media.animals.herding-regions-map';
    const media = chronosContent.media.map(asset => asset.id !== id ? asset : {
      ...asset, locator: { provider: 'repository' as const, path: '/local.jpg', width: 100, height: 100 },
    });
    expect(() => checkDelivery({ ...chronosContent, media }, manifest, delivery)).toThrow(id);
    expect(() => checkDelivery(chronosContent, manifest, { ...delivery, base: 'https://other.public.blob.vercel-storage.com' })).toThrow('Invalid');
    expect(() => checkDelivery(chronosContent, manifest, { ...delivery, delivered: ['media-source/private.png'] })).toThrow('Invalid');
  });

  it('does not exempt a new image using an old provenance hold ID', () => {
    const changed = structuredClone(manifest);
    const id = 'media.uruk.site';
    changed.assets.find(a => a.id === id)!.source.sha256 = '0'.repeat(64);
    expect(() => checkDelivery(chronosContent, changed, delivery)).toThrow(id);
  });
});
