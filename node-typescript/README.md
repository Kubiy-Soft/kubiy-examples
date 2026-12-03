# API con Node.js y TypeScript

El código se compila con `tsc` a `dist/`.

## Probar en tu computadora

```bash
npm install
npm run build
npm start          # http://localhost:3000
npm test
```

## Configuración en Kubiy

| Campo | Valor |
|---|---|
| Runtime | Node.js 22 o superior |
| Preset de inicio | `npm run [script]`, script `start` |
| Health check | `/health` |
| Build Command | depende de cómo despliegas (abajo) |

## Desplegar

- **CLI o Conectar GitHub** (se sube el código fuente y Kubiy compila): pon como Build Command `npm ci && npm run build`. El Build Command reemplaza la instalación automática, por eso incluye `npm ci`.
- **GitHub Actions** (compila GitHub): deja el Build Command **vacío**. Se suben `dist/`, `package.json` y `package-lock.json`, y Kubiy instala solo las dependencias de producción.

### GitHub Actions

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) compila, corre las pruebas y sube solo el JavaScript compilado.

Preparación, una vez:

1. En el panel: **Apps** → tu app → **Configuración → API Keys** → **Generar API Key**, con **Usar desde GitHub Actions** marcado, tu repositorio (`dueño/repo`) y la rama `main`.
2. En GitHub → **Settings → Secrets and variables → Actions**: secreto `KUBIY_API_KEY`; variables `KUBIY_APP_ID` y `KUBIY_SERVICE_ID` (aparecen al generar el API Key).
