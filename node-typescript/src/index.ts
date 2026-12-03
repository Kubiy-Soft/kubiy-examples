import { createApp } from './app';

// Kubiy define PORT; 3000 es solo para tu computadora
const port = Number(process.env.PORT) || 3000;

createApp().listen(port, '0.0.0.0', () => {
  console.log(`Escuchando en el puerto ${port}`);
});
