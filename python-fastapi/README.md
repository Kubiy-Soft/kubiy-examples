# API con Python y FastAPI

## Probar en tu computadora

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn main:app --reload      # http://localhost:8000
pytest
```

## Configuración en Kubiy

| Campo | Valor |
|---|---|
| Runtime | Python 3.12 o superior |
| Preset de inicio | `uvicorn`, target `main:app` |
| Build Command | vacío (Kubiy instala `requirements.txt`) |
| Health check | `/health` |

Kubiy instala uvicorn por su cuenta; no hace falta agregarlo a `requirements.txt`.

## Desplegar

- **CLI:** `kubiy link <appId>` y `kubiy deploy -m "Primera versión"`. `.kubiyignore` deja fuera las pruebas.
- **Conectar GitHub:** elige el repositorio y la rama en el panel.

### GitHub Actions

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) corre las pruebas y sube el código; Kubiy instala las dependencias.

Preparación, una vez:

1. En el panel: **Apps** → tu app → **Configuración → API Keys** → **Generar API Key**, con **Usar desde GitHub Actions** marcado, tu repositorio (`dueño/repo`) y la rama `main`.
2. En GitHub → **Settings → Secrets and variables → Actions**: secreto `KUBIY_API_KEY`; variables `KUBIY_APP_ID` y `KUBIY_SERVICE_ID` (aparecen al generar el API Key).
