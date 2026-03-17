---
name: scaffold-project
description: Scaffold a new web project with React+Vite frontend and optional Express+MongoDB backend. Use when the user wants to create a new project, initialize a new app, or bootstrap a new codebase from scratch.
---

# Project Scaffolding

## Usage

Run the scaffold script from the directory where you want to create the project:

```bash
bash ~/.cursor/skills/scaffold-project/scaffold.sh
```

The script interactively asks for:
1. Project name
2. Description
3. Project type (frontend only or full stack)
4. Backend port (if full stack)

## What It Creates

### Frontend Only (option 1)
- React + Vite project via `yarn create vite`
- Dependencies: MUI, Redux Toolkit, React Router, Axios
- Full directory structure: pages, hooks, layouts, components, backend classes, store, utils, routes, images
- Boilerplate: MainLayout, HomePage, AppRoutes, ApiClient, ErrorHandler, authSlice, useAuth hook, ImageService
- Vite alias `@/` → `src/`
- `.env` files per environment

### Full Stack (option 2)
- Everything from Frontend Only, plus:
- Express backend with Mongoose, Bcrypt, JWT, Helmet, CORS
- Full directory structure: routes, controllers, models, services, middlewares, utils, config
- Boilerplate: User model with auth, CRUD routes/controllers/services, JWT middleware, error handling
- `.env` files per environment for backend

Both options include `.gitignore`, `README.md`, and an initial git commit.
