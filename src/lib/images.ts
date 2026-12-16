/**
 * Image URL helpers — safe for both server and client.
 *
 * `key` is either a Cloudinary public_id ("electro-casa/products/abc123"; Cloudinary resizes on the fly and
 * serves AVIF/WebP), or the full URL of a photo hosted elsewhere, resized by Next.js (/_next/image).
 */
const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";

export const isRemoteKey = (key: string) => /^https?:\/\//.test(key);

export function originalUrl(key: string) {
  return isRemoteKey(key) ? key : `https://res.cloudinary.com/${CLOUD}/image/upload/${key}`;
}

export function imageUrl(key: string, width = 1200, quality = 80) {
  return isRemoteKey(key) ? key : `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_${quality},c_limit,w_${width}/${key}`;
}

/** Small thumbnail for plain <img> tags (search suggestions). Width must be one of Next.js' configured sizes. */
export function thumbUrl(key: string) {
  return isRemoteKey(key) ? `/_next/image?url=${encodeURIComponent(key)}&w=96&q=75` : imageUrl(key, 160);
}
