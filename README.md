# belajar-vibecoding

Backend API starter using **Bun**, **ElysiaJS**, **Drizzle ORM**, and **MySQL**.

## Prerequisites

- [Bun](https://bun.com) (v1.4+)
- MySQL server (e.g., MySQL 8+)

## Setup

1. Install dependencies:
   ```bash
   bun install
   ```

2. Configure environment variables by copying `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Update `DATABASE_URL` in `.env` to match your MySQL credentials and target database.

3. Make sure the target MySQL database exists (for example, `belajar_vibecoding`), then apply schema changes:
   ```bash
   bun run db:migrate
   ```
   Or push the schema directly during development:
   ```bash
   bun run db:push
   ```

## Scripts

- `bun run dev` — Start the server in watch mode
- `bun run start` — Start the server
- `bun run typecheck` — Run `bun check` for TypeScript type checking
- `bun run db:generate` — Generate SQL migrations from `src/db/schema.ts`
- `bun run db:migrate` — Apply generated migrations to MySQL
- `bun run db:push` — Push schema directly to MySQL
- `bun run db:studio` — Open Drizzle Studio

## Endpoints

- `GET /` — Basic service status
- `GET /health` — Verifies server health and MySQL database connectivity
