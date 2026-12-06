<div align="center">
  <a href="https://sketchboard.axisbuddy.com">
    <img src="public/icons/icon-192x192.png" alt="SketchBoard Logo" width="88" height="88" />
  </a>

  <h1>SketchBoard</h1>

  <p>
    An infinite-canvas workspace for diagrams, system architecture, wireframes, and rough ideas.
    <br />
    Built with Next.js 16, Excalidraw, Better Auth, Prisma, and Cloudinary.
  </p>

  <p>
    <a href="https://sketchboard.axisbuddy.com">
      <img src="https://img.shields.io/badge/Live_App-sketchboard.axisbuddy.com-d43b12?style=flat-square" alt="Live App" />
    </a>
    <a href="https://github.com/sahilkumardev/sketchboard/actions/workflows/ci.yml">
      <img src="https://img.shields.io/github/actions/workflow/status/sahilkumardev/sketchboard/ci.yml?branch=main&label=CI&style=flat-square" alt="CI Status" />
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-171717?style=flat-square" alt="MIT License" />
    </a>
  </p>

  <p>
    <a href="https://sketchboard.axisbuddy.com">Live App</a>
    &nbsp;|&nbsp;
    <a href="#quick-start">Quick Start</a>
    &nbsp;|&nbsp;
    <a href="CONTRIBUTING.md">Contributing</a>
    &nbsp;|&nbsp;
    <a href="https://github.com/sahilkumardev/sketchboard/issues/new?template=bug_report.yml">Report Bug</a>
    &nbsp;|&nbsp;
    <a href="https://github.com/sahilkumardev/sketchboard/issues/new?template=feature_request.yml">Request Feature</a>
  </p>
</div>

---

## Highlights

- **Instant Guest & Offline Canvas:** Start drawing immediately at `/` with zero signup. Work persists locally in IndexedDB, and the PWA service worker keeps the canvas and starter templates available even without internet.
- **Starter Wireframe & Diagram Templates:** Drop in **Wireframe**, **Architecture**, **Flowchart**, or **Mind map** layouts from the welcome screen, main menu, or workspace board creation dialog.
- **Organization Workspaces:** Create and switch between multi-tenant team organizations powered by Better Auth.
- **Versioned Cloud Sync:** Edits save locally right away, sync to PostgreSQL with version checks, and surface a conflict resolution banner if cloud and local changes diverge.
- **Board Media & Icon Library:** Upload images (up to 5 MB per file, 50 files per board) to authenticated Cloudinary storage and search/insert Hugeicons directly onto the canvas.
- **Canvas Modes & Surfaces:** Switch between **Light**, **Dark**, and **Chalkboard** modes with **Dot**, **Grid**, or **Plain** backgrounds.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt + Shift + T` | Cycle board mode (Light, Dark, Chalkboard) |
| `Alt + Shift + G` | Cycle canvas surface (Dot, Grid, Plain) |
| `Alt + Shift + D` | Toggle appearance theme |

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching, React Compiler), React 19 |
| **Canvas** | Excalidraw (`@excalidraw/excalidraw`) |
| **Database & ORM** | PostgreSQL, Prisma (`@prisma/adapter-pg`) |
| **Authentication** | Better Auth (GitHub & Google OAuth, Organization plugin, encrypted OAuth tokens) |
| **Media & Storage** | Cloudinary (authenticated raw storage), IndexedDB (`idb-keyval`) |
| **State & Forms** | Zustand, TanStack Query, TanStack Form, Zod |
| **UI & Styling** | Tailwind CSS v4, Base UI (`@base-ui/react`), Hugeicons, Boneyard |
| **Code Quality** | TypeScript, Biome |

## Quick Start

### Prerequisites

- **Node.js** 20 or later (22 LTS recommended)
- **pnpm** 12.x (`preinstall` enforces `pnpm`)
- **PostgreSQL** database (local or hosted, such as Supabase)
- **GitHub** and **Google** OAuth credentials
- **Cloudinary** account

### Setup Steps

1. **Clone and install dependencies** (automatically runs `prisma generate`):

   ```bash
   git clone https://github.com/sahilkumardev/sketchboard.git
   cd sketchboard
   pnpm install
   ```

2. **Configure environment variables:**

   ```bash
   cp .env.example .env
   ```

   Fill in `.env` (validated by [env.ts](env.ts)):
   - `DATABASE_URL` (and optional `DIRECT_URL` for pooled PostgreSQL connections)
   - `BETTER_AUTH_SECRET` (at least 32 characters; generate with `openssl rand -base64 32`)
   - `BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` (`http://localhost:3000` for local dev)
   - `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` (callback: `<BETTER_AUTH_URL>/api/auth/callback/github`)
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (callback: `<BETTER_AUTH_URL>/api/auth/callback/google`)
   - `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET`
   - `MAX_REGISTERED_USERS` (optional; leave unset for unlimited signups)

3. **Run database migrations:**

   ```bash
   pnpm db:migrate
   ```

4. **Start the development server:**

   ```bash
   pnpm dev
   ```

   Open `http://localhost:3000` in your browser.

## Project Structure

```text
prisma/
  schema.prisma        Database schema and migrations
public/
  assets/              Static visual assets
  icons/               PWA icons and SketchBoard mark
scripts/
  clean-modules.mts    Workspace artifact cleanup utility
  fix-and-clean.mts    Combined Biome + TypeScript runner
src/
  app/                 App Router pages and API route handlers
  components/          Shared UI primitives, skeletons, privacy view, status views
  features/
    auth/              Better Auth config, providers, session helpers, sign-in UI
    boards/            Excalidraw stage, guest/cloud sync engines, board dialogs
    cloudinary/        Authenticated asset upload/download API and local file cache
    icons/             Hugeicons search API and canvas insertion menu
    organization/      Organization creation, switcher, and workspace shell
    pwa/               Service worker, manifest, install/update/offline UI
  lib/                 Prisma singleton and font configuration
  providers/           TanStack Query and theme providers
  styles/              Tailwind CSS v4 tokens and Excalidraw theme overrides
env.ts                 Runtime environment schema validation
```

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Build the production bundle |
| `pnpm start` | Start the production server |
| `pnpm check` | Run Biome formatting and lint checks |
| `pnpm check:fix` | Auto-fix Biome formatting, imports, and safe lint issues |
| `pnpm typecheck` | Run TypeScript (`tsc --noEmit`) |
| `pnpm script:check:all` | Run `check:fix` and `typecheck` together |
| `pnpm db:migrate` | Run Prisma development migrations |
| `pnpm db:generate` | Regenerate Prisma Client |
| `pnpm script:clean:modules` | Clean build outputs and `node_modules` (`--dry-run`, `--keep-modules`) |

## Contributing, Security, and Conduct

- **Contributing:** Read [CONTRIBUTING.md](CONTRIBUTING.md) for development workflow and PR guidelines.
- **Security:** Report vulnerabilities privately following [SECURITY.md](SECURITY.md).
- **Code of Conduct:** Community interactions follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## License

SketchBoard is open source under the [MIT License](LICENSE).
