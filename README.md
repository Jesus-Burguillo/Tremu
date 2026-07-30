# Tremu 📋

> Trello, pero versión Temu 😎

Tremu es un gestor de tableros estilo Kanban (similar a Trello) construido como proyecto personal para practicar el desarrollo full-stack con TypeScript. Permite crear tableros, organizarlos en columnas y gestionar tareas dentro de ellas, con soporte para invitar a otros usuarios a colaborar en un mismo tablero.

## 🎯 Objetivo

El objetivo del proyecto es construir, desde cero, una aplicación tipo Trello que cubra un flujo completo de gestión de tareas colaborativa:

- Registro e inicio de sesión de usuarios.
- Creación y administración de tableros (*boards*).
- Organización de cada tablero en columnas (*columns*) reordenables.
- Creación, edición, movimiento y asignación de tareas (*tasks*) dentro de las columnas.
- Invitación de otros usuarios a un tablero para colaborar en equipo.

Es, sobre todo, un proyecto de aprendizaje: sirve para practicar diseño de APIs REST, modelado de datos relacional, autenticación con JWT y construcción de una SPA en React que consuma esa API.

## 🛠️ Stack tecnológico

**Backend** (`/backend`)
- Node.js + Express 5 + TypeScript
- Prisma ORM + PostgreSQL
- JWT (`jsonwebtoken`) + `bcrypt` para autenticación
- Swagger (`swagger-jsdoc` + `swagger-ui-express`) para documentar la API

**Frontend** (`/tremu-frontend`)
- React 19 + TypeScript + Vite
- React Router 7
- Tailwind CSS 4
- Axios
- react-hook-form
- sonner (notificaciones toast)

## 🏗️ Estructura del proyecto

```
Tremu/
├─ backend/
│  ├─ prisma/
│  │  └─ schema.prisma      # Modelo de datos: User, Board, BoardMember, Column, Task
│  └─ src/
│     ├─ app.ts             # Configuración de Express y montaje de rutas
│     ├─ index.ts           # Arranque del servidor
│     ├─ lib/prisma.ts      # Cliente de Prisma
│     ├─ middleware/        # Middleware de autenticación (JWT)
│     ├─ routes/            # authRoutes, userRoutes, boardRoutes, columnRoutes, taskRoutes
│     └─ swagger.ts         # Configuración de Swagger
└─ tremu-frontend/
   └─ src/
      ├─ api/               # Llamadas a la API (axios)
      ├─ context/           # AuthContext (estado de sesión)
      └─ pages/             # Login, Register, Dashboard
```

## 📦 Modelo de datos

- **User**: usuarios de la aplicación.
- **Board**: tableros, cada uno con un propietario (`owner`).
- **BoardMember**: tabla intermedia que relaciona usuarios con tableros y su rol (`owner`/`member`).
- **Column**: columnas dentro de un tablero, con un `order` para su posición.
- **Task**: tareas dentro de una columna, con `order`, descripción opcional y usuario asignado opcional.

## ✅ Estado actual

**Backend**
- [x] Registro y login (JWT + bcrypt)
- [x] CRUD de tableros + invitación de usuarios
- [x] CRUD de columnas + reordenación
- [x] CRUD de tareas + mover entre columnas + asignar a usuario
- [ ] Montar `taskRoutes` en `app.ts` (el código ya existe, falta conectarlo)
- [ ] Documentación Swagger completa (por ahora solo cubre `boardRoutes`)

**Frontend**
- [x] Páginas de Login y Register conectadas a la API
- [x] Contexto de autenticación (`AuthContext`)
- [ ] Vista de Dashboard con listado de tableros
- [ ] Vista de tablero con columnas y tareas (drag & drop)
- [ ] Rutas protegidas (guard para usuarios no autenticados)
- [ ] Capa de API para boards, columns y tasks

## 🚀 Cómo levantar el proyecto

### Backend

```bash
cd backend
npm install
cp .env.example .env   # configurar DATABASE_URL y JWT_SECRET
npx prisma migrate dev
npm run dev
```

La documentación interactiva de la API estará disponible en `http://localhost:<puerto>/api-docs` cuando `NODE_ENV=development`.

### Frontend

```bash
cd tremu-frontend
npm install
npm run dev
```

## 📝 Próximos pasos

1. Montar `taskRoutes` en `app.ts` para exponer los endpoints de tareas.
2. Construir el Dashboard: listado de tableros del usuario y creación de nuevos tableros.
3. Construir la vista de un tablero individual con columnas y tarjetas, aprovechando los endpoints de `move`/`reorder` ya existentes en el backend.
4. Añadir rutas protegidas en el frontend.
