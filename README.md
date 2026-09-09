# CursorAgent — Task Board

A small but complete Next.js application used to exercise the Cloud Agent development environment end to end. It follows the stack defined in `.cursorrules`.

## Stack

- **Next.js 16 (App Router) + React 19** — Server Components fetch data; Client Components handle interaction.
- **TypeScript** (strict).
- **Tailwind CSS v4** — utility classes only.
- **Prisma + PostgreSQL** — `Task` model with migrations.
- **Zustand** — minimal client-side UI state (the active list filter).
- **Vitest** — unit tests for business logic.

## Project layout

```
src/
  app/                     # App Router entrypoints (server components)
  features/tasks/          # Feature-driven module
    components/            # Client components (form, board)
    actions.ts            # Server actions (create/toggle/delete)
    taskFilters.ts        # Pure business logic (filter/sort/validate)
    taskFilters.test.ts   # Vitest unit tests
    useTaskFilterStore.ts # Zustand store
    types.ts
  lib/prisma.ts            # Prisma client singleton
prisma/                    # schema + migrations
.cursor/                   # Cloud Agent environment (install/start scripts)
```

## Local development

Requires Node 20+ and a reachable PostgreSQL instance.

```bash
npm ci                     # install deps (runs `prisma generate`)
cp .env.example .env       # configure DATABASE_URL
npm run db:migrate         # apply migrations (prisma migrate deploy)
npm run dev                # http://localhost:3000
```

## Useful scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm test` | Run Vitest unit tests |
| `npm run lint` | Run ESLint |
| `npm run build` | Production build |
| `npm run db:migrate` | Apply Prisma migrations |
| `npm run db:migrate:dev` | Create/apply a new migration in development |

## Cloud Agent environment

`.cursor/environment.json` wires the environment lifecycle:

- **install** (`.cursor/scripts/install.sh`) — installs PostgreSQL (system dependency) and Node dependencies.
- **start** (`.cursor/scripts/start.sh`) — starts PostgreSQL, provisions the app role/database, and applies migrations.
- **terminals** — runs `npm run dev` on port 3000.
