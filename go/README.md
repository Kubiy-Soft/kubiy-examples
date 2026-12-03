# API con Go

Solo la biblioteca estándar.

## Probar en tu computadora

```bash
go run .           # http://localhost:8080
go test ./...
```

## Configuración en Kubiy

| Campo | Valor |
|---|---|
| Runtime | Go 1.22 o superior |
| Health check | `/health` |
| Build Command | depende de cómo despliegas (abajo) |

## Desplegar

- **CLI o Conectar GitHub** (se sube el código y Kubiy compila): deja el Build Command vacío. Kubiy ejecuta `go build` y genera el binario `kubiy-app`.
- **GitHub Actions** (compila GitHub): pon como Build Command `chmod +x kubiy-app`. El workflow compila para Linux amd64 (la arquitectura de los servidores de Kubiy) un binario llamado `kubiy-app` y sube solo ese archivo. Sin ese Build Command, Kubiy intentaría compilar y fallaría, porque no se sube el código fuente.

### GitHub Actions

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) corre las pruebas, compila el binario y sube solo el binario.

Preparación, una vez:

1. En el panel: **Apps** → tu app → **Configuración → API Keys** → **Generar API Key**, con **Usar desde GitHub Actions** marcado, tu repositorio (`dueño/repo`) y la rama `main`.
2. En GitHub → **Settings → Secrets and variables → Actions**: secreto `KUBIY_API_KEY`; variables `KUBIY_APP_ID` y `KUBIY_SERVICE_ID` (aparecen al generar el API Key).
