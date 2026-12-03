import test from 'node:test';
import assert from 'node:assert';
import { AddressInfo } from 'node:net';
import { createApp } from './app';

test('responde / y /health', async () => {
  const server = createApp().listen(0);
  const { port } = server.address() as AddressInfo;
  try {
    const health = await fetch(`http://127.0.0.1:${port}/health`);
    assert.strictEqual(((await health.json()) as { status: string }).status, 'ok');
    assert.strictEqual((await fetch(`http://127.0.0.1:${port}/`)).status, 200);
  } finally {
    server.close();
  }
});
