# Sitio estático con Vite

El build genera `dist/`; Kubiy publica solo esa carpeta.

## Probar en tu computadora

```bash
npm install
npm run dev
```

## Configuración en Kubiy

Crea un **Sitio estático** en el panel.

## Desplegar

- **CLI:** `npm run build`, luego `kubiy link <appId>` y `kubiy deploy --static -m "Primera versión"`. El CLI detecta `dist/` solo.

### GitHub Actions

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) instala, compila con `npm run build` y publica `dist/`.

Preparación, una vez:

1. En el panel: **Apps** → tu app → **Configuración → API Keys** → **Generar API Key**, con **Usar desde GitHub Actions** marcado, tu repositorio (`dueño/repo`) y la rama `main`.
2. En GitHub → **Settings → Secrets and variables → Actions**: secreto `KUBIY_API_KEY`; variables `KUBIY_APP_ID` y `KUBIY_SERVICE_ID` (aparecen al generar el API Key).
