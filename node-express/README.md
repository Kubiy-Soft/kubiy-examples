# API con Node.js y Express

Una API mínima sin paso de build.

## Probar en tu computadora

```bash
npm install
npm start          # http://localhost:3000
npm test
```

## Configuración en Kubiy

| Campo | Valor |
|---|---|
| Runtime | Node.js 22 o superior |
| Preset de inicio | `npm run [script]`, script `start` |
| Build Command | vacío (Kubiy ejecuta `npm ci --omit=dev`) |
| Health check | `/health` |

## Desplegar

- **CLI:** `kubiy link <appId>` y `kubiy deploy -m "Primera versión"`.
- **Conectar GitHub:** elige el repositorio y la rama en el panel.

### GitHub Actions

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) corre las pruebas y sube el proyecto; Kubiy instala las dependencias de producción.

Preparación, una vez:

1. En el panel: **Apps** → tu app → **Configuración → API Keys** → **Generar API Key**, con **Usar desde GitHub Actions** marcado, tu repositorio (`dueño/repo`) y la rama `main`.
2. En GitHub → **Settings → Secrets and variables → Actions**: secreto `KUBIY_API_KEY`; variables `KUBIY_APP_ID` y `KUBIY_SERVICE_ID` (aparecen al generar el API Key).
