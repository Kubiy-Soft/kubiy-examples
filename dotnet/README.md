# API con .NET 10

Una minimal API en un solo proyecto.

## Probar en tu computadora

```bash
dotnet run         # muestra el puerto en la consola
```

## Configuración en Kubiy

| Campo | Valor |
|---|---|
| Runtime | .NET 10 (debe coincidir con el `TargetFramework` del `.csproj`) |
| Build Command | vacío |
| Health check | `/health` |

## Desplegar

- **CLI o Conectar GitHub** (se sube el código y Kubiy compila): Kubiy encuentra `MiApi.csproj`, ejecuta `dotnet publish` y arranca `MiApi.dll`.
- **GitHub Actions** (compila GitHub): el workflow ejecuta `dotnet publish` y sube solo la carpeta publicada. Kubiy ve las DLLs y no vuelve a compilar.

Si tu solución tiene varios proyectos (por ejemplo, uno de pruebas), publica solo el de la API.

### GitHub Actions

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica la API con `dotnet publish` y sube solo la carpeta publicada.

Preparación, una vez:

1. En el panel: **Apps** → tu app → **Configuración → API Keys** → **Generar API Key**, con **Usar desde GitHub Actions** marcado, tu repositorio (`dueño/repo`) y la rama `main`.
2. En GitHub → **Settings → Secrets and variables → Actions**: secreto `KUBIY_API_KEY`; variables `KUBIY_APP_ID` y `KUBIY_SERVICE_ID` (aparecen al generar el API Key).
