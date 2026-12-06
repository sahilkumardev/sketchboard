# SketchBoard

An infinite-canvas workspace for diagrams, system architecture, wireframes, and rough ideas, built with Next.js 16 and Excalidraw.

Live app: [sketchboard.axisbuddy.com](https://sketchboard.axisbuddy.com)

## Features

- **Instant guest canvas:** Sketch immediately at `/` with local IndexedDB persistence and promote guest work into a cloud board after signing in.
- **Organization workspaces:** Create and switch between multi-tenant organizations powered by Better Auth.
- **Cloud boards and templates:** Start from Blank, Architecture, Wireframe, Flowchart, or Mind map presets, with search, sorting, rename, trash, restore, and permanent delete.
- **Offline-first sync and conflict handling:** Edits save locally right away, sync to PostgreSQL with version checks, and surface a conflict banner when cloud and local versions diverge.
- **Board media and icon library:** Upload images (up to 5 MB each, 50 per board) to authenticated Cloudinary storage and search/insert Hugeicons directly onto the canvas.
- **PWA and offline drawing:** Installable Progressive Web App that opens the local wireframe canvas at `/` even without internet, saves work to IndexedDB, and supports Light, Dark, and Chalkboard modes (`Alt+Shift+T` for mode, `Alt+Shift+G` for surface).

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching, React Compiler) & React 19
- **Canvas:** Excalidraw (`@excalidraw/excalidraw`)
- **Database and ORM:** PostgreSQL & Prisma (`@prisma/adapter-pg`)
- **Auth:** Better Auth (GitHub & Google OAuth, organization plugin, encrypted OAuth tokens)
- **Storage and State:** Cloudinary, IndexedDB (`idb-keyval`), Zustand, TanStack Query, TanStack Form
- **UI and Tooling:** Tailwind CSS v4, Base UI, Hugeicons, Boneyard, Zod, Biome, TypeScript

## Quick Start (Self-Hosting / Local Dev)

1. Install dependencies (requires Node.js 20+ and `pnpm`):

   ```bash
   pnpm install
   ```

2. Create `.env` from `.env.example`:

   ```bash
   cp .env.example .env
   ```

   Configure PostgreSQL (`DATABASE_URL`), `BETTER_AUTH_SECRET` (at least 32 characters), `BETTER_AUTH_URL`, GitHub and Google OAuth credentials, and Cloudinary keys. See `.env.example` for every variable and callback URL format.

   By default, self-hosted instances allow unlimited signups. Set `MAX_REGISTERED_USERS` in `.env` if you want to cap total accounts.

3. Run database migrations:

   ```bash
   pnpm db:migrate
   ```

4. Start the development server:

   ```bash
   pnpm dev
   ```

## Available Scripts

- `pnpm dev`: Start the local Next.js development server.
- `pnpm build` / `pnpm start`: Build and run the production server.
- `pnpm check` / `pnpm check:fix`: Run Biome formatting and lint checks.
- `pnpm typecheck`: Run TypeScript type checking.
- `pnpm script:check:all`: Run `check:fix` and `typecheck` in sequence.
- `pnpm db:migrate` / `pnpm db:generate`: Run Prisma migrations and regenerate Prisma Client.
- `pnpm script:clean:modules`: Clean build artifacts and `node_modules` (supports `--dry-run` and `--keep-modules`).

## Contributing and Security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
- Review [SECURITY.md](SECURITY.md) for reporting vulnerabilities privately.
- Follow our [Code of Conduct](CODE_OF_CONDUCT.md) in all project spaces.

## License

SketchBoard is open source under the [MIT License](LICENSE).
