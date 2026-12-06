# Contributing to SketchBoard

Thanks for helping improve SketchBoard ([sketchboard.axisbuddy.com](https://sketchboard.axisbuddy.com)). Use this guide to set up your local environment, verify changes, and submit pull requests.

## Prerequisites

- **Node.js** 20 or later
- **pnpm** 12.x (`preinstall` enforces `pnpm` via `only-allow`)
- **PostgreSQL** database (local or hosted)
- **GitHub** and **Google** OAuth app credentials
- **Cloudinary** account for authenticated board image uploads

## Local Setup

1. Fork [sahilkumardev/sketchboard](https://github.com/sahilkumardev/sketchboard) and clone your fork:

   ```bash
   git clone https://github.com/<your-username>/sketchboard.git
   cd sketchboard
   ```

2. Install dependencies (this also runs `prisma generate` via `postinstall`):

   ```bash
   pnpm install
   ```

3. Copy the environment template and fill in your credentials:

   ```bash
   cp .env.example .env
   ```

   Set your OAuth callback URLs in GitHub and Google to:
   - `http://localhost:3000/api/auth/callback/github`
   - `http://localhost:3000/api/auth/callback/google`

   Leave `MAX_REGISTERED_USERS` unset for unlimited local signups, or set a positive integer to cap registrations.

4. Apply database migrations:

   ```bash
   pnpm db:migrate
   ```

5. Start the development server:

   ```bash
   pnpm dev
   ```

   Open `http://localhost:3000` to verify the canvas loads.

## Project Structure

- `src/app/`: App Router pages (`/`, `/auth`, `/organization`, `/boards/[boardId]`, `/create-organization`, `/offline`, `/privacy`) and API routes (`/api/auth/[...all]`, `/api/boards/...`, `/api/icons/search`).
- `src/features/`: Feature modules (`auth`, `boards`, `cloudinary`, `icons`, `organization`, `pwa`).
- `src/components/`: Shared UI primitives (Base UI wrappers, Boneyard skeletons, status views, theme switcher).
- `src/lib/` and `src/providers/`: Prisma database singleton, font loading, React Query, and theme providers.
- `prisma/`: PostgreSQL schema (`schema.prisma`) and SQL migrations.
- `scripts/`: Repository maintenance scripts (`fix-and-clean.mts`, `clean-modules.mts`).
- `env.ts`: Runtime environment validation using `@t3-oss/env-nextjs` and Zod.

## Scripts and Verification

Run these checks before opening a pull request:

| Command                     | Purpose                                                 |
| --------------------------- | ------------------------------------------------------- |
| `pnpm check`                | Run Biome formatting and lint checks                    |
| `pnpm check:fix`            | Auto-fix Biome formatting, imports, and safe lint rules |
| `pnpm typecheck`            | Run TypeScript (`tsc --noEmit`)                         |
| `pnpm script:check:all`     | Run `check:fix` and `typecheck` together                |
| `pnpm exec prisma validate` | Validate `prisma/schema.prisma`                         |
| `pnpm build`                | Build the Next.js production bundle                     |
| `pnpm db:generate`          | Regenerate Prisma Client after schema edits             |
| `pnpm bones:build`          | Rebuild Boneyard skeletons when loading layouts change  |

## Code Conventions

- **Formatting and linting:** Biome enforces 2-space indentation, double quotes, and grouped imports (`biome.json`).
- **Path aliases:** Use the configured `@/` and `@env` aliases (`tsconfig.json`) rather than deep relative paths.
- **Next.js 16:** This app uses `cacheComponents`, `partialPrefetching`, `reactCompiler`, and `experimental.useOffline`. Check `node_modules/next/dist/docs/` (see `AGENTS.md`) before changing Next.js APIs or route conventions.
- **UI stack:** Build controls with `@base-ui/react`, Tailwind CSS v4 tokens in `src/styles/globals.css`, and `@hugeicons/react` icons.
- **Secrets:** Never commit `.env` files, database URLs, OAuth secrets, or Cloudinary keys.

## Pull Request Process

1. Create a focused branch from `main` (for example, `feat/board-export` or `fix/sync-conflict`).
2. Keep pull requests scoped to one feature or fix. Include screenshots or screen recordings for UI changes.
3. Update `prisma/migrations` if you change `prisma/schema.prisma`, and update `.env.example` if you add environment variables.
4. Confirm `pnpm check`, `pnpm typecheck`, `pnpm exec prisma validate`, and `pnpm build` pass locally.
5. Fill out the pull request template with what changed and how you verified it.

## Issues and Security Reports

- **Bugs and feature requests:** Use the GitHub issue templates so maintainers have reproduction steps.
- **Security vulnerabilities:** Follow [SECURITY.md](SECURITY.md) and report privately instead of opening a public issue.

## Community Standards

All participation is governed by our [Code of Conduct](CODE_OF_CONDUCT.md).
