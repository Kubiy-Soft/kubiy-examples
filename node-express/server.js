const app = require('./app');

// Kubiy define PORT; 3000 es solo para tu computadora
const port = process.env.PORT || 3000;

app.listen(port, '0.0.0.0', () => {
  console.log(`Escuchando en el puerto ${port}`);
});
