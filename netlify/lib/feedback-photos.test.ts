import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { setEnvironmentContext } from '@netlify/blobs';
import { BlobsServer } from '@netlify/blobs/server';
import upload from '../functions/feedback-photo';
import { downloadPhoto, feedbackPhotos } from './feedback-photos';

test('a photo link downloads only its JPEG for seven days and leaves the stored photo intact', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'feedback-photos-'));
  const server = new BlobsServer({ directory });
  const { port } = await server.start();
  t.after(async () => {
    await server.stop();
    await rm(directory, { recursive: true, force: true });
  });
  setEnvironmentContext({
    apiURL: `http://localhost:${port}`,
    siteID: 'local-test',
    token: 'local-test',
  });
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  const jpeg = await readFile('src/assets/engagement/engagement-avatar-10.jpg');
  const request = new Request(
    'https://example.org/.netlify/functions/feedback-photo',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        photo: 'data:image/jpeg;base64,' + jpeg.toString('base64'),
      }),
    },
  );
  const response = await upload(request);
  assert.equal(response.status, 201);
  const { key, token } = await response.json();
  assert.equal((await downloadPhoto(key)).status, 404);
  assert.equal((await downloadPhoto('x'.repeat(43))).status, 404);
  const result = await downloadPhoto(token);
  assert.equal(result.status, 200);
  assert.equal(result.headers.get('content-type'), 'image/jpeg');
  assert.match(result.headers.get('content-disposition')!, /^attachment/);
  assert.match(result.headers.get('cache-control')!, /no-store/);
  assert.deepEqual(Buffer.from(await result.arrayBuffer()), jpeg);

  t.mock.timers.tick(7 * 24 * 60 * 60 * 1000 - 1);
  assert.equal((await downloadPhoto(token)).status, 200);
  t.mock.timers.tick(1);
  assert.equal((await downloadPhoto(token)).status, 410);
  const store = feedbackPhotos();
  assert.ok(await store.get(key, { type: 'arrayBuffer' }));
  await store.set(key, new Uint8Array(jpeg).buffer);
  assert.equal((await downloadPhoto(token)).status, 404);
});
