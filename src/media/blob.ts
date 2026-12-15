import type { MediaAsset } from '../domains/contracts';

// Public store identity only. Keep publishing credentials out of the app.
export const BLOB_ORIGIN = 'https://bzv4mlibl4w6lgob.public.blob.vercel-storage.com';
export type BlobDelivery = { base: string; delivered: readonly string[] };

export function hasBlobDelivery(asset: MediaAsset, receipt: BlobDelivery): boolean {
  const locator = asset.locator;
  return asset.reviewStatus === 'approved' && locator.provider === 'object-storage'
    && locator.bucket === 'media-public' && locator.variants.length > 0
    && receipt.base === BLOB_ORIGIN
    && locator.variants.every(v => receipt.delivered.includes(locator.bucket + '/' + v.objectKey));
}
