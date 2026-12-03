# Ejemplos para desplegar en Kubiy Cloud

Proyectos mínimos, uno por tecnología, listos para desplegar en [Kubiy Cloud](https://www.kubiy.cloud). Cada carpeta funciona sola: cópiala como tu propio repositorio o úsala de guía para el tuyo.

| Carpeta | Tecnología | En Kubiy | Qué muestra |
|---|---|---|---|
| [static-html](static-html) | HTML y CSS | Sitio estático | Un sitio sin build |
| [static-vite](static-vite) | Vite | Sitio estático | Build en GitHub; se publica `dist/` |
| [node-express](node-express) | Node.js + Express | App Deploy · Node.js | API sin paso de build |
| [node-typescript](node-typescript) | Node.js + TypeScript | App Deploy · Node.js | Compila en GitHub; se sube el JavaScript |
| [python-flask](python-flask) | Python + Flask | App Deploy · Python (gunicorn) | App WSGI |
| [python-fastapi](python-fastapi) | Python + FastAPI | App Deploy · Python (uvicorn) | App ASGI |
| [go](go) | Go | App Deploy · Go | Binario compilado en GitHub |
| [dotnet](dotnet) | .NET 10 | App Deploy · .NET | `dotnet publish` en GitHub; se suben las DLLs |

Todas las apps de servidor escuchan en el puerto de la variable `PORT` (Kubiy la define) y responden `/` y `/health`.

## Tres formas de desplegar

| Forma | Dónde se compila | Cuándo conviene |
|---|---|---|
| **CLI** (`kubiy deploy`) | En el servidor de Kubiy | Deploys manuales desde tu computadora |
| **Conectar GitHub** (panel) | En el servidor de Kubiy, en cada push | Lo más simple: no escribes ningún workflow |
| **GitHub Actions** | En GitHub | Correr pruebas antes de desplegar y subir solo el build |

### CLI

```bash
npm install -g kubiy
kubiy login
kubiy link <appId>             # el ID de la app que creaste en el panel
kubiy deploy -m "Primera versión"
```

Para sitios estáticos agrega `--static`.

### Conectar GitHub

En el panel, al crear la app (o en su configuración), conecta tu cuenta de GitHub y elige el repositorio y la rama. Kubiy despliega en cada push.

### GitHub Actions

Cada carpeta trae `.github/workflows/deploy.yml`. Al copiar la carpeta como tu repositorio, el workflow queda activo. Preparación, una vez por repositorio:

1. En el panel ([www.kubiy.cloud](https://www.kubiy.cloud)): **Apps** → tu app → **Configuración → API Keys** → **Generar API Key**. Marca **Usar desde GitHub Actions** e indica tu repositorio (`dueño/repo`) y la rama (`main`). Copia el API Key: solo se muestra una vez.
2. En tu repositorio de GitHub → **Settings → Secrets and variables → Actions**:
   - secreto `KUBIY_API_KEY`: el API Key;
   - variables `KUBIY_APP_ID` y `KUBIY_SERVICE_ID`: aparecen al generar el API Key.

Kubiy acepta el deploy solo desde ese repositorio y esa rama: un fork, un pull request u otra rama se rechazan aunque tengan el API Key. Guía completa: [docs.kubiy.com/cli/github-actions](https://docs.kubiy.com/cli/github-actions).

## Ayuda

- Documentación: [docs.kubiy.com](https://docs.kubiy.com)
- Soporte: support@kubiy.com

Los ejemplos tienen licencia MIT: úsalos como base de tus proyectos.
