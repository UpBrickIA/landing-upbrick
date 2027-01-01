# UpBrick — Residencias de autor

Landing de UpBrick para explorar una colección de residencias en España y
Chile, filtrar propiedades y enviar consultas privadas.

La aplicación está preparada para ejecutarse de forma independiente con
TanStack Start y desplegarse en Vercel. No necesita Tempo ni Grok.

## Requisitos

- Node.js 22 o compatible
- npm

## Desarrollo local

```sh
npm ci
npm run dev
```

## Verificaciones

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

`npm run build` también ejecuta las migraciones pendientes si `DATABASE_URL`
está definida. No configures una base de producción para una compilación local.

## Configuración de despliegue

Configura las variables de entorno desde el panel del proveedor de despliegue;
no guardes secretos en el repositorio. La app usa `DATABASE_URL` para conectar
con PostgreSQL y aplicar migraciones; en desarrollo, usa PGLite si esa variable
no está configurada. Las rutas privadas `/api/v1/*` requieren `UPBRICK_API_KEY`;
configura `UPBRICK_CORS_ORIGIN` para restringir su origen cuando se consuman
desde otro dominio.

## Licencia

Este repositorio no incluye una licencia. No se concede permiso de reutilización
o redistribución; añade una licencia únicamente cuando se haya decidido la
política del proyecto.
