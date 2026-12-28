# Baldecash | Backend

API REST desarrollada como evaluación técnica para un sistema de gestión de usuarios. Implementa autenticación, autorización por roles, validación de entradas y borrado lógico.

**Frontend complementario:** [baldecash-frontend](https://github.com/PiaBorgoglio80/baldecash-frontend)

## Stack

NestJS 11 · TypeScript · TypeORM · MySQL · Passport JWT · Swagger/OpenAPI · Jest.

## Funcionalidades

- Inicio de sesión mediante JWT.
- Roles ADMIN (gestión) y REVIEWER (consulta).
- Listado, creación, edición y eliminación lógica de usuarios.
- Validaciones globales mediante ValidationPipe y DTOs.
- Migraciones de base de datos y datos ficticios de prueba mediante Faker.
- Documentación interactiva Swagger en `/api`.

## Ejecución local

Requisitos: Node.js 20 o posterior, npm y MySQL/MariaDB.

1. Clonar el repositorio e instalar dependencias.

```bash
git clone https://github.com/PiaBorgoglio80/baldecash-backend.git
cd baldecash-backend
npm install
```

2. Crear una base local vacía llamada `baldecash` y un archivo `.env` en la raíz.

```dotenv
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=tu_usuario_local
DB_PASSWORD=tu_contraseña_local
DB_NAME=baldecash
JWT_SECRET=reemplazar_por_un_secreto_aleatorio_local
JWT_EXPIRES=24h
```

3. Aplicar migraciones y, opcionalmente, cargar datos ficticios en una base de desarrollo vacía. Consultar `src/seeds/seed.ts` para las cuentas de demostración. No usar estas credenciales ni datos de prueba en producción.

```bash
npm run db:migrate
npm run seed
npm run start:dev
```

API: http://localhost:3000  
Swagger: http://localhost:3000/api

Para ejecutar el frontend en otro puerto, el backend necesita habilitar CORS para ese origen local. La configuración actual de `src/main.ts` no lo habilita; puede ajustarse localmente con `app.enableCors({ origin: 'http://localhost:5173' })` antes de escuchar peticiones.

## Endpoints

| Método | Ruta | Acceso |
| --- | --- | --- |
| POST | /auth/login | Público |
| GET | /users | ADMIN, REVIEWER |
| POST | /users | ADMIN |
| PUT | /users/:id | ADMIN |
| DELETE | /users/:id | ADMIN |

En Swagger, autenticarse con el token devuelto por el login mediante **Authorize**.

## Comandos de desarrollo

```bash
npm run build
npm test
npm run test:cov
npm run test:e2e
```

Los scripts están incluidos en el proyecto; su disponibilidad no implica que todas las pruebas hayan sido verificadas recientemente.

## Decisiones de implementación

Se utilizan guards de autenticación y permisos, contraseñas hasheadas, DTOs para validar entradas, migraciones para la evolución del esquema y soft delete para conservar registros sin mostrarlos como activos. El servicio de correo es un stub de la evaluación.

## Alcance

Proyecto de evaluación técnica, no un sistema de producción. Uso exclusivo para evaluación técnica.
