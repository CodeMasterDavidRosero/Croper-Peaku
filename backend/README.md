# Products API (NestJS)

API REST con NestJS + MongoDB para gestionar productos protegidos con JWT.

## Ejecucion local

```bash
cd backend
npm install
npm run start:dev
```

Por defecto corre en `http://localhost:3001`.

## Autenticacion

1. Enviar `POST /auth/login` con `email` y `password` (ver credenciales en `.env`).
2. Copiar el `accessToken` y usarlo como `Authorization: Bearer <token>` en los demas endpoints.

## Endpoints principales

- `POST /auth/login` (publico)
- `POST /products` (JWT)
- `GET /products` (JWT)
- `GET /products/:id` (JWT)
- `PATCH /products/:id` (JWT)
- `DELETE /products/:id` (JWT)
- `GET /requests` y `POST /requests` (demostracion previa, sin JWT)
- `GET /health`

## URLs locales

- API base: `http://localhost:3001`
- Swagger: `http://localhost:3001/api/docs` (incluye botón de "Authorize" para probar JWT)
- Health: `http://localhost:3001/health`

## Pruebas

```bash
cd backend
npm run test
npm run test:e2e
```

## Variables de entorno

Copiar desde `.env.example` y ajustar:

- `MONGODB_URI` (cadena valida)
- `PORT` (default `3001`)
- `CORS_ORIGINS`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Crear archivo local `.env` (no versionado):

```bash
# Windows (PowerShell/cmd)
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

## Troubleshooting rapido

- Error `EADDRINUSE`:
  - El puerto ya esta ocupado por otro proceso.
  - Cambia `PORT` en `.env` o libera el proceso que usa ese puerto.

## Notas

- Validacion con `class-validator` + `ValidationPipe`.
- Persistencia en MongoDB.
- Documentacion de arquitectura y decisiones tecnicas en `../README.md`.
