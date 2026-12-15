import { describe, expect, it, vi } from 'vitest';
import { BLOB_ORIGIN } from '../../src/media/blob';
import { media } from '../../content/chronos';
import { resolveMediaAsset } from '../../src/media/resolve';

const reconstruction = media.find((asset) => asset.id === 'media.uruk.reconstruction')!;

describe('media resolver', () => {
  it('uses the committed repository fallback for instant rollback', () => {
    expect(resolveMediaAsset(reconstruction, { mode: 'repository' })).toMatchObject({
      src: '/images/optimized/uruk/reconstruction.optimized.webp',
      fallbackSrc: '/images/optimized/uruk/reconstruction.optimized.webp',
      width: 1600,
      height: 800,
      usesObjectStorage: false,
    });
  });

  it('builds a provider-neutral responsive object-storage URL set', () => {
    const resolved = resolveMediaAsset(reconstruction, { mode: 'object-storage', publicBaseUrl: 'https://media.example.test/public/' });
    expect(resolved.src).toBe('https://media.example.test/public/media-public/uruk/media.uruk.reconstruction/bfbc7a7253595793/optimized/ql-v1/1600w-source-webp-bfbc7a7253595793.webp');
    expect(resolved.srcSet?.split(', ')).toHaveLength(3);
    expect(resolved.srcSet).toContain(' 480w');
    expect(resolved.srcSet).toContain(' 960w');
    expect(resolved.srcSet).toContain(' 1600w');
    expect(resolved.usesObjectStorage).toBe(true);
  });

  it('fails safely to the repository when no public object base URL is configured', () => {
    expect(resolveMediaAsset(reconstruction, { mode: 'object-storage', publicBaseUrl: '' }).src).toBe('/images/optimized/uruk/reconstruction.optimized.webp');
  });
});

describe('default Blob delivery', () => {
  const asset = media.find(item => item.id === 'media.animals.herding-regions-map')!;
  if (asset.locator.provider !== 'object-storage') throw Error('Expected variants');
  const base = BLOB_ORIGIN;
  const delivered = asset.locator.variants.map(v => 'media-public/' + v.objectKey);
  const options = { mode: 'vercel-blob' as const, delivery: { base, delivered } };
  it('serves Blob without a flag and preserves explicit offline rollback', () => {
    try {
      for (const value of [undefined, '', 'typo']) {
        vi.stubEnv('VITE_MEDIA_PROVIDER', value);
        expect(resolveMediaAsset(asset).src).toBe(base + '/' + delivered.at(-1));
      }
      vi.stubEnv('VITE_MEDIA_PROVIDER', 'repository');
      expect(resolveMediaAsset(asset).usesObjectStorage).toBe(false);
    } finally { vi.unstubAllEnvs(); }
  });
  it('activates the exact verified files and preserves rollback', () => {
    const view = resolveMediaAsset(asset, options);
    expect(view.src).toBe(base + '/' + delivered.at(-1));
    expect(view.srcSet?.split(', ')).toHaveLength(delivered.length);
    expect(resolveMediaAsset(asset, { ...options, mode: 'repository' }).src).toBe(view.fallbackSrc);
  });
  it('defaults to local images on partial or untrusted receipts and withdrawn approvals', () => {
    for (const delivery of [{ base, delivered: delivered.slice(1) },
      { base: base.replace('.public.', '.private.'), delivered }, { base: 'https://example.org', delivered }, { base: 'https://other.public.blob.vercel-storage.com', delivered }]) {
      expect(resolveMediaAsset(asset, { ...options, delivery }).usesObjectStorage).toBe(false);
    }
    expect(resolveMediaAsset({ ...asset, reviewStatus: 'provenance-review-required' }, options).usesObjectStorage).toBe(false);
  });
});
