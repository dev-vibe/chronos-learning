import delivery from '../../content/media/blob-delivery.json';
import type { MediaAsset } from '../domains/contracts';

type BlobDelivery = { base: string; delivered: readonly string[] };
export type MediaDeliveryMode = 'repository' | 'object-storage' | 'vercel-blob';
export type MediaResolutionOptions = { mode?: MediaDeliveryMode; publicBaseUrl?: string; delivery?: BlobDelivery };
export type ResolvedMedia = {
  src: string;
  srcSet?: string;
  fallbackSrc: string;
  width: number;
  height: number;
  usesObjectStorage: boolean;
};

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '');
const encodePath = (value: string) => value.split('/').map(encodeURIComponent).join('/');

function environmentBaseUrl() {
  const configured = import.meta.env.VITE_MEDIA_BASE_URL?.trim();
  if (configured) return trimTrailingSlash(configured);
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
  return supabaseUrl ? `${trimTrailingSlash(supabaseUrl)}/storage/v1/object/public` : undefined;
}

function environmentMode(): MediaDeliveryMode {
  const configured = import.meta.env.VITE_MEDIA_PROVIDER?.trim();
  if (configured === 'vercel-blob' || configured === 'repository' || configured === 'object-storage') return configured;
  return 'repository';
}

// A new variant or withdrawn approval immediately returns that asset to local delivery.
function verifiedOrigin(asset: MediaAsset, receipt: BlobDelivery) {
  const locator = asset.locator;
  if (locator.provider !== 'object-storage' || asset.reviewStatus !== 'approved' ||
      locator.bucket !== 'media-public' ||
      !/^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com$/.test(receipt.base)) return;
  return locator.variants.every(v => receipt.delivered.includes(locator.bucket + '/' + v.objectKey))
    ? receipt.base : undefined;
}

export function resolveMediaAsset(asset: MediaAsset, options: MediaResolutionOptions = {}): ResolvedMedia {
  const locator = asset.locator;
  if (locator.provider === 'repository') {
    return { src: locator.path, fallbackSrc: locator.path, width: locator.width, height: locator.height, usesObjectStorage: false };
  }

  const mode = options.mode ?? environmentMode();
  const publicBaseUrl = mode === 'vercel-blob'
    ? verifiedOrigin(asset, options.delivery ?? delivery)
    : options.publicBaseUrl === undefined ? environmentBaseUrl() : trimTrailingSlash(options.publicBaseUrl);
  const fallback = locator.fallback;
  if (mode === 'repository' || !publicBaseUrl) {
    return { src: fallback.path, fallbackSrc: fallback.path, width: fallback.width, height: fallback.height, usesObjectStorage: false };
  }

  const variants = [...locator.variants].sort((left, right) => left.width - right.width);
  const bucket = locator.bucket;
  const urlFor = (objectKey: string) => `${publicBaseUrl}/${encodeURIComponent(bucket)}/${encodePath(objectKey)}`;
  const largest = variants.at(-1)!;
  return {
    src: urlFor(largest.objectKey),
    srcSet: variants.map((variant) => `${urlFor(variant.objectKey)} ${variant.width}w`).join(', '),
    fallbackSrc: fallback.path,
    width: fallback.width,
    height: fallback.height,
    usesObjectStorage: true,
  };
}
