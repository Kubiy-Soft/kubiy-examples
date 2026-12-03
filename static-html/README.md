# Sitio estático sin build

HTML y CSS listos para publicar: no hay paso de build.

## Configuración en Kubiy

Crea un **Sitio estático** en el panel.

## Desplegar

- **Desde el panel:** comprime los archivos (con `index.html` en la raíz del ZIP) y súbelos.
- **CLI:** desde esta carpeta, `kubiy link <appId>` y luego `kubiy deploy --static -m "Primera versión"`. El CLI publica la carpeta porque tiene `index.html`.

### GitHub Actions

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica la carpeta en cada push a `main`.

Preparación, una vez:

1. En el panel: **Apps** → tu app → **Configuración → API Keys** → **Generar API Key**, con **Usar desde GitHub Actions** marcado, tu repositorio (`dueño/repo`) y la rama `main`.
2. En GitHub → **Settings → Secrets and variables → Actions**: secreto `KUBIY_API_KEY`; variables `KUBIY_APP_ID` y `KUBIY_SERVICE_ID` (aparecen al generar el API Key).
