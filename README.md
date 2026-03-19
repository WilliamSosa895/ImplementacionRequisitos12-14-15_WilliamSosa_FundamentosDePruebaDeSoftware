# Sistema de recuperacion de contrasena (RF-12 + RF-14)

Este repositorio contiene:

- Backend API (Node.js + Express + PostgreSQL)
- Frontend web (React + Vite)
- Cliente movil (adaptador de servicios)
- Cliente CLI (operacion por linea de comandos)
- Orquestacion con Docker Compose

## 1. Requisitos

- Docker Desktop (recomendado para despliegue rapido)
- Node.js 20+ (si ejecutas sin contenedores)
- PowerShell 7+ en Windows para scripts de red

## 2. Arquitectura y puertos

Servicios principales por defecto:

- Frontend web: `5273`
- Backend API: `3000`
- PostgreSQL: `5433` (host) -> `5432` (contenedor)
- MailHog SMTP UI: `8025`
- MailHog SMTP: `1025`

Rutas API clave:

- `POST /auth/password-reset/request`
- `POST /auth/password-reset/confirm`
- `GET /health`

## 3. Variables de entorno

Archivo base: `.env`

Variables relevantes para despliegue por red:

- `APP_BASE_URL` (URL publica del frontend)
- `CORS_ORIGIN` (origen permitido por backend)
- `VITE_API_BASE_URL` (URL publica del backend consumida por frontend)

Variables SMTP (correo):

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`

## 4. Despliegue recomendado con Docker (entorno local)

Desde la raiz del proyecto:

```powershell
docker compose up -d postgres mailhog backend frontend
```

Verificacion:

```powershell
Invoke-RestMethod http://localhost:3000/health
Invoke-WebRequest http://localhost:5273 -UseBasicParsing | Select-Object -ExpandProperty StatusCode
```

Accesos:

- Frontend: `http://localhost:5273`
- API: `http://localhost:3000`
- MailHog: `http://localhost:8025`

## 5. Despliegue en red local (LAN)

Cuando cambies de red, actualiza IP de forma automatica:

```powershell
pwsh -NoProfile -ExecutionPolicy Bypass -File .\scripts\update-network-ip.ps1 -IpAddress <TU_IP_LAN>
```

Este script:

- actualiza `.env` (`APP_BASE_URL`, `CORS_ORIGIN`, `VITE_API_BASE_URL`)
- recrea `backend` y `frontend`

Validacion LAN:

```powershell
Invoke-RestMethod http://<TU_IP_LAN>:3000/health
Invoke-WebRequest http://<TU_IP_LAN>:5273 -UseBasicParsing | Select-Object -ExpandProperty StatusCode
```

Luego puedes acceder desde otros dispositivos de la misma red:

- `http://<TU_IP_LAN>:5273` (web)
- `http://<TU_IP_LAN>:8025` (MailHog)

## 6. Ejecucion sin contenedores (desarrollo)

Instalar dependencias:

```powershell
npm --prefix backend install
npm --prefix frontend install
npm --prefix clients/mobile install
npm --prefix clients/cli install
```

Levantar backend y frontend:

```powershell
npm --prefix backend run dev
npm --prefix frontend run dev
```

Nota: en modo no contenedor debes tener PostgreSQL y SMTP disponibles segun tu configuracion de `.env`.

## 7. Ejecucion por cliente

### Web

- Abrir frontend en navegador
- Flujo: solicitar reset -> revisar correo -> confirmar nueva contrasena

### Cliente movil (adaptador)

Configurar variables:

- `API_BASE_URL` o `EXPO_PUBLIC_API_BASE_URL`
- `API_TIMEOUT_MS` o `EXPO_PUBLIC_API_TIMEOUT_MS`

### CLI

Configurar `API_BASE_URL` y ejecutar:

```powershell
node .\clients\cli\src\index.js reset request --email user@example.com
node .\clients\cli\src\index.js reset confirm --token <TOKEN> --new-password Password#12345 --confirm-password Password#12345
```

## 8. Pruebas

Ejecutar suites:

```powershell
npm --prefix backend test
npm --prefix frontend test
npm --prefix clients/mobile test
npm --prefix clients/cli test
```

## 9. Despliegue en distintos entornos

### Entorno de desarrollo local

- Usa Docker Compose con `localhost`.
- Recomendado para pruebas rapidas y depuracion.

### Entorno LAN / laboratorio

- Usa script `update-network-ip.ps1` con IP activa.
- Permite acceso desde multiples equipos/dispositivos.

### Entorno servidor/produccion (base)

- Construye y ejecuta servicios con Docker en un host Linux.
- Ajusta `.env` con dominio/IP publica y SMTP real.
- Publica solo puertos necesarios y protege el acceso (firewall/reverse proxy/TLS).
- Valida `CORS_ORIGIN` con el dominio real del frontend.

## 10. Solucion de problemas

- Si frontend no inicia por puerto ocupado, valida conflictos en host y usa el puerto configurado (`5273`).
- Si no llega correo en entorno local, revisa `http://localhost:8025` o `http://<IP>:8025`.
- Si cambia la red, vuelve a ejecutar `update-network-ip.ps1`.
- Si backend no responde, revisar contenedores:

```powershell
docker compose ps
docker compose logs backend --tail 100
```
