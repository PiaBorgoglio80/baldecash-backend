# Baldecash — Backend (NestJS + TypeORM + MySQL)

API de usuarios con **login JWT**, **roles (ADMIN/REVIEWER)**, CRUD con **soft-delete**, validaciones y **Swagger**.

## 🧱 Stack
- NestJS + TypeScript
- TypeORM (MySQL/MariaDB)
- Passport JWT
- class-validator / class-transformer
- Swagger (OpenAPI) en `/docs`

---

## ✅ Requisitos
- Node 18+
- MySQL/MariaDB (en Windows se probó con **XAMPP**)
- npm

---

## ⚙️ Variables de entorno
Crear un archivo **`.env`** en `backend/`:

```env
PORT=3000

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=baldecash

JWT_SECRET=supersecret_cambia_esto
JWT_EXPIRES=24h

🚀 Puesta en marcha

1-Instalar dependencias

npm install

2- Crear base de datos (si no existe)

CREATE DATABASE IF NOT EXISTS baldecash
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

3-Ejecutar migraciones

npm run typeorm -- migration:run -d src/data-source.ts

4-Levantar el servidor

npm run start:dev


API: http://localhost:3000

Swagger: http://localhost:3000/api

CORS: para el front en http://localhost:5173.
Si hace falta habilitarlo manualmente en main:

app.enableCors({ origin: ['http://localhost:5173'] });


🔐 Autenticación

POST /auth/login
Body:

{ "email": "admin@baldecash.test", "password": "Admin123!" }


Respuesta:

{ "access_token": "JWT...", "user": { "id": 2, "role": "ADMIN", ... } }


En Swagger, clic en Authorize y pegar: Bearer <access_token>.

Roles:

ADMIN → listar, crear, editar y eliminar usuarios.

REVIEWER → solo listar.


👤 Endpoints principales (protegidos con JWT + roles)

GET /users – Listar (ADMIN/REVIEWER)

POST /users – Crear (solo ADMIN)

PUT /users/:id – Editar (solo ADMIN)

DELETE /users/:id – Borrado lógico (solo ADMIN)

Los listados ocultan campos sensibles y excluyen registros borrados lógicamente.


🧪 Pruebas rápidas con curl

Login (ADMIN):

curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@baldecash.test","password":"Admin123!"}'


Listar usuarios (con token):

curl http://localhost:3000/users \
  -H "Authorization: Bearer TU_TOKEN"


Crear usuario (solo ADMIN):

curl -X POST http://localhost:3000/users \
  -H "Authorization: Bearer TU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Pru","lastName":"Eba","email":"prueba.api@example.com","password":"Password123!","role":"REVIEWER"}'


Editar (solo ADMIN):

curl -X PUT http://localhost:3000/users/ID \
  -H "Authorization: Bearer TU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"lastName":"Editado"}'


Eliminar (soft delete, solo ADMIN):

curl -X DELETE http://localhost:3000/users/ID \
  -H "Authorization: Bearer TU_TOKEN"


  🧠 Decisiones de diseño

Validaciones globales (ValidationPipe) con whitelist, forbidNonWhitelisted, transform.

Autorización: AuthGuard('jwt') + RolesGuard con decorador @Roles.

Soft delete: DELETE /users/:id marca deletedAt y excluye del listado/login.

Swagger: docs de endpoints/DTOs y @ApiBearerAuth() para usar el token.

Middleware de protección extra que exige header Authorization (además de los guards).

Mailer: servicio en modo stub (no envía mails reales para simplificar la prueba).


🧰 Scripts útiles
# ejecutar en dev
npm run start:dev

# build
npm run build

# TypeORM CLI
npm run typeorm -- -h

# migraciones
npm run typeorm -- migration:run -d src/data-source.ts
npm run typeorm -- migration:revert -d src/data-source.ts
npm run typeorm -- migration:create src/migrations/manual


🆘 Troubleshooting

ECONNREFUSED 127.0.0.1:3306 → encendé MySQL/MariaDB (en XAMPP: botón Start en MySQL).

Access denied for user ''@'localhost' → revisá DB_USER/DB_PASSWORD en .env.

401 en endpoints → el token venció o falta header. Volvé a loguear y usá Authorization: Bearer <token>.

Swagger sin auth → clic Authorize y pegá Bearer <token> completo.


📄 Licencia
Uso exclusivo para evaluación técnica.



### `.env.example` (opcional, como archivo aparte)
Pega este archivo en `backend/.env.example`:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=baldecash
JWT_SECRET=supersecret_cambia_esto
JWT_EXPIRES=24h
