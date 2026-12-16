import { createHash } from 'node:crypto';
import { getStore } from '@netlify/blobs';

export function feedbackPhotos() {
  return getStore({ name: 'feedback-photos', consistency: 'strong' });
}

// The filename in Blobs must not grant download access on its own.
export function photoKey(token: string) {
  return createHash('sha256').update(token).digest('hex') + '.jpg';
}

const headers = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; sandbox",
};

export async function downloadPhoto(token: string | undefined) {
  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) {
    return new Response(null, { status: 404, headers });
  }

  const photo = await feedbackPhotos().getWithMetadata(photoKey(token), {
    type: 'arrayBuffer',
  });
  const expiresAt = photo?.metadata.expiresAt;
  if (!photo || typeof expiresAt !== 'number' || !Number.isFinite(expiresAt)) {
    return new Response(null, { status: 404, headers });
  }
  if (Date.now() >= expiresAt) {
    return new Response(
      'This link has expired. Use the photo filename in your email to find the image in Netlify under Data & Storage → Blobs → feedback-photos.',
      { status: 410, headers },
    );
  }

  return new Response(photo.data, {
    headers: {
      ...headers,
      'Content-Type': 'image/jpeg',
      'Content-Disposition': 'attachment; filename="skin-schema-avatar.jpg"',
    },
  });
}
