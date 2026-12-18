# Hombre Universal · API

🇬🇧 [English](README.md) · 🇪🇸 Español

API REST de la revista digital **Hombre Universal**. Gestiona usuarios, publicaciones, comentarios, paramitas y archivos para el frontend `hombreuniversal`.

## Módulos

| Módulo | Qué hace |
|---|---|
| `auth` | Registro y login con JWT (Passport) |
| `users` | Usuarios y roles |
| `publications` | Artículos, ensayos, libretos y memorias; se buscan por UUID, `slug` o `clientRef` |
| `comments` | Comentarios por publicación |
| `paramitas` | CRUD de paramitas |
| `uploads` | Subida de imágenes (Multer) |

## Stack

| Capa | Tecnología |
|---|---|
| Framework | NestJS 11 + TypeScript |
| Base de datos | PostgreSQL + Prisma 7 (adapter `pg`) |
| Seguridad | JWT, bcrypt, class-validator |
| Documentación | Swagger en `/api/docs` |
| Despliegue | Railway |

## Configuración

Copia `.env.example` a `.env`: `DATABASE_URL`, `PORT`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_URL`. La app no arranca si falta alguna variable crítica.

## Desarrollo local

```bash
npm install          # genera Prisma Client
npm run db:migrate
npm run db:seed
npm run start:dev    # http://localhost:3000
```

---

Desarrollado por [Juan Diego Huamán](https://www.linkedin.com/in/juandiegohuaman/) · [NeoWeb](https://neoweb.website)
