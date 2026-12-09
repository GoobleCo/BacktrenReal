# Backend Alarcoin

API en Node.js + Express con PostgreSQL. Tiene CRUD de usuarios y heads, autenticación con JWT y documentación con Swagger.

## Cómo correrlo

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Copiar `.env.example` como `.env` y completar los datos de la base de datos y el `JWT_SECRET`.
3. Crear las tablas con `src/schemas.sql`.
4. Arrancar el servidor:

   ```bash
   npm start
   ```

## Swagger

- UI: http://localhost:3000/api-docs
- JSON: http://localhost:3000/api-docs.json

Para probar rutas protegidas desde Swagger: hacé login en `/auth/login`, copiá el `token` y pegalo en el botón **Authorize**.

## Autenticación

| Método | Ruta | Qué hace | Token |
| --- | --- | --- | --- |
| POST | `/auth/register` | Crea un usuario con la contraseña encriptada (bcrypt) y devuelve un token | No |
| POST | `/auth/login` | Verifica email y contraseña y devuelve un token | No |
| GET | `/auth/me` | Devuelve el usuario logueado | Sí |

Las rutas protegidas esperan el header `Authorization: Bearer <token>`.

## Rutas protegidas

- `PUT /users/:id` y `DELETE /users/:id`: requieren token, y solo podés modificar tu propio usuario.
- `POST /heads`, `PUT /heads/:id` y `DELETE /heads/:id`: requieren token.
- Las rutas `GET` son públicas.

Ejemplos de todas las peticiones en `peticiones.http`.
