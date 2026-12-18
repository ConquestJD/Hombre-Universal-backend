# Hombre Universal · API

🇬🇧 English · 🇪🇸 [Español](README.es.md)

REST API for **Hombre Universal**, a digital magazine. It manages users, publications, comments, *paramitas* and file uploads for the `hombreuniversal` frontend.

## Modules

| Module | What it does |
|---|---|
| `auth` | Sign-up and login with JWT (Passport) |
| `users` | Users and roles |
| `publications` | Articles, essays, scripts and memoirs; looked up by UUID, `slug` or `clientRef` |
| `comments` | Comments per publication |
| `paramitas` | CRUD for *paramitas* |
| `uploads` | Image uploads (Multer) |

## Tech stack

| Layer | Technology |
|---|---|
| Framework | NestJS 11 + TypeScript |
| Database | PostgreSQL + Prisma 7 (`pg` adapter) |
| Security | JWT, bcrypt, class-validator |
| Docs | Swagger at `/api/docs` |
| Deployment | Railway |

## Configuration

Copy `.env.example` to `.env`: `DATABASE_URL`, `PORT`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_URL`. The app refuses to start if a critical variable is missing.

## Local development

```bash
npm install          # also generates Prisma Client
npm run db:migrate
npm run db:seed
npm run start:dev    # http://localhost:3000
```

---

Built by [Juan Diego Huamán](https://www.linkedin.com/in/juandiegohuaman/) · [NeoWeb](https://neoweb.website)
