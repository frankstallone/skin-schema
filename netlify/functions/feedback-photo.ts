import { randomBytes } from 'node:crypto';
import { feedbackPhotos, photoKey } from '../lib/feedback-photos';

export const config = {
  method: 'POST',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip'] },
};

export default async (request: Request) => {
  if (request.headers.get('content-type') !== 'application/json') {
    return new Response(null, { status: 415 });
  }

  const body = await request.json().catch(() => null);
  const prefix = 'data:image/jpeg;base64,';
  if (typeof body?.photo !== 'string' || !body.photo.startsWith(prefix)) {
    return new Response(null, { status: 400 });
  }

  const jpeg = Buffer.from(body.photo.slice(prefix.length), 'base64');
  if (jpeg.byteLength > 1_000_000) {
    return new Response(null, { status: 413 });
  }

  if (
    jpeg[0] !== 0xff ||
    jpeg[1] !== 0xd8 ||
    jpeg[2] !== 0xff ||
    jpeg.at(-2) !== 0xff ||
    jpeg.at(-1) !== 0xd9
  ) {
    return new Response(null, { status: 400 });
  }

  const token = randomBytes(32).toString('base64url');
  const key = photoKey(token);
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
  await feedbackPhotos().set(key, new Uint8Array(jpeg).buffer, {
    metadata: { expiresAt },
  });
  return Response.json(
    { key, token },
    { status: 201, headers: { 'Cache-Control': 'no-store' } },
  );
};
