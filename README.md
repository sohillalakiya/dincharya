# Dinacharya

Daily plan, EOD and project board for internal teams. Next.js (App Router) + Drizzle ORM + Postgres + Better Auth.

## Local setup

1. `docker compose up -d` starts Postgres.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. `pnpm install`, then `pnpm db:migrate`.
4. `pnpm db:seed`, or `pnpm db:seed:demo` for demo data.
5. `pnpm dev`, then log in as the Super Admin.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the app at `http://localhost:3000` |
| `pnpm build` | Production build |
| `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e` | Checks — see `docs/architecture/testing.md` |
| `pnpm db:generate` | Generates a SQL migration from schema changes |
| `pnpm db:migrate` | Applies drizzle-kit migrations to `DATABASE_URL` |
| `pnpm db:seed` | Creates the organisation and the first Super Admin |
| `pnpm db:seed:demo` | Loads a demo organisation with workspaces, projects, users and plans (local only) |

See `docs/architecture/configuration.md` for the full environment variable reference and `docs/sprints/` for the build plan.
