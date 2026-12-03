const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hola desde Kubiy', runtime: 'node', version: process.version });
});

// Kubiy puede usar esta ruta como health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
