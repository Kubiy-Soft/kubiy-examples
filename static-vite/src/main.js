import './style.css';

const builtAt = new Date(import.meta.env.VITE_BUILD_TIME || Date.now()).toLocaleString('es-MX');

document.querySelector('#app').innerHTML = `
  <h1>Hola desde Kubiy</h1>
  <p>Este sitio se compiló con Vite y Kubiy publicó solo la carpeta <code>dist/</code>.</p>
  <p class="muted">Build: ${builtAt}</p>
`;
