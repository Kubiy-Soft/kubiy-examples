import { createServer, IncomingMessage, ServerResponse } from 'node:http';

function json(res: ServerResponse, code: number, body: unknown): void {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

export function createApp() {
  return createServer((req: IncomingMessage, res: ServerResponse) => {
    if (req.url === '/health') return json(res, 200, { status: 'ok' });
    if (req.url === '/') return json(res, 200, { mensaje: 'Hola desde Kubiy', runtime: 'node', version: process.version });
    json(res, 404, { error: 'No encontrado' });
  });
}
