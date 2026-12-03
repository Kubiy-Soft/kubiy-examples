const test = require('node:test');
const assert = require('node:assert');
const app = require('./app');

test('responde / y /health', async () => {
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.strictEqual((await (await fetch(`${base}/health`)).json()).status, 'ok');
    assert.strictEqual((await fetch(`${base}/`)).status, 200);
  } finally {
    server.close();
  }
});
