This file is a merged representation of the entire codebase, combined into a single document by Repomix.
The content has been processed where line numbers have been added.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Line numbers have been added to the beginning of each line
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
prisma/
  migrations/
    20261122172559_init/
      migration.sql
    20261123142252_test/
      migration.sql
    20261127045142_workspace_v1_metadata/
      migration.sql
    migration_lock.toml
  schema.prisma
public/
  assets/
    auth.avif
  icons/
    icon-192.png
    icon-512.png
    icon-maskable-512.png
scripts/
  clean-modules.mts
  copy-excalidraw-fonts.mjs
  fix-and-clean.mts
  only-pnpm.mjs
src/
  app/
    (base)/
      layout.tsx
      page.tsx
    api/
      auth/
        [...all]/
          route.ts
    auth/
      page.tsx
    workspace/
      [slug]/
        loading.tsx
        page.tsx
      layout.tsx
      loading.tsx
      page.tsx
    favicon.ico
    layout.tsx
    not-found.tsx
  components/
    ui/
      button-group.tsx
      button.tsx
      icons.tsx
      separator.tsx
    feature-gate.tsx
    logo.tsx
    max-width-wrapper.tsx
    relative-time.tsx
    theme-provider-wrapper.tsx
  features/
    auth/
      actions/
        sign-in-with-social-provider.ts
      client/
        auth-client.ts
        use-client-session.ts
      components/
        auth-container.tsx
        social-auth-buttons.tsx
        social-submit-button.tsx
      server/
        auth.ts
        get-server-session.ts
    workspace/
      actions/
        board-action.ts
      components/
        board-actions-menu.tsx
        board-thumbnail.tsx
        board-views.tsx
        create-board-dialog.tsx
        quick-start-templates.tsx
        workspace-header.tsx
        workspace-shell.tsx
        workspace-sidebar.tsx
      lib/
        board-selectors.ts
        constants.ts
        queries.ts
        types.ts
  fonts/
    inter.woff2
    mono-light.woff2
    mono-regular.woff2
  hooks/
    use-dismiss-on-outside-interaction.ts
    use-toast.ts
  lib/
    feature-flags.ts
    fonts.ts
    prisma.ts
    slugify.ts
    utils.ts
  styles/
    excalidraw-theme.css
    globals.css
    whiteboard.css
  env.config.ts
.gitignore
biome.json
components.json
next.config.ts
package.json
pnpm-workspace.yaml
prisma.config.ts
README.md
repomix.config.json
tsconfig.json
```

# Files

## File: prisma/migrations/20261122172559_init/migration.sql
```sql
 1: -- CreateTable
 2: CREATE TABLE "user" (
 3:     "id" TEXT NOT NULL,
 4:     "name" TEXT NOT NULL,
 5:     "email" TEXT NOT NULL,
 6:     "emailVerified" BOOLEAN NOT NULL DEFAULT false,
 7:     "image" TEXT,
 8:     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 9:     "updatedAt" TIMESTAMP(3) NOT NULL,
10: 
11:     CONSTRAINT "user_pkey" PRIMARY KEY ("id")
12: );
13: 
14: -- CreateTable
15: CREATE TABLE "session" (
16:     "id" TEXT NOT NULL,
17:     "expiresAt" TIMESTAMP(3) NOT NULL,
18:     "token" TEXT NOT NULL,
19:     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
20:     "updatedAt" TIMESTAMP(3) NOT NULL,
21:     "ipAddress" TEXT,
22:     "userAgent" TEXT,
23:     "userId" TEXT NOT NULL,
24: 
25:     CONSTRAINT "session_pkey" PRIMARY KEY ("id")
26: );
27: 
28: -- CreateTable
29: CREATE TABLE "account" (
30:     "id" TEXT NOT NULL,
31:     "accountId" TEXT NOT NULL,
32:     "providerId" TEXT NOT NULL,
33:     "userId" TEXT NOT NULL,
34:     "accessToken" TEXT,
35:     "refreshToken" TEXT,
36:     "idToken" TEXT,
37:     "accessTokenExpiresAt" TIMESTAMP(3),
38:     "refreshTokenExpiresAt" TIMESTAMP(3),
39:     "scope" TEXT,
40:     "password" TEXT,
41:     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
42:     "updatedAt" TIMESTAMP(3) NOT NULL,
43: 
44:     CONSTRAINT "account_pkey" PRIMARY KEY ("id")
45: );
46: 
47: -- CreateTable
48: CREATE TABLE "verification" (
49:     "id" TEXT NOT NULL,
50:     "identifier" TEXT NOT NULL,
51:     "value" TEXT NOT NULL,
52:     "expiresAt" TIMESTAMP(3) NOT NULL,
53:     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
54:     "updatedAt" TIMESTAMP(3) NOT NULL,
55: 
56:     CONSTRAINT "verification_pkey" PRIMARY KEY ("id")
57: );
58: 
59: -- CreateIndex
60: CREATE UNIQUE INDEX "user_email_key" ON "user"("email");
61: 
62: -- CreateIndex
63: CREATE INDEX "session_userId_idx" ON "session"("userId");
64: 
65: -- CreateIndex
66: CREATE UNIQUE INDEX "session_token_key" ON "session"("token");
67: 
68: -- CreateIndex
69: CREATE INDEX "account_userId_idx" ON "account"("userId");
70: 
71: -- CreateIndex
72: CREATE INDEX "verification_identifier_idx" ON "verification"("identifier");
73: 
74: -- AddForeignKey
75: ALTER TABLE "session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
76: 
77: -- AddForeignKey
78: ALTER TABLE "account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
```

## File: prisma/migrations/20261123142252_test/migration.sql
```sql
  1: -- AlterTable
  2: ALTER TABLE "session" ADD COLUMN     "activeOrganizationId" TEXT;
  3: 
  4: -- CreateTable
  5: CREATE TABLE "organization" (
  6:     "id" TEXT NOT NULL,
  7:     "name" TEXT NOT NULL,
  8:     "slug" TEXT NOT NULL,
  9:     "logo" TEXT,
 10:     "createdAt" TIMESTAMP(3) NOT NULL,
 11:     "metadata" TEXT,
 12: 
 13:     CONSTRAINT "organization_pkey" PRIMARY KEY ("id")
 14: );
 15: 
 16: -- CreateTable
 17: CREATE TABLE "member" (
 18:     "id" TEXT NOT NULL,
 19:     "organizationId" TEXT NOT NULL,
 20:     "userId" TEXT NOT NULL,
 21:     "role" TEXT NOT NULL DEFAULT 'member',
 22:     "createdAt" TIMESTAMP(3) NOT NULL,
 23: 
 24:     CONSTRAINT "member_pkey" PRIMARY KEY ("id")
 25: );
 26: 
 27: -- CreateTable
 28: CREATE TABLE "invitation" (
 29:     "id" TEXT NOT NULL,
 30:     "organizationId" TEXT NOT NULL,
 31:     "email" TEXT NOT NULL,
 32:     "role" TEXT,
 33:     "status" TEXT NOT NULL DEFAULT 'pending',
 34:     "expiresAt" TIMESTAMP(3) NOT NULL,
 35:     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 36:     "inviterId" TEXT NOT NULL,
 37: 
 38:     CONSTRAINT "invitation_pkey" PRIMARY KEY ("id")
 39: );
 40: 
 41: -- CreateTable
 42: CREATE TABLE "workspace" (
 43:     "id" TEXT NOT NULL,
 44:     "slug" TEXT NOT NULL,
 45:     "name" TEXT NOT NULL,
 46:     "organizationId" TEXT NOT NULL,
 47:     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 48:     "updatedAt" TIMESTAMP(3) NOT NULL,
 49: 
 50:     CONSTRAINT "workspace_pkey" PRIMARY KEY ("id")
 51: );
 52: 
 53: -- CreateTable
 54: CREATE TABLE "scene" (
 55:     "workspaceId" TEXT NOT NULL,
 56:     "elements" JSONB NOT NULL,
 57:     "settings" JSONB NOT NULL,
 58:     "version" INTEGER NOT NULL,
 59:     "updatedAt" TIMESTAMP(3) NOT NULL,
 60: 
 61:     CONSTRAINT "scene_pkey" PRIMARY KEY ("workspaceId")
 62: );
 63: 
 64: -- CreateTable
 65: CREATE TABLE "workspace_file" (
 66:     "workspaceId" TEXT NOT NULL,
 67:     "fileId" TEXT NOT NULL,
 68:     "mimeType" TEXT NOT NULL,
 69:     "size" INTEGER NOT NULL,
 70:     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 71: 
 72:     CONSTRAINT "workspace_file_pkey" PRIMARY KEY ("workspaceId","fileId")
 73: );
 74: 
 75: -- CreateIndex
 76: CREATE UNIQUE INDEX "organization_slug_key" ON "organization"("slug");
 77: 
 78: -- CreateIndex
 79: CREATE INDEX "member_organizationId_idx" ON "member"("organizationId");
 80: 
 81: -- CreateIndex
 82: CREATE INDEX "member_userId_idx" ON "member"("userId");
 83: 
 84: -- CreateIndex
 85: CREATE INDEX "invitation_organizationId_idx" ON "invitation"("organizationId");
 86: 
 87: -- CreateIndex
 88: CREATE INDEX "invitation_email_idx" ON "invitation"("email");
 89: 
 90: -- CreateIndex
 91: CREATE UNIQUE INDEX "workspace_slug_key" ON "workspace"("slug");
 92: 
 93: -- CreateIndex
 94: CREATE INDEX "workspace_organizationId_idx" ON "workspace"("organizationId");
 95: 
 96: -- AddForeignKey
 97: ALTER TABLE "member" ADD CONSTRAINT "member_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
 98: 
 99: -- AddForeignKey
100: ALTER TABLE "member" ADD CONSTRAINT "member_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
101: 
102: -- AddForeignKey
103: ALTER TABLE "invitation" ADD CONSTRAINT "invitation_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
104: 
105: -- AddForeignKey
106: ALTER TABLE "invitation" ADD CONSTRAINT "invitation_inviterId_fkey" FOREIGN KEY ("inviterId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
107: 
108: -- AddForeignKey
109: ALTER TABLE "workspace" ADD CONSTRAINT "workspace_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
110: 
111: -- AddForeignKey
112: ALTER TABLE "scene" ADD CONSTRAINT "scene_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;
113: 
114: -- AddForeignKey
115: ALTER TABLE "workspace_file" ADD CONSTRAINT "workspace_file_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;
```

## File: prisma/migrations/20261127045142_workspace_v1_metadata/migration.sql
```sql
 1: /*
 2:   Warnings:
 3: 
 4:   - A unique constraint covering the columns `[organizationId,userId]` on the table `member` will be added. If there are existing duplicate values, this will fail.
 5: 
 6: */
 7: -- CreateEnum
 8: CREATE TYPE "CanvasTheme" AS ENUM ('DOT', 'GRID', 'PLAIN', 'CHALKBOARD');
 9: 
10: -- CreateEnum
11: CREATE TYPE "SketchPreset" AS ENUM ('BLANK', 'ARCHITECTURE', 'WIREFRAME', 'FLOWCHART', 'MINDMAP');
12: 
13: -- DropIndex
14: DROP INDEX "workspace_organizationId_idx";
15: 
16: -- AlterTable
17: ALTER TABLE "member" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;
18: 
19: -- AlterTable
20: ALTER TABLE "organization" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;
21: 
22: -- AlterTable
23: ALTER TABLE "scene" ALTER COLUMN "elements" SET DEFAULT '[]',
24: ALTER COLUMN "settings" SET DEFAULT '{}',
25: ALTER COLUMN "version" SET DEFAULT 1;
26: 
27: -- AlterTable
28: ALTER TABLE "workspace" ADD COLUMN     "canvasTheme" "CanvasTheme" NOT NULL DEFAULT 'DOT',
29: ADD COLUMN     "createdById" TEXT,
30: ADD COLUMN     "deletedAt" TIMESTAMP(3),
31: ADD COLUMN     "elementsCount" INTEGER NOT NULL DEFAULT 0,
32: ADD COLUMN     "sketchPreset" "SketchPreset" NOT NULL DEFAULT 'BLANK';
33: 
34: -- CreateIndex
35: CREATE UNIQUE INDEX "member_organizationId_userId_key" ON "member"("organizationId", "userId");
36: 
37: -- CreateIndex
38: CREATE INDEX "workspace_organizationId_deletedAt_updatedAt_idx" ON "workspace"("organizationId", "deletedAt", "updatedAt" DESC);
39: 
40: -- AddForeignKey
41: ALTER TABLE "workspace" ADD CONSTRAINT "workspace_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;
```

## File: prisma/migrations/migration_lock.toml
```toml
1: # Please do not edit this file manually
2: # It should be added in your version-control system (e.g., Git)
3: provider = "postgresql"
```

## File: scripts/copy-excalidraw-fonts.mjs
```javascript
 1: // Copies Excalidraw's fonts into public/fonts so the app serves them itself.
 2: // Runs from "postinstall", so it also runs on CI and on deploys.
 3: import { cpSync, existsSync, mkdirSync } from "node:fs"
 4: import { join } from "node:path"
 5: 
 6: const source = join(
 7:   process.cwd(),
 8:   "node_modules",
 9:   "@excalidraw",
10:   "excalidraw",
11:   "dist",
12:   "prod",
13:   "fonts"
14: )
15: const target = join(process.cwd(), "public", "fonts")
16: 
17: if (!existsSync(source)) {
18:   console.warn(
19:     "[sketchspace] Excalidraw fonts were not found, skipping the copy. Run `pnpm install` after adding @excalidraw/excalidraw."
20:   )
21:   process.exit(0)
22: }
23: 
24: mkdirSync(target, { recursive: true })
25: cpSync(source, target, { recursive: true })
26: console.log("[sketchspace] Copied Excalidraw fonts to public/fonts")
```

## File: scripts/only-pnpm.mjs
```javascript
 1: import process from "node:process"
 2: 
 3: const userAgent = process.env.npm_config_user_agent ?? ""
 4: 
 5: if (!userAgent.startsWith("pnpm/")) {
 6:   const detected = userAgent.split(" ")[0] || "another package manager"
 7: 
 8:   process.stderr.write(
 9:     `\n[use-botify] This repository requires pnpm (detected: ${detected}).\n` +
10:       "Run `pnpm install` instead.\n\n"
11:   )
12:   process.exit(1)
13: }
```

## File: src/app/(base)/page.tsx
```typescript
1: export default function HomePage() {
2:   return <div>HomePage</div>
3: }
```

## File: src/app/workspace/[slug]/loading.tsx
```typescript
 1: export default function WorkspaceBoardLoading() {
 2:   return (
 3:     <div className="flex h-dvh w-full flex-col bg-background">
 4:       <div className="h-12 border-b border-border bg-card" />
 5:       <div className="flex flex-1 items-center justify-center">
 6:         <span className="text-xs font-medium tracking-wider uppercase text-muted-foreground">
 7:           Loading sketchboard...
 8:         </span>
 9:       </div>
10:     </div>
11:   );
12: }
```

## File: src/app/workspace/loading.tsx
```typescript
 1: const BOARD_SKELETON_CARD_IDS = [
 2:   "board-skeleton-1",
 3:   "board-skeleton-2",
 4:   "board-skeleton-3",
 5:   "board-skeleton-4",
 6:   "board-skeleton-5",
 7:   "board-skeleton-6",
 8: ] as const;
 9: 
10: export default function WorkspaceDashboardLoading() {
11:   return (
12:     <div className="flex h-dvh w-full overflow-hidden bg-background">
13:       <div className="hidden w-64 shrink-0 border-r border-border bg-sidebar lg:block" />
14:       <div className="flex flex-1 flex-col">
15:         <div className="h-14 border-b border-border bg-card" />
16:         <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:p-8 xl:grid-cols-3">
17:           {BOARD_SKELETON_CARD_IDS.map((skeletonId) => (
18:             <div
19:               key={skeletonId}
20:               className="h-56 animate-pulse border border-border bg-card"
21:             />
22:           ))}
23:         </div>
24:       </div>
25:     </div>
26:   );
27: }
```

## File: src/components/ui/separator.tsx
```typescript
 1: "use client"
 2: 
 3: import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
 4: import { cn } from "cn"
 5: 
 6: function Separator({
 7:   className,
 8:   orientation = "horizontal",
 9:   ...props
10: }: SeparatorPrimitive.Props) {
11:   return (
12:     <SeparatorPrimitive
13:       data-slot="separator"
14:       orientation={orientation}
15:       className={cn(
16:         "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
17:         className
18:       )}
19:       {...props}
20:     />
21:   )
22: }
23: 
24: export { Separator }
```

## File: src/styles/excalidraw-theme.css
```css
 1: .excalidraw,
 2: .excalidraw-wysiwyg {
 3:   letter-spacing: normal;
 4: }
 5: 
 6: .excalidraw .layer-ui__wrapper__footer-left {
 7:   position: fixed;
 8:   top: 1rem;
 9:   left: 4.5rem;
10: }
11: 
12: .excalidraw .help-icon {
13:   display: none;
14: }
15: 
16: .excalidraw .default-sidebar-trigger {
17:   display: none;
18: }
```

## File: components.json
```json
 1: {
 2:   "$schema": "https://ui.shadcn.com/schema.json",
 3:   "style": "base-nova",
 4:   "rsc": true,
 5:   "tsx": true,
 6:   "tailwind": {
 7:     "config": "",
 8:     "css": "src/styles/globals.css",
 9:     "baseColor": "neutral",
10:     "cssVariables": true,
11:     "prefix": ""
12:   },
13:   "iconLibrary": "hugeicons",
14:   "rtl": false,
15:   "aliases": {
16:     "components": "@/components",
17:     "utils": "@/lib/utils",
18:     "ui": "@/components/ui",
19:     "lib": "@/lib",
20:     "hooks": "@/hooks"
21:   },
22:   "menuColor": "default",
23:   "menuAccent": "subtle",
24:   "registries": {}
25: }
```

## File: scripts/clean-modules.mts
```typescript
  1: import { readdir, rm } from "node:fs/promises"
  2: import path from "node:path"
  3: import process from "node:process"
  4: 
  5: import { createLogger } from "axis-logger"
  6: import {
  7:   formatDuration,
  8:   getErrorMessage,
  9:   hasErrorCode,
 10: } from "axis-logger/utils"
 11: 
 12: const ROOT_DIR = path.resolve(import.meta.dirname, "..")
 13: const MODULE_DIR = "node_modules"
 14: const SKIP_DIRS = new Set([".git", "context"])
 15: const ARTIFACT_DIRS = new Set([".turbo", "dist", ".next", "out", "coverage"])
 16: 
 17: const log = createLogger({ name: "clean" })
 18: 
 19: function toRelativePosix(targetPath: string): string {
 20:   return path.relative(ROOT_DIR, targetPath).replaceAll("\\", "/")
 21: }
 22: 
 23: async function collectTargets(
 24:   dir: string,
 25:   includeModules: boolean,
 26:   targets: string[]
 27: ): Promise<void> {
 28:   const entries = await readdir(dir, { withFileTypes: true })
 29: 
 30:   for (const entry of entries) {
 31:     const fullPath = path.join(dir, entry.name)
 32: 
 33:     if (entry.isDirectory()) {
 34:       if (SKIP_DIRS.has(entry.name)) {
 35:         continue
 36:       }
 37: 
 38:       if (
 39:         ARTIFACT_DIRS.has(entry.name) ||
 40:         (includeModules && entry.name === MODULE_DIR)
 41:       ) {
 42:         targets.push(fullPath)
 43:         continue
 44:       }
 45: 
 46:       if (entry.name === MODULE_DIR) {
 47:         continue
 48:       }
 49: 
 50:       await collectTargets(fullPath, includeModules, targets)
 51:       continue
 52:     }
 53: 
 54:     if (entry.isFile() && entry.name.endsWith(".tsbuildinfo")) {
 55:       targets.push(fullPath)
 56:     }
 57:   }
 58: }
 59: 
 60: async function main(): Promise<void> {
 61:   const start = performance.now()
 62:   const dryRun = process.argv.includes("--dry-run")
 63:   const keepModules = process.argv.includes("--keep-modules")
 64:   const includeModules = !keepModules
 65: 
 66:   const targets: string[] = []
 67:   await collectTargets(ROOT_DIR, includeModules, targets)
 68: 
 69:   if (targets.length === 0) {
 70:     log.info("Workspace is already clean")
 71:     return
 72:   }
 73: 
 74:   // Delete deeper workspace folders first and root node_modules last.
 75:   const rootNodeModules = path.join(ROOT_DIR, MODULE_DIR)
 76:   targets.sort((a, b) => {
 77:     if (a === rootNodeModules) {
 78:       return 1
 79:     }
 80:     if (b === rootNodeModules) {
 81:       return -1
 82:     }
 83:     return b.length - a.length
 84:   })
 85: 
 86:   if (dryRun) {
 87:     log.info({ count: targets.length }, "Dry run — paths matched for removal:")
 88:     for (const target of targets) {
 89:       log.info(`  - ${toRelativePosix(target)}`)
 90:     }
 91:     return
 92:   }
 93: 
 94:   log.info({ count: targets.length }, "Cleaning workspace artifacts...")
 95: 
 96:   let removed = 0
 97:   let failed = 0
 98: 
 99:   for (const target of targets) {
100:     const relative = toRelativePosix(target)
101: 
102:     try {
103:       await rm(target, {
104:         recursive: true,
105:         force: true,
106:         maxRetries: 5,
107:         retryDelay: 200,
108:       })
109:       removed += 1
110:       log.info(`Removed ${relative}`)
111:     } catch (error: unknown) {
112:       failed += 1
113:       const locked =
114:         hasErrorCode(error, "EBUSY") || hasErrorCode(error, "EPERM")
115:       const hint = locked
116:         ? " (file locked — close active terminals/IDEs and retry)"
117:         : ""
118:       log.warn(
119:         { target: relative },
120:         `Skipped ${relative}: ${getErrorMessage(error)}${hint}`
121:       )
122:     }
123:   }
124: 
125:   log.info(
126:     {
127:       removed,
128:       failed,
129:       duration: formatDuration(performance.now() - start),
130:     },
131:     failed === 0
132:       ? "Workspace clean complete"
133:       : "Workspace clean finished with warnings"
134:   )
135: 
136:   if (failed > 0) {
137:     process.exitCode = 1
138:   }
139: }
140: 
141: main().catch((error: unknown) => {
142:   log.error({ err: error }, `Clean failed: ${getErrorMessage(error)}`)
143:   process.exitCode = 1
144: })
```

## File: scripts/fix-and-clean.mts
```typescript
 1: import path from "node:path"
 2: import process from "node:process"
 3: 
 4: import { createLogger } from "axis-logger"
 5: import { formatDuration, getErrorMessage } from "axis-logger/utils"
 6: import spawn from "cross-spawn"
 7: 
 8: interface MaintenanceTask {
 9:   label: string
10:   command: string
11:   args: string[]
12: }
13: 
14: const ROOT_DIR = path.resolve(import.meta.dirname, "..")
15: const log = createLogger({ name: "check-all" })
16: 
17: function runCommand(command: string, args: string[]): Promise<void> {
18:   return new Promise((resolve, reject) => {
19:     const child = spawn(command, args, {
20:       cwd: ROOT_DIR,
21:       stdio: "inherit",
22:     })
23: 
24:     child.on("error", (error) => {
25:       reject(error)
26:     })
27: 
28:     child.on("close", (code, signal) => {
29:       if (code === 0) {
30:         resolve()
31:         return
32:       }
33: 
34:       const reason = signal
35:         ? `terminated by signal ${signal}`
36:         : `exited with code ${code ?? "unknown"}`
37:       reject(new Error(`Command "${command} ${args.join(" ")}" ${reason}`))
38:     })
39:   })
40: }
41: 
42: async function main(): Promise<void> {
43:   const totalStart = performance.now()
44:   const includeDocs = process.argv.includes("--docs")
45: 
46:   const tasks: MaintenanceTask[] = [
47:     {
48:       label: "Biome format & lint",
49:       command: "pnpm",
50:       args: ["check:fix"],
51:     },
52:     {
53:       label: "TypeScript typecheck",
54:       command: "pnpm",
55:       args: ["typecheck"],
56:     },
57:   ]
58: 
59:   if (includeDocs) {
60:     tasks.push({
61:       label: "Repomix context sync",
62:       command: "pnpm",
63:       args: ["g:docs"],
64:     })
65:   }
66: 
67:   log.info({ steps: tasks.length }, "Running repository checks...")
68: 
69:   for (const task of tasks) {
70:     const stepStart = performance.now()
71:     log.info(`Starting: ${task.label}`)
72: 
73:     await runCommand(task.command, task.args)
74: 
75:     log.info(
76:       { duration: formatDuration(performance.now() - stepStart) },
77:       `Passed: ${task.label}`
78:     )
79:   }
80: 
81:   log.info(
82:     { duration: formatDuration(performance.now() - totalStart) },
83:     "All repository checks passed"
84:   )
85: }
86: 
87: main().catch((error: unknown) => {
88:   log.error({ err: error }, `Check failed: ${getErrorMessage(error)}`)
89:   process.exitCode = 1
90: })
```

## File: src/app/(base)/layout.tsx
```typescript
 1: import { ThemeProviderWrapper } from "@/components/theme-provider-wrapper"
 2: 
 3: export default function BaseLayout({
 4:   children,
 5: }: Readonly<{
 6:   children: React.ReactNode
 7: }>) {
 8:   return (
 9:     <ThemeProviderWrapper
10:       attribute="class"
11:       defaultTheme="dark"
12:       enableSystem
13:       disableTransitionOnChange
14:     >
15:       {children}
16:     </ThemeProviderWrapper>
17:   )
18: }
```

## File: src/app/workspace/[slug]/page.tsx
```typescript
 1: import Link from "next/link";
 2: 
 3: import {
 4:   KEYBOARD_FOCUS_OUTLINE,
 5:   WORKSPACE_ROOT_PATH,
 6: } from "@/features/workspace/lib/constants";
 7: import { getAuthorizedWorkspaceBoardBySlug } from "@/features/workspace/lib/queries";
 8: import { cn } from "@/lib/utils";
 9: 
10: interface WorkspaceBoardPageProps {
11:   params: Promise<{ slug: string }>;
12: }
13: 
14: export default async function WorkspaceBoardPage({
15:   params,
16: }: WorkspaceBoardPageProps) {
17:   const { slug } = await params;
18:   const board = await getAuthorizedWorkspaceBoardBySlug(slug);
19: 
20:   if (board.deletedAt !== null) {
21:     return (
22:       <main className="flex min-h-dvh items-center justify-center bg-background p-6">
23:         <div className="w-full max-w-md border border-border bg-card p-6 text-center">
24:           <h1 className="text-base font-semibold tracking-tight">
25:             This board is in Trash
26:           </h1>
27:           <p className="mt-2 text-xs text-muted-foreground">
28:             Restore &ldquo;{board.name}&rdquo; from your workspace trash before
29:             editing its canvas.
30:           </p>
31:           <Link
32:             href={WORKSPACE_ROOT_PATH}
33:             className={cn(
34:               "mt-5 inline-flex items-center justify-center bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:opacity-90",
35:               KEYBOARD_FOCUS_OUTLINE,
36:             )}
37:           >
38:             Back to Workspace
39:           </Link>
40:         </div>
41:       </main>
42:     );
43:   }
44: 
45:   return (
46:     <main className="flex h-dvh w-full flex-col overflow-hidden bg-background text-foreground">
47:       <header className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-card px-4">
48:         <div className="flex min-w-0 items-center gap-2 text-xs">
49:           <Link
50:             href={WORKSPACE_ROOT_PATH}
51:             className={cn(
52:               "text-muted-foreground transition-colors hover:text-foreground",
53:               KEYBOARD_FOCUS_OUTLINE,
54:             )}
55:           >
56:             {board.organizationName}
57:           </Link>
58:           <span className="opacity-40">/</span>
59:           <h1 className="truncate font-semibold text-foreground">
60:             {board.name}
61:           </h1>
62:         </div>
63:         <span className="border border-border bg-paper px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
64:           {board.canvasTheme}
65:         </span>
66:       </header>
67: 
68:       <section
69:         aria-label="Sketchboard canvas stage"
70:         className="flex flex-1 items-center justify-center bg-paper"
71:       >
72:         <p className="text-xs text-muted-foreground">
73:           Authorized board &ldquo;{board.name}&rdquo; (v{board.scene.version})
74:           ready for Excalidraw canvas mount.
75:         </p>
76:       </section>
77:     </main>
78:   );
79: }
```

## File: src/app/not-found.tsx
```typescript
 1: import Link from "next/link";
 2: 
 3: import { Button } from "@/components/ui/button";
 4: 
 5: export default function NotFound() {
 6:   return (
 7:     <section className="flex min-h-screen items-center justify-center p-5">
 8:       <div className="w-full max-w-md text-center">
 9:         <h1 className="text-9xl font-extrabold tracking-tight text-primary">
10:           404
11:         </h1>
12:         <p className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
13:           Page not found
14:         </p>
15:         <p className="mt-4 text-base text-muted-foreground">
16:           The page or workspace you requested does not exist or you do not have
17:           access to it.
18:         </p>
19:         <div className="mt-10 flex items-center justify-center gap-x-4">
20:           <Button nativeButton={false} render={<Link href="/workspace" />}>
21:             Go to workspace
22:           </Button>
23:           <Button
24:             variant="ghost"
25:             nativeButton={false}
26:             render={<Link href="/" />}
27:           >
28:             Back to home
29:           </Button>
30:         </div>
31:       </div>
32:     </section>
33:   );
34: }
```

## File: src/components/ui/button-group.tsx
```typescript
 1: import { mergeProps } from "@base-ui/react/merge-props"
 2: import { useRender } from "@base-ui/react/use-render"
 3: import { cva, type VariantProps } from "class-variance-authority"
 4: import { cn } from "cn"
 5: 
 6: import { Separator } from "@/components/ui/separator"
 7: 
 8: const buttonGroupVariants = cva(
 9:   "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
10:   {
11:     variants: {
12:       orientation: {
13:         horizontal:
14:           "*:data-slot:rounded-r-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg! [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
15:         vertical:
16:           "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
17:       },
18:     },
19:     defaultVariants: {
20:       orientation: "horizontal",
21:     },
22:   }
23: )
24: 
25: function ButtonGroup({
26:   className,
27:   orientation,
28:   ...props
29: }: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
30:   return (
31:     <div
32:       data-slot="button-group"
33:       data-orientation={orientation}
34:       className={cn(buttonGroupVariants({ orientation }), className)}
35:       {...props}
36:     />
37:   )
38: }
39: 
40: function ButtonGroupText({
41:   className,
42:   render,
43:   ...props
44: }: useRender.ComponentProps<"div">) {
45:   return useRender({
46:     defaultTagName: "div",
47:     props: mergeProps<"div">(
48:       {
49:         className: cn(
50:           "flex items-center gap-2 rounded-lg border bg-muted px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
51:           className
52:         ),
53:       },
54:       props
55:     ),
56:     render,
57:     state: {
58:       slot: "button-group-text",
59:     },
60:   })
61: }
62: 
63: function ButtonGroupSeparator({
64:   className,
65:   orientation = "vertical",
66:   ...props
67: }: React.ComponentProps<typeof Separator>) {
68:   return (
69:     <Separator
70:       data-slot="button-group-separator"
71:       orientation={orientation}
72:       className={cn(
73:         "relative self-stretch bg-input data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
74:         className
75:       )}
76:       {...props}
77:     />
78:   )
79: }
80: 
81: export {
82:   ButtonGroup,
83:   ButtonGroupSeparator,
84:   ButtonGroupText,
85:   buttonGroupVariants,
86: }
```

## File: src/components/ui/icons.tsx
```typescript
 1: import { HugeiconsIcon } from "@hugeicons/react"
 2: import type * as React from "react"
 3: 
 4: export type IconType = React.ComponentProps<typeof HugeiconsIcon>["icon"]
 5: 
 6: type IconProps = Omit<React.ComponentProps<typeof HugeiconsIcon>, "icon"> & {
 7:   icon: IconType
 8: }
 9: 
10: export function Icon({ size = 18, strokeWidth = 1.5, ...props }: IconProps) {
11:   return (
12:     <HugeiconsIcon
13:       size={size}
14:       strokeWidth={strokeWidth}
15:       color="currentColor"
16:       aria-hidden="true"
17:       {...props}
18:     />
19:   )
20: }
```

## File: src/components/logo.tsx
```typescript
  1: import { cva, type VariantProps } from "class-variance-authority"
  2: import Link from "next/link"
  3: 
  4: import { cn } from "@/lib/utils"
  5: 
  6: const logoVariants = cva(
  7:   "flex items-center w-fit gap-2.5 select-none font-machine outline-none",
  8:   {
  9:     variants: {
 10:       size: {
 11:         sm: "[&_svg]:size-4 text-sm",
 12:         md: "[&_svg]:size-5 text-base",
 13:         lg: "[&_svg]:size-7 text-lg",
 14:       },
 15:     },
 16:     defaultVariants: {
 17:       size: "md",
 18:     },
 19:   }
 20: )
 21: 
 22: const iconWrapperVariants = cva("flex shrink-0 items-center justify-center", {
 23:   variants: {
 24:     variant: {
 25:       default: "text-foreground",
 26:       boxed:
 27:         "rounded-md border border-primary/20 bg-primary/10 p-1.5 text-primary",
 28:     },
 29:   },
 30:   defaultVariants: {
 31:     variant: "default",
 32:   },
 33: })
 34: 
 35: type LogoProps = React.ComponentProps<"div"> &
 36:   VariantProps<typeof logoVariants> &
 37:   VariantProps<typeof iconWrapperVariants> & {
 38:     hideIcon?: boolean
 39:     hideLabel?: boolean
 40:     redirect?: boolean
 41:     href?: string
 42:   }
 43: 
 44: export function Logo({
 45:   className,
 46:   size,
 47:   variant,
 48:   hideIcon = false,
 49:   hideLabel = false,
 50:   redirect = true,
 51:   href = "/",
 52:   ...props
 53: }: LogoProps) {
 54:   const inner = (
 55:     <div
 56:       className={cn(
 57:         logoVariants({ size }),
 58:         redirect && "cursor-pointer",
 59:         className
 60:       )}
 61:       {...props}
 62:     >
 63:       {!hideIcon && (
 64:         <span className={cn(iconWrapperVariants({ variant }))}>
 65:           <svg
 66:             width="24"
 67:             height="24"
 68:             viewBox="0 0 24 24"
 69:             xmlns="http://www.w3.org/2000/svg"
 70:             fill="currentColor"
 71:             aria-hidden="true"
 72:           >
 73:             <title>Sketchboard</title>
 74:             <path d="M4.10785e-06 14.2908C4.10785e-06 19.3706 4.10785e-06 19.2674 4.10785e-06 19.2674L4.76299 23.9817L9.64112 23.9941L9.63893 19.2428L4.83829 19.2528L4.87266 14.2961L4.10785e-06 14.2908Z" />
 75:             <path d="M0.10474 9.70496C0.10474 4.62521 0.10474 4.7284 0.10474 4.7284L4.86772 0.0140815L9.74586 0.00170898L9.74366 4.75303L4.94303 4.74297L4.97739 9.69966L0.104736 9.70496H0.10474Z" />
 76:             <path d="M24 9.70325C24 4.62351 24 4.72669 24 4.72669L19.237 0.0123726L14.3589 0L14.3611 4.75132L19.1617 4.74126L19.1274 9.69795L24 9.70325Z" />
 77:             <path d="M23.8965 14.2968C23.8965 19.3765 23.8965 19.2733 23.8965 19.2733L19.1335 23.9876L14.2554 24L14.2576 19.2487L19.0582 19.2587L19.0238 14.3021L23.8965 14.2968Z" />
 78:             <path d="M6.72168 11.8789L12.0534 6.57391L17.3889 11.8825L12.0273 17.2412L6.72168 11.8789Z" />
 79:           </svg>
 80:         </span>
 81:       )}
 82: 
 83:       {!hideLabel && (
 84:         <p className="flex flex-col leading-none">
 85:           <span className="font-semibold tracking-tight">Sketch</span>
 86:           <span className="text-[11px] text-muted-foreground">Board</span>
 87:         </p>
 88:       )}
 89:     </div>
 90:   )
 91: 
 92:   if (redirect) {
 93:     return (
 94:       <Link href={href} className="w-fit outline-none">
 95:         {inner}
 96:       </Link>
 97:     )
 98:   }
 99: 
100:   return inner
101: }
```

## File: src/features/auth/client/auth-client.ts
```typescript
1: import { organizationClient } from "better-auth/client/plugins"
2: import { createAuthClient } from "better-auth/react"
3: 
4: export const authClient = createAuthClient({
5:   plugins: [organizationClient()],
6: })
7: 
8: export const { signIn, signOut, useSession } = authClient
```

## File: src/features/auth/client/use-client-session.ts
```typescript
 1: "use client"
 2: 
 3: import * as React from "react"
 4: 
 5: import { type authClient, useSession } from "@/features/auth/client/auth-client"
 6: 
 7: export type ClientSession = typeof authClient.$Infer.Session
 8: 
 9: export function useClientSession() {
10:   const { data, isPending, error, refetch } = useSession()
11: 
12:   return React.useMemo(
13:     () => ({
14:       session: data?.session ?? null,
15:       user: data?.user ?? null,
16:       isAuthenticated: Boolean(data?.session),
17:       isPending,
18:       error,
19:       refetch,
20:     }),
21:     [data, isPending, error, refetch]
22:   )
23: }
```

## File: src/features/auth/components/auth-container.tsx
```typescript
 1: import Image from "next/image"
 2: 
 3: import { Logo } from "@/components/logo"
 4: 
 5: export function AuthContainer({ children }: { children: React.ReactNode }) {
 6:   return (
 7:     <main className="relative min-h-dvh w-full overflow-hidden">
 8:       <Image
 9:         src="/assets/auth.avif"
10:         alt="Auth background"
11:         fill
12:         sizes="100vw"
13:         loading="eager"
14:         aria-hidden="true"
15:         className="pointer-events-none hidden select-none object-cover object-left lg:block"
16:       />
17: 
18:       <div
19:         aria-hidden="true"
20:         className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] bg-white/55 backdrop-blur-md mask-[linear-gradient(to_right,transparent_0%,black_30%)] lg:block"
21:       />
22: 
23:       <div className="relative z-10 grid min-h-dvh w-full grid-cols-1 lg:grid-cols-3">
24:         <section className="flex min-h-dvh flex-col justify-between px-8 py-9 sm:px-10 lg:col-start-3">
25:           <div className="self-end">
26:             <Logo variant="boxed" />
27:           </div>
28: 
29:           <div className="mx-auto my-auto w-full max-w-sm py-8">
30:             {children}
31:             <span />
32:           </div>
33: 
34:           <footer className="flex items-center justify-between pt-5 text-sm text-muted-foreground">
35:             <Logo hideIcon size="md" />
36:             <p className="font-mono tracking-tight">@SketchBoard</p>
37:           </footer>
38:         </section>
39:       </div>
40:     </main>
41:   )
42: }
```

## File: src/features/auth/server/get-server-session.ts
```typescript
 1: import "server-only"
 2: 
 3: import { headers } from "next/headers"
 4: import { cache } from "react"
 5: 
 6: import { auth } from "@/features/auth/server/auth"
 7: 
 8: export const getServerSession = cache(async () =>
 9:   auth.api.getSession({ headers: await headers() })
10: )
11: 
12: export type ServerSession = Awaited<ReturnType<typeof getServerSession>>
```

## File: src/features/workspace/components/board-thumbnail.tsx
```typescript
  1: import { type CSSProperties, memo, type ReactNode } from "react"
  2: 
  3: import type { CanvasTheme, SketchPreset } from "@/generated/client"
  4: import { cn } from "@/lib/utils"
  5: 
  6: interface Palette {
  7:   stroke: string
  8:   muted: string
  9:   accent: string
 10:   card: string
 11: }
 12: 
 13: const DEFAULT_PALETTE: Palette = {
 14:   stroke: "var(--foreground)",
 15:   muted: "var(--muted-foreground)",
 16:   accent: "var(--primary)",
 17:   card: "var(--card)",
 18: }
 19: 
 20: const CHALKBOARD_PALETTE: Palette = {
 21:   stroke: "#E6EFEA",
 22:   muted: "rgba(230,239,234,0.38)",
 23:   accent: "#F2C57C",
 24:   card: "rgba(255,255,255,0.06)",
 25: }
 26: 
 27: interface BoxProps {
 28:   x: number
 29:   y: number
 30:   width: number
 31:   height: number
 32:   rx: number
 33:   stroke: string
 34:   fill?: string
 35:   fillOpacity?: number
 36:   strokeWidth?: number
 37: }
 38: 
 39: function Box({ strokeWidth = 1.5, ...props }: BoxProps) {
 40:   return <rect strokeWidth={strokeWidth} {...props} />
 41: }
 42: 
 43: // One drawing per preset. Hoisted so nothing is re-created per render.
 44: const PRESET_DRAWINGS: Record<SketchPreset, (p: Palette) => ReactNode> = {
 45:   ARCHITECTURE: (p) => (
 46:     <>
 47:       <Box
 48:         x={24}
 49:         y={54}
 50:         width={52}
 51:         height={36}
 52:         rx={4}
 53:         fill={p.card}
 54:         stroke={p.stroke}
 55:       />
 56:       <Box
 57:         x={102}
 58:         y={24}
 59:         width={54}
 60:         height={34}
 61:         rx={4}
 62:         fill={p.card}
 63:         stroke={p.accent}
 64:       />
 65:       <Box
 66:         x={102}
 67:         y={88}
 68:         width={54}
 69:         height={34}
 70:         rx={4}
 71:         fill={p.card}
 72:         stroke={p.stroke}
 73:       />
 74:       <Box
 75:         x={178}
 76:         y={54}
 77:         width={40}
 78:         height={36}
 79:         rx={4}
 80:         fill={p.card}
 81:         stroke={p.stroke}
 82:       />
 83:       <path
 84:         d="M76 66 L102 42 M76 78 L102 104 M156 42 L178 66 M156 104 L178 78"
 85:         stroke={p.stroke}
 86:         strokeWidth={1.4}
 87:       />
 88:     </>
 89:   ),
 90:   WIREFRAME: (p) => (
 91:     <>
 92:       <Box
 93:         x={26}
 94:         y={22}
 95:         width={112}
 96:         height={104}
 97:         rx={4}
 98:         fill={p.card}
 99:         stroke={p.stroke}
100:       />
101:       <line
102:         x1={26}
103:         y1={38}
104:         x2={138}
105:         y2={38}
106:         stroke={p.muted}
107:         strokeWidth={1.2}
108:       />
109:       <Box
110:         x={36}
111:         y={48}
112:         width={40}
113:         height={28}
114:         rx={2}
115:         stroke={p.muted}
116:         strokeWidth={1.2}
117:       />
118:       <Box
119:         x={84}
120:         y={48}
121:         width={44}
122:         height={12}
123:         rx={2}
124:         fill={p.accent}
125:         fillOpacity={0.16}
126:         stroke={p.accent}
127:         strokeWidth={1.2}
128:       />
129:       <Box
130:         x={158}
131:         y={38}
132:         width={56}
133:         height={88}
134:         rx={4}
135:         fill={p.card}
136:         stroke={p.stroke}
137:       />
138:       <rect x={168} y={96} width={36} height={14} rx={2} fill={p.accent} />
139:       <path d="M138 72 L158 72" stroke={p.accent} strokeWidth={1.4} />
140:     </>
141:   ),
142:   FLOWCHART: (p) => (
143:     <>
144:       <Box
145:         x={90}
146:         y={18}
147:         width={60}
148:         height={24}
149:         rx={12}
150:         fill={p.card}
151:         stroke={p.stroke}
152:       />
153:       <polygon
154:         points="120,56 154,76 120,96 86,76"
155:         fill={p.card}
156:         stroke={p.accent}
157:         strokeWidth={1.5}
158:       />
159:       <Box
160:         x={26}
161:         y={108}
162:         width={56}
163:         height={24}
164:         rx={3}
165:         fill={p.card}
166:         stroke={p.stroke}
167:       />
168:       <Box
169:         x={158}
170:         y={108}
171:         width={56}
172:         height={24}
173:         rx={3}
174:         fill={p.card}
175:         stroke={p.stroke}
176:       />
177:       <path
178:         d="M120 42 L120 56 M86 76 L54 76 L54 108 M154 76 L186 76 L186 108"
179:         stroke={p.stroke}
180:         strokeWidth={1.4}
181:       />
182:     </>
183:   ),
184:   MINDMAP: (p) => (
185:     <>
186:       <Box
187:         x={88}
188:         y={60}
189:         width={64}
190:         height={30}
191:         rx={6}
192:         fill={p.accent}
193:         fillOpacity={0.14}
194:         stroke={p.accent}
195:         strokeWidth={1.6}
196:       />
197:       <Box
198:         x={22}
199:         y={24}
200:         width={46}
201:         height={22}
202:         rx={4}
203:         fill={p.card}
204:         stroke={p.stroke}
205:         strokeWidth={1.4}
206:       />
207:       <Box
208:         x={22}
209:         y={104}
210:         width={46}
211:         height={22}
212:         rx={4}
213:         fill={p.card}
214:         stroke={p.stroke}
215:         strokeWidth={1.4}
216:       />
217:       <Box
218:         x={172}
219:         y={24}
220:         width={46}
221:         height={22}
222:         rx={4}
223:         fill={p.card}
224:         stroke={p.stroke}
225:         strokeWidth={1.4}
226:       />
227:       <Box
228:         x={172}
229:         y={104}
230:         width={46}
231:         height={22}
232:         rx={4}
233:         fill={p.card}
234:         stroke={p.stroke}
235:         strokeWidth={1.4}
236:       />
237:       <path
238:         d="M88 68 C74 68, 76 35, 68 35 M88 82 C74 82, 76 115, 68 115 M152 68 C166 68, 164 35, 172 35 M152 82 C166 82, 164 115, 172 115"
239:         stroke={p.stroke}
240:         strokeWidth={1.4}
241:       />
242:     </>
243:   ),
244:   BLANK: (p) => (
245:     <g opacity={0.5}>
246:       <line
247:         x1={112}
248:         y1={75}
249:         x2={128}
250:         y2={75}
251:         stroke={p.muted}
252:         strokeWidth={1.5}
253:       />
254:       <line
255:         x1={120}
256:         y1={67}
257:         x2={120}
258:         y2={83}
259:         stroke={p.muted}
260:         strokeWidth={1.5}
261:       />
262:     </g>
263:   ),
264: }
265: 
266: function getCanvasBackgroundStyle(
267:   theme: CanvasTheme,
268:   compact: boolean
269: ): CSSProperties {
270:   switch (theme) {
271:     case "DOT":
272:       return {
273:         backgroundColor: "var(--paper)",
274:         backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
275:         backgroundSize: compact ? "8px 8px" : "12px 12px",
276:       }
277:     case "GRID":
278:       return {
279:         backgroundColor: "var(--card)",
280:         backgroundImage:
281:           "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
282:         backgroundSize: compact ? "10px 10px" : "16px 16px",
283:       }
284:     case "CHALKBOARD":
285:       return {
286:         backgroundColor: "var(--chalkboard)",
287:         backgroundImage:
288:           "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
289:         backgroundSize: compact ? "10px 10px" : "14px 14px",
290:       }
291:     case "PLAIN":
292:       return { backgroundColor: "var(--card)" }
293:   }
294: }
295: 
296: interface BoardThumbnailProps {
297:   theme: CanvasTheme
298:   preset: SketchPreset
299:   compact?: boolean
300: }
301: 
302: export const BoardThumbnail = memo(function BoardThumbnail({
303:   theme,
304:   preset,
305:   compact = false,
306: }: BoardThumbnailProps) {
307:   const palette = theme === "CHALKBOARD" ? CHALKBOARD_PALETTE : DEFAULT_PALETTE
308: 
309:   return (
310:     <div
311:       style={getCanvasBackgroundStyle(theme, compact)}
312:       className={cn(
313:         "relative select-none overflow-hidden",
314:         compact
315:           ? "h-10 w-14 shrink-0 border border-border"
316:           : "aspect-16/10 w-full"
317:       )}
318:     >
319:       <svg
320:         aria-hidden="true"
321:         viewBox="0 0 240 150"
322:         className="size-full"
323:         fill="none"
324:         xmlns="http://www.w3.org/2000/svg"
325:       >
326:         <title>{`${preset.toLowerCase()} canvas preview`}</title>
327:         {PRESET_DRAWINGS[preset](palette)}
328:       </svg>
329:     </div>
330:   )
331: })
```

## File: src/features/workspace/components/workspace-header.tsx
```typescript
  1: "use client";
  2: 
  3: import {
  4:   Cancel01Icon,
  5:   GridViewIcon,
  6:   LeftToRightListBulletIcon,
  7:   Menu01Icon,
  8:   Search01Icon,
  9: } from "@hugeicons/core-free-icons";
 10: 
 11: import { Icon, type IconType } from "@/components/ui/icons";
 12: import {
 13:   KEYBOARD_FOCUS_OUTLINE,
 14:   SORT_OPTIONS,
 15: } from "@/features/workspace/lib/constants";
 16: import type { SortOption, ViewMode } from "@/features/workspace/lib/types";
 17: import { cn } from "@/lib/utils";
 18: 
 19: const VIEW_MODES: readonly { mode: ViewMode; label: string; icon: IconType }[] =
 20:   [
 21:     { mode: "grid", label: "Grid view", icon: GridViewIcon },
 22:     { mode: "list", label: "List view", icon: LeftToRightListBulletIcon },
 23:   ];
 24: 
 25: interface WorkspaceHeaderProps {
 26:   organizationName: string;
 27:   sectionLabel: string;
 28:   searchQuery: string;
 29:   sortBy: SortOption;
 30:   viewMode: ViewMode;
 31:   onSearchQueryChange: (query: string) => void;
 32:   onSortByChange: (sortBy: SortOption) => void;
 33:   onViewModeChange: (mode: ViewMode) => void;
 34:   onOpenMobileNav: () => void;
 35: }
 36: 
 37: export function WorkspaceHeader({
 38:   organizationName,
 39:   sectionLabel,
 40:   searchQuery,
 41:   sortBy,
 42:   viewMode,
 43:   onSearchQueryChange,
 44:   onSortByChange,
 45:   onViewModeChange,
 46:   onOpenMobileNav,
 47: }: WorkspaceHeaderProps) {
 48:   return (
 49:     <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-4 lg:px-6">
 50:       <div className="flex min-w-0 items-center gap-3">
 51:         <button
 52:           type="button"
 53:           onClick={onOpenMobileNav}
 54:           aria-label="Open navigation menu"
 55:           className={cn(
 56:             "flex size-8 items-center justify-center border border-border text-foreground lg:hidden",
 57:             KEYBOARD_FOCUS_OUTLINE,
 58:           )}
 59:         >
 60:           <Icon icon={Menu01Icon} size={16} strokeWidth={1.75} />
 61:         </button>
 62:         <div className="flex items-center gap-2 text-xs text-muted-foreground">
 63:           <span className="hidden sm:inline">{organizationName}</span>
 64:           <span className="hidden opacity-40 sm:inline">/</span>
 65:           <h1 className="truncate text-sm font-semibold tracking-tight text-foreground">
 66:             {sectionLabel}
 67:           </h1>
 68:         </div>
 69:       </div>
 70: 
 71:       <div className="flex items-center gap-2">
 72:         <div className="relative hidden sm:block">
 73:           <Icon
 74:             icon={Search01Icon}
 75:             size={14}
 76:             strokeWidth={1.75}
 77:             className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
 78:           />
 79:           <input
 80:             type="search"
 81:             aria-label="Search boards"
 82:             value={searchQuery}
 83:             onChange={(event) => onSearchQueryChange(event.target.value)}
 84:             placeholder="Search boards..."
 85:             className={cn(
 86:               "h-8 w-56 border border-border bg-paper pl-8 pr-7 text-xs text-foreground transition-colors placeholder:text-muted-foreground focus:border-ring focus:bg-card md:w-64",
 87:               KEYBOARD_FOCUS_OUTLINE,
 88:             )}
 89:           />
 90:           {searchQuery ? (
 91:             <button
 92:               type="button"
 93:               aria-label="Clear search"
 94:               onClick={() => onSearchQueryChange("")}
 95:               className={cn(
 96:                 "absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
 97:                 KEYBOARD_FOCUS_OUTLINE,
 98:               )}
 99:             >
100:               <Icon icon={Cancel01Icon} size={14} strokeWidth={1.75} />
101:             </button>
102:           ) : null}
103:         </div>
104: 
105:         <select
106:           value={sortBy}
107:           aria-label="Sort boards"
108:           onChange={(event) => {
109:             const option = SORT_OPTIONS.find(
110:               (candidate) => candidate.value === event.target.value,
111:             );
112:             if (option) onSortByChange(option.value);
113:           }}
114:           className={cn(
115:             "h-8 border border-border bg-card px-2.5 text-xs text-foreground transition-colors focus:border-ring",
116:             KEYBOARD_FOCUS_OUTLINE,
117:           )}
118:         >
119:           {SORT_OPTIONS.map((option) => (
120:             <option key={option.value} value={option.value}>
121:               {option.label}
122:             </option>
123:           ))}
124:         </select>
125: 
126:         <div className="flex h-8 border border-border bg-card">
127:           {VIEW_MODES.map(({ mode, label, icon }, index) => (
128:             <button
129:               key={mode}
130:               type="button"
131:               aria-label={label}
132:               aria-pressed={viewMode === mode}
133:               onClick={() => onViewModeChange(mode)}
134:               className={cn(
135:                 "flex w-8 items-center justify-center transition-colors",
136:                 index > 0 && "border-l border-border",
137:                 viewMode === mode
138:                   ? "bg-foreground text-background"
139:                   : "text-muted-foreground hover:text-foreground",
140:                 KEYBOARD_FOCUS_OUTLINE,
141:               )}
142:             >
143:               <Icon icon={icon} size={14} strokeWidth={1.75} />
144:             </button>
145:           ))}
146:         </div>
147:       </div>
148:     </header>
149:   );
150: }
```

## File: src/features/workspace/lib/constants.ts
```typescript
 1: import type { NavSection, SortOption } from "@/features/workspace/lib/types";
 2: import type { CanvasTheme, SketchPreset } from "@/generated/client";
 3: 
 4: export const WORKSPACE_ROOT_PATH = "/workspace";
 5: 
 6: export function buildWorkspaceBoardHref(boardSlug: string): string {
 7:   return `${WORKSPACE_ROOT_PATH}/${encodeURIComponent(boardSlug)}`;
 8: }
 9: 
10: export const ACTIVE_BOARD_LIMIT = 10;
11: export const RECENT_BOARDS_LIMIT = 4;
12: export const BOARD_NAME_MAX_LENGTH = 80;
13: export const BOARD_SLUG_MAX_LENGTH = 96;
14: export const DEFAULT_BOARD_NAME = "Untitled Sketchboard";
15: 
16: export const KEYBOARD_FOCUS_OUTLINE =
17:   "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
18: 
19: export const SECTION_LABELS: Record<NavSection, string> = {
20:   all: "All Boards",
21:   recent: "Recent Boards",
22:   trash: "Trash",
23:   shared: "Shared",
24:   starred: "Starred",
25: };
26: 
27: export const SORT_OPTIONS: readonly { value: SortOption; label: string }[] = [
28:   { value: "updated", label: "Last edited" },
29:   { value: "name", label: "Alphabetical" },
30: ];
31: 
32: export const CANVAS_THEME_OPTIONS: readonly {
33:   value: CanvasTheme;
34:   label: string;
35: }[] = [
36:   { value: "DOT", label: "Dot Grid" },
37:   { value: "GRID", label: "Square" },
38:   { value: "PLAIN", label: "Plain" },
39:   { value: "CHALKBOARD", label: "Green" },
40: ];
41: 
42: export const SKETCH_PRESET_OPTIONS: readonly {
43:   value: SketchPreset;
44:   label: string;
45: }[] = [
46:   { value: "BLANK", label: "Blank Canvas" },
47:   { value: "ARCHITECTURE", label: "Architecture" },
48:   { value: "WIREFRAME", label: "UI Wireframe" },
49:   { value: "FLOWCHART", label: "Flowchart" },
50:   { value: "MINDMAP", label: "Mindmap" },
51: ];
52: 
53: export const QUICK_START_TEMPLATES: readonly {
54:   id: string;
55:   label: string;
56:   subtitle: string;
57:   preset: SketchPreset;
58:   theme: CanvasTheme;
59: }[] = [
60:   {
61:     id: "blank",
62:     label: "Blank Canvas",
63:     subtitle: "Dot grid",
64:     preset: "BLANK",
65:     theme: "DOT",
66:   },
67:   {
68:     id: "architecture",
69:     label: "System Architecture",
70:     subtitle: "Nodes & queues",
71:     preset: "ARCHITECTURE",
72:     theme: "GRID",
73:   },
74:   {
75:     id: "wireframe",
76:     label: "UI Wireframe",
77:     subtitle: "Frames & flows",
78:     preset: "WIREFRAME",
79:     theme: "PLAIN",
80:   },
81:   {
82:     id: "chalkboard",
83:     label: "Green Board",
84:     subtitle: "Chalk sketch",
85:     preset: "FLOWCHART",
86:     theme: "CHALKBOARD",
87:   },
88: ];
```

## File: src/features/workspace/lib/types.ts
```typescript
 1: import type { CanvasTheme, Prisma, SketchPreset } from "@/generated/client";
 2: 
 3: export type NavSection = "all" | "recent" | "trash" | "shared" | "starred";
 4: export type ViewMode = "grid" | "list";
 5: export type SortOption = "updated" | "name";
 6: 
 7: export interface WorkspaceBoardSummary {
 8:   id: string;
 9:   slug: string;
10:   name: string;
11:   canvasTheme: CanvasTheme;
12:   sketchPreset: SketchPreset;
13:   elementsCount: number;
14:   deletedAt: string | null;
15:   updatedAt: string;
16: }
17: 
18: export interface WorkspaceOrganizationSummary {
19:   id: string;
20:   name: string;
21:   initials: string;
22:   memberCount: number;
23: }
24: 
25: export interface WorkspaceUserSummary {
26:   name: string;
27:   initials: string;
28:   roleLabel: string;
29: }
30: 
31: export interface WorkspaceDashboardData {
32:   user: WorkspaceUserSummary;
33:   activeOrganizationId: string;
34:   organizations: WorkspaceOrganizationSummary[];
35:   boards: WorkspaceBoardSummary[];
36: }
37: 
38: export interface AuthorizedWorkspaceBoard {
39:   id: string;
40:   slug: string;
41:   name: string;
42:   organizationId: string;
43:   organizationName: string;
44:   canvasTheme: CanvasTheme;
45:   sketchPreset: SketchPreset;
46:   elementsCount: number;
47:   deletedAt: string | null;
48:   updatedAt: string;
49:   scene: {
50:     elements: Prisma.JsonValue;
51:     settings: Prisma.JsonValue;
52:     version: number;
53:     updatedAt: string;
54:   };
55: }
56: 
57: export interface CreateBoardInput {
58:   name: string;
59:   canvasTheme: CanvasTheme;
60:   sketchPreset: SketchPreset;
61: }
62: 
63: export interface BoardReference {
64:   id: string;
65:   slug: string;
66:   name: string;
67: }
68: 
69: export type ServerActionResult<T = undefined> =
70:   | { ok: true; data: T }
71:   | { ok: false; error: string };
```

## File: src/hooks/use-dismiss-on-outside-interaction.ts
```typescript
 1: import { type RefObject, useEffect, useEffectEvent } from "react"
 2: 
 3: export function useDismissOnOutsideInteraction(
 4:   ref: RefObject<HTMLElement | null>,
 5:   isActive: boolean,
 6:   onDismiss: () => void
 7: ) {
 8:   const dismiss = useEffectEvent(onDismiss)
 9: 
10:   useEffect(() => {
11:     if (!isActive) return
12: 
13:     const handlePointerDown = (event: PointerEvent) => {
14:       if (
15:         event.target instanceof Node &&
16:         !ref.current?.contains(event.target)
17:       ) {
18:         dismiss()
19:       }
20:     }
21:     const handleKeyDown = (event: KeyboardEvent) => {
22:       if (event.key === "Escape") dismiss()
23:     }
24: 
25:     document.addEventListener("pointerdown", handlePointerDown)
26:     document.addEventListener("keydown", handleKeyDown)
27:     return () => {
28:       document.removeEventListener("pointerdown", handlePointerDown)
29:       document.removeEventListener("keydown", handleKeyDown)
30:     }
31:   }, [ref, isActive])
32: }
```

## File: src/hooks/use-toast.ts
```typescript
 1: import { useCallback, useEffect, useState } from "react"
 2: 
 3: const TOAST_DURATION_MS = 2400
 4: 
 5: export function useToast() {
 6:   const [toast, setToast] = useState<{ message: string } | null>(null)
 7: 
 8:   useEffect(() => {
 9:     if (!toast) return
10: 
11:     const timer = setTimeout(() => setToast(null), TOAST_DURATION_MS)
12:     return () => clearTimeout(timer)
13:   }, [toast])
14: 
15:   const showToast = useCallback((message: string) => setToast({ message }), [])
16: 
17:   return { toastMessage: toast?.message ?? null, showToast }
18: }
```

## File: src/lib/feature-flags.ts
```typescript
 1: import { IS_PRODUCTION } from "@/lib/utils"
 2: 
 3: /**
 4:  * Feature stages: the single place that decides what ships.
 5:  *
 6:  *  "stable"  Shipped. Enabled in every environment.
 7:  *  "beta"    Under development. Enabled in development and test, blocked in
 8:  *            production builds (UI hidden, server actions refuse to run).
 9:  *  "off"     Disabled everywhere (kill switch).
10:  *
11:  * Shipping a beta feature means changing its stage to "stable". Nothing else.
12:  */
13: export type FeatureStage = "stable" | "beta" | "off"
14: 
15: export const FEATURE_STAGES = {
16:   // Stable
17:   allBoards: "stable",
18:   recentBoards: "stable",
19:   trashBoards: "stable",
20: 
21:   // Beta (development only)
22:   sharedBoards: "beta",
23:   starredBoards: "beta",
24:   boardCollections: "beta",
25:   realtimePresence: "beta",
26:   organizationCreation: "beta",
27: } as const satisfies Record<string, FeatureStage>
28: 
29: export type FeatureKey = keyof typeof FEATURE_STAGES
30: 
31: function getStage(feature: FeatureKey): FeatureStage {
32:   return FEATURE_STAGES[feature]
33: }
34: 
35: export function isBetaFeature(feature: FeatureKey): boolean {
36:   return getStage(feature) === "beta"
37: }
38: 
39: export function isFeatureEnabled(feature: FeatureKey): boolean {
40:   switch (getStage(feature)) {
41:     case "stable":
42:       return true
43:     case "beta":
44:       return !IS_PRODUCTION
45:     case "off":
46:       return false
47:   }
48: }
49: 
50: export class FeatureDisabledError extends Error {
51:   readonly feature: FeatureKey
52: 
53:   constructor(feature: FeatureKey) {
54:     super(`Feature "${feature}" is not available in this environment.`)
55:     this.name = "FeatureDisabledError"
56:     this.feature = feature
57:   }
58: }
59: 
60: export function assertFeatureEnabled(feature: FeatureKey): void {
61:   if (!isFeatureEnabled(feature)) {
62:     throw new FeatureDisabledError(feature)
63:   }
64: }
```

## File: src/styles/whiteboard.css
```css
 1: .excalidraw .help-icon {
 2:   display: none;
 3: }
 4: 
 5: .excalidraw,
 6: .excalidraw-wysiwyg {
 7:   letter-spacing: normal;
 8: }
 9: 
10: .excalidraw .layer-ui__wrapper__footer-left {
11:   position: fixed;
12:   top: 1rem;
13:   left: 4.5rem;
14: }
15: 
16: .excalidraw .help-icon {
17:   display: none;
18: }
```

## File: README.md
```markdown
1: ## Getting Started SketchSpace
```

## File: repomix.config.json
```json
 1: {
 2:   "$schema": "https://repomix.com/schemas/latest/schema.json",
 3:   "output": {
 4:     "filePath": "context/sketch-space.md",
 5:     "style": "markdown",
 6:     "filePathStyle": "target-relative",
 7:     "fileSummary": true,
 8:     "directoryStructure": true,
 9:     "files": true,
10:     "removeComments": false,
11:     "showLineNumbers": true
12:   },
13:   "ignore": {
14:     "patterns": ["context/**", "dump/**", "docs/**", "todo.md"]
15:   },
16:   "security": {
17:     "enableSecurityCheck": true
18:   },
19:   "tokenCount": {
20:     "encoding": "o200k_base"
21:   }
22: }
```

## File: src/app/workspace/layout.tsx
```typescript
 1: import { redirect } from "next/navigation";
 2: 
 3: import { getServerSession } from "@/features/auth/server/get-server-session";
 4: 
 5: export default async function WorkspaceLayout({
 6:   children,
 7: }: Readonly<{
 8:   children: React.ReactNode;
 9: }>) {
10:   const session = await getServerSession();
11: 
12:   if (!session) {
13:     redirect("/auth?callbackURL=%2Fworkspace");
14:   }
15: 
16:   return children;
17: }
```

## File: src/components/ui/button.tsx
```typescript
 1: import { Button as ButtonPrimitive } from "@base-ui/react/button"
 2: import { cva, type VariantProps } from "class-variance-authority"
 3: import { cn } from "cn"
 4: 
 5: const buttonVariants = cva(
 6:   "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
 7:   {
 8:     variants: {
 9:       variant: {
10:         default: "bg-primary text-primary-foreground hover:bg-primary/80",
11:         outline:
12:           "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
13:         secondary:
14:           "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
15:         ghost:
16:           "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
17:         destructive:
18:           "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
19:         link: "text-primary underline-offset-4 hover:underline",
20:       },
21:       size: {
22:         default:
23:           "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
24:         xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
25:         sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
26:         lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
27:         icon: "size-8",
28:         "icon-xs":
29:           "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
30:         "icon-sm":
31:           "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
32:         "icon-lg": "size-9",
33:       },
34:     },
35:     defaultVariants: {
36:       variant: "default",
37:       size: "default",
38:     },
39:   }
40: )
41: 
42: function Button({
43:   className,
44:   variant = "default",
45:   size = "default",
46:   ...props
47: }: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
48:   return (
49:     <ButtonPrimitive
50:       data-slot="button"
51:       className={cn(buttonVariants({ variant, size, className }))}
52:       {...props}
53:     />
54:   )
55: }
56: 
57: export { Button, buttonVariants }
```

## File: src/components/feature-gate.tsx
```typescript
 1: import type { ReactNode } from "react"
 2: 
 3: import {
 4:   type FeatureKey,
 5:   isBetaFeature,
 6:   isFeatureEnabled,
 7: } from "@/lib/feature-flags"
 8: 
 9: interface FeatureGateProps {
10:   feature: FeatureKey
11:   fallback?: ReactNode
12:   children: ReactNode
13: }
14: 
15: export function FeatureGate({
16:   feature,
17:   fallback = null,
18:   children,
19: }: FeatureGateProps) {
20:   return isFeatureEnabled(feature) ? children : fallback
21: }
22: 
23: export function BetaBadge({ feature }: { feature: FeatureKey }) {
24:   if (!isBetaFeature(feature)) {
25:     return null
26:   }
27: 
28:   return (
29:     <span className="border border-dashed border-primary/40 bg-primary/10 px-1 py-0.5 text-[9px] font-semibold text-primary">
30:       BETA
31:     </span>
32:   )
33: }
```

## File: src/components/max-width-wrapper.tsx
```typescript
 1: import { cn } from "@/lib/utils"
 2: 
 3: export function MaxWidthWrapper({
 4:   children,
 5:   className,
 6: }: React.ComponentProps<"main">) {
 7:   return (
 8:     <main className={cn("max-w-screen-2xl mx-auto relative", className)}>
 9:       {children}
10:     </main>
11:   )
12: }
```

## File: src/components/relative-time.tsx
```typescript
 1: export function formatElapsedRelativeTime(isoTimestamp: string): string {
 2:   const parsedTimestampMs = Date.parse(isoTimestamp);
 3:   if (Number.isNaN(parsedTimestampMs)) {
 4:     return "Recently";
 5:   }
 6: 
 7:   const elapsedSeconds = Math.max(
 8:     0,
 9:     Math.floor((Date.now() - parsedTimestampMs) / 1000),
10:   );
11:   if (elapsedSeconds < 60) {
12:     return "Just now";
13:   }
14: 
15:   const elapsedMinutes = Math.floor(elapsedSeconds / 60);
16:   if (elapsedMinutes < 60) {
17:     return `${elapsedMinutes}m ago`;
18:   }
19: 
20:   const elapsedHours = Math.floor(elapsedMinutes / 60);
21:   if (elapsedHours < 24) {
22:     return `${elapsedHours}h ago`;
23:   }
24: 
25:   const elapsedDays = Math.floor(elapsedHours / 24);
26:   return elapsedDays === 1 ? "Yesterday" : `${elapsedDays}d ago`;
27: }
28: 
29: export function RelativeTime({ isoDate }: { isoDate: string }) {
30:   return (
31:     <time dateTime={isoDate} suppressHydrationWarning>
32:       {formatElapsedRelativeTime(isoDate)}
33:     </time>
34:   );
35: }
```

## File: src/features/auth/actions/sign-in-with-social-provider.ts
```typescript
 1: "use server";
 2: 
 3: import { headers } from "next/headers";
 4: import { redirect } from "next/navigation";
 5: import { z } from "zod";
 6: 
 7: import { auth } from "@/features/auth/server/auth";
 8: import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants";
 9: 
10: const OAUTH_ERROR_REDIRECT_PATH = "/auth?error=oauth";
11: const SUPPORTED_PROVIDER_SCHEMA = z.enum(["google", "github"]);
12: 
13: export function sanitizeRelativeRedirectPath(
14:   candidatePath: string | FormDataEntryValue | null | undefined,
15:   fallbackPath: string,
16: ): string {
17:   if (typeof candidatePath !== "string") {
18:     return fallbackPath;
19:   }
20: 
21:   const trimmedPath = candidatePath.trim();
22:   if (
23:     !trimmedPath.startsWith("/") ||
24:     trimmedPath.startsWith("//") ||
25:     trimmedPath.startsWith("/\\")
26:   ) {
27:     return fallbackPath;
28:   }
29: 
30:   try {
31:     const parsedUrl = new URL(trimmedPath, "http://localhost");
32:     if (parsedUrl.origin !== "http://localhost") {
33:       return fallbackPath;
34:     }
35:     return `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`;
36:   } catch {
37:     return fallbackPath;
38:   }
39: }
40: 
41: export async function signInWithSocialProvider(formData: FormData) {
42:   const parsedProvider = SUPPORTED_PROVIDER_SCHEMA.safeParse(
43:     formData.get("provider"),
44:   );
45:   if (!parsedProvider.success) {
46:     redirect(OAUTH_ERROR_REDIRECT_PATH);
47:   }
48: 
49:   const callbackURL = sanitizeRelativeRedirectPath(
50:     formData.get("callbackURL"),
51:     WORKSPACE_ROOT_PATH,
52:   );
53: 
54:   let authorizationUrl: string | undefined;
55: 
56:   try {
57:     const response = await auth.api.signInSocial({
58:       body: {
59:         provider: parsedProvider.data,
60:         callbackURL,
61:         errorCallbackURL: OAUTH_ERROR_REDIRECT_PATH,
62:       },
63:       headers: await headers(),
64:     });
65:     authorizationUrl = response.url;
66:   } catch (error: unknown) {
67:     console.error("[auth] social sign-in failed", error);
68:   }
69: 
70:   redirect(authorizationUrl ?? OAUTH_ERROR_REDIRECT_PATH);
71: }
```

## File: src/features/auth/components/social-auth-buttons.tsx
```typescript
 1: import {
 2:   Github01Icon,
 3:   GoogleIcon,
 4:   ReturnRequestFreeIcons,
 5: } from "@hugeicons/core-free-icons";
 6: import Link from "next/link";
 7: 
 8: import { Icon, type IconType } from "@/components/ui/icons";
 9: import { signInWithSocialProvider } from "@/features/auth/actions/sign-in-with-social-provider";
10: import { SocialSubmitButton } from "@/features/auth/components/social-submit-button";
11: import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants";
12: 
13: const SOCIAL_PROVIDERS = [
14:   { id: "google", name: "Google", icon: GoogleIcon },
15:   { id: "github", name: "GitHub", icon: Github01Icon },
16: ] as const satisfies ReadonlyArray<{
17:   id: "google" | "github";
18:   name: string;
19:   icon: IconType;
20: }>;
21: 
22: interface SocialAuthButtonsProps {
23:   callbackURL?: string;
24:   hasError?: boolean;
25: }
26: 
27: export function SocialAuthButtons({
28:   callbackURL = WORKSPACE_ROOT_PATH,
29:   hasError = false,
30: }: SocialAuthButtonsProps) {
31:   return (
32:     <section aria-label="Authentication options" className="w-full space-y-6">
33:       <header className="space-y-1.5">
34:         <h1 className="text-2xl font-semibold tracking-tight text-foreground">
35:           Welcome to SketchBoard
36:         </h1>
37:         <p className="text-sm text-muted-foreground">
38:           Sign in or create an account to access your workspace.
39:         </p>
40:       </header>
41: 
42:       <form action={signInWithSocialProvider} className="flex flex-col gap-2.5">
43:         <input type="hidden" name="callbackURL" value={callbackURL} />
44:         {SOCIAL_PROVIDERS.map(({ id, name, icon }) => (
45:           <SocialSubmitButton
46:             key={id}
47:             provider={id}
48:             label={`Continue with ${name}`}
49:             icon={<Icon icon={icon} className="size-4" />}
50:           />
51:         ))}
52:       </form>
53: 
54:       <p className="text-sm leading-relaxed text-muted-foreground">
55:         By continuing, you agree to SketchBoard{" "}
56:         <Link
57:           href="/terms"
58:           className="underline underline-offset-4 transition-colors hover:text-foreground"
59:         >
60:           Terms
61:         </Link>{" "}
62:         and{" "}
63:         <Link
64:           href="/privacy"
65:           className="underline underline-offset-4 transition-colors hover:text-foreground"
66:         >
67:           Privacy Policy
68:         </Link>
69:         .
70:       </p>
71: 
72:       {hasError ? (
73:         <div
74:           role="alert"
75:           className="flex items-center gap-2 border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive"
76:         >
77:           <Icon icon={ReturnRequestFreeIcons} size={16} />
78:           <span>Authentication failed. Please try again.</span>
79:         </div>
80:       ) : null}
81:     </section>
82:   );
83: }
```

## File: src/features/auth/components/social-submit-button.tsx
```typescript
 1: "use client";
 2: 
 3: import { ArrowRight01Icon, Loading03Icon } from "@hugeicons/core-free-icons";
 4: import { cva, type VariantProps } from "class-variance-authority";
 5: import type { ReactNode } from "react";
 6: import { useFormStatus } from "react-dom";
 7: 
 8: import { Icon } from "@/components/ui/icons";
 9: import { cn } from "@/lib/utils";
10: 
11: const socialSubmitButtonVariants = cva(
12:   "group relative flex h-11 w-full cursor-pointer items-center justify-center border px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-55",
13:   {
14:     variants: {
15:       variant: {
16:         default:
17:           "border-border bg-card text-foreground hover:border-foreground/30 hover:bg-accent",
18:         primary:
19:           "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
20:       },
21:     },
22:     defaultVariants: {
23:       variant: "default",
24:     },
25:   },
26: );
27: 
28: interface SocialSubmitButtonProps extends VariantProps<
29:   typeof socialSubmitButtonVariants
30: > {
31:   provider: "google" | "github";
32:   label: string;
33:   icon: ReactNode;
34: }
35: 
36: export function SocialSubmitButton({
37:   provider,
38:   label,
39:   icon,
40:   variant,
41: }: SocialSubmitButtonProps) {
42:   const { pending, data } = useFormStatus();
43:   const isSubmittingThisProvider =
44:     pending && data?.get("provider") === provider;
45: 
46:   return (
47:     <button
48:       type="submit"
49:       name="provider"
50:       value={provider}
51:       disabled={pending}
52:       aria-busy={isSubmittingThisProvider}
53:       className={cn(socialSubmitButtonVariants({ variant }))}
54:     >
55:       <span className="flex items-center gap-1.5">
56:         <span className="flex size-5 items-center justify-center">
57:           {isSubmittingThisProvider ? (
58:             <Icon icon={Loading03Icon} className="size-4 animate-spin" />
59:           ) : (
60:             icon
61:           )}
62:         </span>
63:         <span>{isSubmittingThisProvider ? "Redirecting..." : label}</span>
64:         <Icon
65:           icon={ArrowRight01Icon}
66:           strokeWidth={2.5}
67:           className="size-4 -translate-x-1 text-muted-foreground opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
68:         />
69:       </span>
70:     </button>
71:   );
72: }
```

## File: src/features/workspace/components/board-actions-menu.tsx
```typescript
  1: "use client";
  2: 
  3: import {
  4:   Delete02Icon,
  5:   MoreHorizontalIcon,
  6:   RefreshIcon,
  7: } from "@hugeicons/core-free-icons";
  8: import { type ReactNode, useCallback, useRef, useState } from "react";
  9: 
 10: import { Icon, type IconType } from "@/components/ui/icons";
 11: import { KEYBOARD_FOCUS_OUTLINE } from "@/features/workspace/lib/constants";
 12: import type { WorkspaceBoardSummary } from "@/features/workspace/lib/types";
 13: import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction";
 14: import { cn } from "@/lib/utils";
 15: 
 16: export interface BoardMutationHandlers {
 17:   onToggleTrash: (board: WorkspaceBoardSummary) => void;
 18:   onDeleteForever: (board: WorkspaceBoardSummary) => void;
 19: }
 20: 
 21: interface BoardActionsMenuProps extends BoardMutationHandlers {
 22:   board: WorkspaceBoardSummary;
 23:   disabled: boolean;
 24: }
 25: 
 26: const MENU_ITEM_TONE_CLASSES = {
 27:   default: "",
 28:   success: "text-emerald-700",
 29:   danger: "text-destructive",
 30: } as const;
 31: 
 32: function ActionMenuItem({
 33:   icon,
 34:   tone = "default",
 35:   onClick,
 36:   children,
 37: }: {
 38:   icon: IconType;
 39:   tone?: keyof typeof MENU_ITEM_TONE_CLASSES;
 40:   onClick: () => void;
 41:   children: ReactNode;
 42: }) {
 43:   return (
 44:     <button
 45:       type="button"
 46:       role="menuitem"
 47:       onClick={onClick}
 48:       className={cn(
 49:         "flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs hover:bg-accent",
 50:         MENU_ITEM_TONE_CLASSES[tone],
 51:         KEYBOARD_FOCUS_OUTLINE,
 52:       )}
 53:     >
 54:       <Icon icon={icon} size={14} strokeWidth={1.75} />
 55:       {children}
 56:     </button>
 57:   );
 58: }
 59: 
 60: export function BoardActionsMenu({
 61:   board,
 62:   disabled,
 63:   onToggleTrash,
 64:   onDeleteForever,
 65: }: BoardActionsMenuProps) {
 66:   const [isMenuOpen, setIsMenuOpen] = useState(false);
 67:   const containerRef = useRef<HTMLDivElement>(null);
 68:   const closeMenu = useCallback(() => setIsMenuOpen(false), []);
 69: 
 70:   useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu);
 71: 
 72:   const isTrashed = board.deletedAt !== null;
 73: 
 74:   return (
 75:     <div ref={containerRef} className="relative z-10">
 76:       <button
 77:         type="button"
 78:         aria-label={`Actions for ${board.name}`}
 79:         aria-expanded={isMenuOpen}
 80:         aria-haspopup="menu"
 81:         disabled={disabled}
 82:         onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
 83:         className={cn(
 84:           "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-50",
 85:           KEYBOARD_FOCUS_OUTLINE,
 86:         )}
 87:       >
 88:         <Icon icon={MoreHorizontalIcon} size={16} strokeWidth={1.75} />
 89:       </button>
 90: 
 91:       {isMenuOpen ? (
 92:         <div
 93:           role="menu"
 94:           className="absolute right-0 top-8 z-30 w-44 border border-border bg-popover py-1 shadow-lg"
 95:         >
 96:           <ActionMenuItem
 97:             icon={isTrashed ? RefreshIcon : Delete02Icon}
 98:             tone={isTrashed ? "success" : "danger"}
 99:             onClick={() => {
100:               closeMenu();
101:               onToggleTrash(board);
102:             }}
103:           >
104:             {isTrashed ? "Restore board" : "Move to trash"}
105:           </ActionMenuItem>
106:           {isTrashed ? (
107:             <ActionMenuItem
108:               icon={Delete02Icon}
109:               tone="danger"
110:               onClick={() => {
111:                 closeMenu();
112:                 onDeleteForever(board);
113:               }}
114:             >
115:               Delete permanently
116:             </ActionMenuItem>
117:           ) : null}
118:         </div>
119:       ) : null}
120:     </div>
121:   );
122: }
```

## File: src/features/workspace/components/board-views.tsx
```typescript
  1: import {
  2:   ArrowUpRight01Icon,
  3:   Delete02Icon,
  4:   Folder01Icon,
  5:   RefreshIcon,
  6: } from "@hugeicons/core-free-icons";
  7: import Link from "next/link";
  8: 
  9: import { RelativeTime } from "@/components/relative-time";
 10: import { Icon } from "@/components/ui/icons";
 11: import {
 12:   BoardActionsMenu,
 13:   type BoardMutationHandlers,
 14: } from "@/features/workspace/components/board-actions-menu";
 15: import { BoardThumbnail } from "@/features/workspace/components/board-thumbnail";
 16: import {
 17:   buildWorkspaceBoardHref,
 18:   KEYBOARD_FOCUS_OUTLINE,
 19: } from "@/features/workspace/lib/constants";
 20: import type {
 21:   NavSection,
 22:   WorkspaceBoardSummary,
 23: } from "@/features/workspace/lib/types";
 24: import { cn } from "@/lib/utils";
 25: 
 26: interface BoardCollectionViewProps {
 27:   boards: readonly WorkspaceBoardSummary[];
 28:   isBusy: boolean;
 29:   actions: BoardMutationHandlers;
 30: }
 31: 
 32: function BoardCard({
 33:   board,
 34:   isBusy,
 35:   actions,
 36: }: {
 37:   board: WorkspaceBoardSummary;
 38:   isBusy: boolean;
 39:   actions: BoardMutationHandlers;
 40: }) {
 41:   const isTrashed = board.deletedAt !== null;
 42: 
 43:   return (
 44:     <article className="group relative flex flex-col border border-border bg-card transition-colors hover:border-foreground">
 45:       <div className="border-b border-border">
 46:         <BoardThumbnail theme={board.canvasTheme} preset={board.sketchPreset} />
 47:       </div>
 48: 
 49:       <div className="flex flex-1 flex-col justify-between p-3.5">
 50:         <div className="flex items-start justify-between gap-2">
 51:           <div className="min-w-0">
 52:             <h3 className="truncate text-sm font-semibold">
 53:               {isTrashed ? (
 54:                 <span className="block max-w-full truncate text-muted-foreground">
 55:                   {board.name}
 56:                 </span>
 57:               ) : (
 58:                 <Link
 59:                   href={buildWorkspaceBoardHref(board.slug)}
 60:                   className={cn(
 61:                     "block max-w-full truncate transition-colors after:absolute after:inset-0 group-hover:text-primary",
 62:                     KEYBOARD_FOCUS_OUTLINE,
 63:                   )}
 64:                 >
 65:                   {board.name}
 66:                 </Link>
 67:               )}
 68:             </h3>
 69:             <p className="mt-1 text-[11px] text-muted-foreground">
 70:               Edited <RelativeTime isoDate={board.updatedAt} /> ·{" "}
 71:               {board.elementsCount} items
 72:             </p>
 73:           </div>
 74: 
 75:           <BoardActionsMenu board={board} disabled={isBusy} {...actions} />
 76:         </div>
 77: 
 78:         <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
 79:           <span className="uppercase tracking-wider">{board.canvasTheme}</span>
 80:           <span className="inline-flex items-center gap-1 font-medium transition-colors group-hover:text-foreground">
 81:             {isTrashed ? "In trash" : "Open canvas"}
 82:             {isTrashed ? null : (
 83:               <Icon icon={ArrowUpRight01Icon} size={12} strokeWidth={2} />
 84:             )}
 85:           </span>
 86:         </div>
 87:       </div>
 88:     </article>
 89:   );
 90: }
 91: 
 92: export function BoardGrid({
 93:   boards,
 94:   isBusy,
 95:   actions,
 96: }: BoardCollectionViewProps) {
 97:   return (
 98:     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
 99:       {boards.map((board) => (
100:         <BoardCard
101:           key={board.id}
102:           board={board}
103:           isBusy={isBusy}
104:           actions={actions}
105:         />
106:       ))}
107:     </div>
108:   );
109: }
110: 
111: export function BoardTable({
112:   boards,
113:   isBusy,
114:   actions,
115: }: BoardCollectionViewProps) {
116:   return (
117:     <div className="overflow-x-auto border border-border bg-card">
118:       <table className="w-full border-collapse text-left text-xs">
119:         <thead>
120:           <tr className="border-b border-border bg-paper text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
121:             <th scope="col" className="px-4 py-2.5">
122:               Board
123:             </th>
124:             <th scope="col" className="hidden px-4 py-2.5 sm:table-cell">
125:               Surface
126:             </th>
127:             <th scope="col" className="px-4 py-2.5">
128:               Updated
129:             </th>
130:             <th scope="col" className="px-4 py-2.5 text-right">
131:               Actions
132:             </th>
133:           </tr>
134:         </thead>
135:         <tbody className="divide-y divide-border">
136:           {boards.map((board) => {
137:             const isTrashed = board.deletedAt !== null;
138: 
139:             return (
140:               <tr key={board.id} className="transition-colors hover:bg-paper">
141:                 <td className="px-4 py-3">
142:                   <div className="flex items-center gap-3">
143:                     <BoardThumbnail
144:                       theme={board.canvasTheme}
145:                       preset={board.sketchPreset}
146:                       compact
147:                     />
148:                     <div className="min-w-0">
149:                       {isTrashed ? (
150:                         <span className="block truncate font-semibold text-muted-foreground">
151:                           {board.name}
152:                         </span>
153:                       ) : (
154:                         <Link
155:                           href={buildWorkspaceBoardHref(board.slug)}
156:                           className={cn(
157:                             "block truncate font-semibold transition-colors hover:text-primary",
158:                             KEYBOARD_FOCUS_OUTLINE,
159:                           )}
160:                         >
161:                           {board.name}
162:                         </Link>
163:                       )}
164:                       <p className="text-[11px] text-muted-foreground">
165:                         {board.elementsCount} elements
166:                       </p>
167:                     </div>
168:                   </div>
169:                 </td>
170:                 <td className="hidden px-4 py-3 uppercase tracking-wider text-muted-foreground sm:table-cell">
171:                   {board.canvasTheme}
172:                 </td>
173:                 <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
174:                   <RelativeTime isoDate={board.updatedAt} />
175:                 </td>
176:                 <td className="px-4 py-3 text-right">
177:                   <div className="inline-flex items-center justify-end gap-1">
178:                     <button
179:                       type="button"
180:                       disabled={isBusy}
181:                       onClick={() => actions.onToggleTrash(board)}
182:                       aria-label={
183:                         isTrashed
184:                           ? `Restore ${board.name}`
185:                           : `Move ${board.name} to trash`
186:                       }
187:                       className={cn(
188:                         "inline-flex size-7 items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50",
189:                         KEYBOARD_FOCUS_OUTLINE,
190:                       )}
191:                     >
192:                       <Icon
193:                         icon={isTrashed ? RefreshIcon : Delete02Icon}
194:                         size={14}
195:                         strokeWidth={1.75}
196:                       />
197:                     </button>
198:                     {isTrashed ? (
199:                       <button
200:                         type="button"
201:                         disabled={isBusy}
202:                         onClick={() => actions.onDeleteForever(board)}
203:                         aria-label={`Delete ${board.name} permanently`}
204:                         className={cn(
205:                           "inline-flex size-7 items-center justify-center text-destructive hover:bg-destructive/10 disabled:opacity-50",
206:                           KEYBOARD_FOCUS_OUTLINE,
207:                         )}
208:                       >
209:                         <Icon
210:                           icon={Delete02Icon}
211:                           size={14}
212:                           strokeWidth={1.75}
213:                         />
214:                       </button>
215:                     ) : null}
216:                   </div>
217:                 </td>
218:               </tr>
219:             );
220:           })}
221:         </tbody>
222:       </table>
223:     </div>
224:   );
225: }
226: 
227: const EMPTY_STATE_MESSAGE_BY_SECTION: Record<NavSection, string> = {
228:   all: "Create a sketchboard to start mapping diagrams and ideas.",
229:   recent: "Create a sketchboard to start mapping diagrams and ideas.",
230:   trash: "Your trash is empty.",
231:   shared: "Shared boards are in beta and still under development.",
232:   starred: "Starred boards are in beta and still under development.",
233: };
234: 
235: export function BoardEmptyState({
236:   section,
237:   canCreate,
238:   onCreate,
239: }: {
240:   section: NavSection;
241:   canCreate: boolean;
242:   onCreate: () => void;
243: }) {
244:   const shouldShowCreateButton = section === "all" || section === "recent";
245: 
246:   return (
247:     <div className="flex flex-col items-center justify-center border border-dashed border-input bg-card px-6 py-16 text-center">
248:       <div className="mb-3 flex size-10 items-center justify-center border border-border bg-paper text-muted-foreground">
249:         <Icon icon={Folder01Icon} size={20} strokeWidth={1.75} />
250:       </div>
251:       <p className="text-sm font-semibold">No boards found</p>
252:       <p className="mt-1 max-w-xs text-xs text-muted-foreground">
253:         {EMPTY_STATE_MESSAGE_BY_SECTION[section]}
254:       </p>
255:       {shouldShowCreateButton ? (
256:         <button
257:           type="button"
258:           disabled={!canCreate}
259:           onClick={onCreate}
260:           className={cn(
261:             "mt-4 bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:opacity-90 disabled:opacity-50",
262:             KEYBOARD_FOCUS_OUTLINE,
263:           )}
264:         >
265:           Create first board
266:         </button>
267:       ) : null}
268:     </div>
269:   );
270: }
```

## File: src/features/workspace/components/create-board-dialog.tsx
```typescript
  1: "use client";
  2: 
  3: import { Cancel01Icon } from "@hugeicons/core-free-icons";
  4: import {
  5:   type PointerEvent,
  6:   type SubmitEvent,
  7:   useEffect,
  8:   useId,
  9:   useRef,
 10:   useState,
 11: } from "react";
 12: 
 13: import { Icon } from "@/components/ui/icons";
 14: import { BoardThumbnail } from "@/features/workspace/components/board-thumbnail";
 15: import {
 16:   BOARD_NAME_MAX_LENGTH,
 17:   CANVAS_THEME_OPTIONS,
 18:   DEFAULT_BOARD_NAME,
 19:   KEYBOARD_FOCUS_OUTLINE,
 20:   SKETCH_PRESET_OPTIONS,
 21: } from "@/features/workspace/lib/constants";
 22: import type { CreateBoardInput } from "@/features/workspace/lib/types";
 23: import type { CanvasTheme, SketchPreset } from "@/generated/client";
 24: import { cn } from "@/lib/utils";
 25: 
 26: interface CreateBoardDialogProps {
 27:   initialTheme: CanvasTheme;
 28:   initialPreset: SketchPreset;
 29:   isPending: boolean;
 30:   onClose: () => void;
 31:   onSubmit: (input: CreateBoardInput) => void;
 32: }
 33: 
 34: export function CreateBoardDialog({
 35:   initialTheme,
 36:   initialPreset,
 37:   isPending,
 38:   onClose,
 39:   onSubmit,
 40: }: CreateBoardDialogProps) {
 41:   const [boardName, setBoardName] = useState("");
 42:   const [canvasTheme, setCanvasTheme] = useState(initialTheme);
 43:   const [sketchPreset, setSketchPreset] = useState(initialPreset);
 44: 
 45:   const dialogRef = useRef<HTMLDialogElement>(null);
 46:   const nameInputRef = useRef<HTMLInputElement>(null);
 47:   const dialogTitleId = useId();
 48:   const nameInputId = useId();
 49:   const presetSelectId = useId();
 50: 
 51:   useEffect(() => {
 52:     const dialogElement = dialogRef.current;
 53:     if (dialogElement && !dialogElement.open) {
 54:       dialogElement.showModal();
 55:     }
 56:     nameInputRef.current?.focus();
 57:   }, []);
 58: 
 59:   function handleFormSubmit(event: SubmitEvent<HTMLFormElement>) {
 60:     event.preventDefault();
 61:     onSubmit({
 62:       name: boardName.trim() || DEFAULT_BOARD_NAME,
 63:       canvasTheme,
 64:       sketchPreset,
 65:     });
 66:   }
 67: 
 68:   function handleBackdropPointerDown(event: PointerEvent<HTMLDialogElement>) {
 69:     if (event.target === dialogRef.current) {
 70:       onClose();
 71:     }
 72:   }
 73: 
 74:   return (
 75:     <dialog
 76:       ref={dialogRef}
 77:       aria-labelledby={dialogTitleId}
 78:       onClose={onClose}
 79:       onPointerDown={handleBackdropPointerDown}
 80:       className="m-auto w-full max-w-[calc(100%-2rem)] border border-border bg-popover p-0 text-popover-foreground shadow-xl backdrop:bg-foreground/35 backdrop:backdrop-blur-[2px] sm:max-w-md"
 81:     >
 82:       <div className="flex items-center justify-between border-b border-border px-5 py-4">
 83:         <div>
 84:           <h2
 85:             id={dialogTitleId}
 86:             className="text-sm font-semibold tracking-tight"
 87:           >
 88:             Create new board
 89:           </h2>
 90:           <p className="text-xs text-muted-foreground">
 91:             Choose a surface style and starting structure.
 92:           </p>
 93:         </div>
 94:         <button
 95:           type="button"
 96:           onClick={onClose}
 97:           aria-label="Close dialog"
 98:           className={cn(
 99:             "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
100:             KEYBOARD_FOCUS_OUTLINE,
101:           )}
102:         >
103:           <Icon icon={Cancel01Icon} size={16} strokeWidth={1.75} />
104:         </button>
105:       </div>
106: 
107:       <form onSubmit={handleFormSubmit} className="space-y-5 p-5">
108:         <div>
109:           <label
110:             htmlFor={nameInputId}
111:             className="mb-1.5 block text-xs font-medium"
112:           >
113:             Board title
114:           </label>
115:           <input
116:             ref={nameInputRef}
117:             id={nameInputId}
118:             type="text"
119:             value={boardName}
120:             maxLength={BOARD_NAME_MAX_LENGTH}
121:             onChange={(event) => setBoardName(event.target.value)}
122:             placeholder="e.g. API Gateway Sequence Diagram"
123:             className={cn(
124:               "w-full border border-input bg-card px-3 py-2 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-ring",
125:               KEYBOARD_FOCUS_OUTLINE,
126:             )}
127:           />
128:         </div>
129: 
130:         <div>
131:           <label
132:             htmlFor={presetSelectId}
133:             className="mb-1.5 block text-xs font-medium"
134:           >
135:             Starter layout
136:           </label>
137:           <select
138:             id={presetSelectId}
139:             value={sketchPreset}
140:             onChange={(event) => {
141:               const matchedPreset = SKETCH_PRESET_OPTIONS.find(
142:                 (option) => option.value === event.target.value,
143:               );
144:               if (matchedPreset) {
145:                 setSketchPreset(matchedPreset.value);
146:               }
147:             }}
148:             className={cn(
149:               "w-full border border-input bg-card px-2.5 py-2 text-sm text-foreground transition-colors focus:border-ring",
150:               KEYBOARD_FOCUS_OUTLINE,
151:             )}
152:           >
153:             {SKETCH_PRESET_OPTIONS.map((option) => (
154:               <option key={option.value} value={option.value}>
155:                 {option.label}
156:               </option>
157:             ))}
158:           </select>
159:         </div>
160: 
161:         <fieldset>
162:           <legend className="mb-2 block text-xs font-medium">
163:             Canvas background
164:           </legend>
165:           <div className="grid grid-cols-4 gap-2">
166:             {CANVAS_THEME_OPTIONS.map((option) => {
167:               const isSelected = canvasTheme === option.value;
168:               return (
169:                 <button
170:                   key={option.value}
171:                   type="button"
172:                   aria-pressed={isSelected}
173:                   onClick={() => setCanvasTheme(option.value)}
174:                   className={cn(
175:                     "border p-1.5 text-left transition-colors",
176:                     isSelected
177:                       ? "border-primary bg-primary/5"
178:                       : "border-border hover:border-foreground",
179:                     KEYBOARD_FOCUS_OUTLINE,
180:                   )}
181:                 >
182:                   <div className="mb-1.5 overflow-hidden border border-border">
183:                     <BoardThumbnail theme={option.value} preset="BLANK" />
184:                   </div>
185:                   <span className="block text-[11px] font-medium">
186:                     {option.label}
187:                   </span>
188:                 </button>
189:               );
190:             })}
191:           </div>
192:         </fieldset>
193: 
194:         <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
195:           <button
196:             type="button"
197:             onClick={onClose}
198:             className={cn(
199:               "border border-input bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent",
200:               KEYBOARD_FOCUS_OUTLINE,
201:             )}
202:           >
203:             Cancel
204:           </button>
205:           <button
206:             type="submit"
207:             disabled={isPending}
208:             className={cn(
209:               "bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
210:               KEYBOARD_FOCUS_OUTLINE,
211:             )}
212:           >
213:             {isPending ? "Creating..." : "Create board"}
214:           </button>
215:         </div>
216:       </form>
217:     </dialog>
218:   );
219: }
```

## File: src/features/workspace/components/quick-start-templates.tsx
```typescript
 1: import { Add01Icon } from "@hugeicons/core-free-icons";
 2: 
 3: import { Icon } from "@/components/ui/icons";
 4: import { BoardThumbnail } from "@/features/workspace/components/board-thumbnail";
 5: import {
 6:   KEYBOARD_FOCUS_OUTLINE,
 7:   QUICK_START_TEMPLATES,
 8: } from "@/features/workspace/lib/constants";
 9: import type { CanvasTheme, SketchPreset } from "@/generated/client";
10: import { cn } from "@/lib/utils";
11: 
12: interface QuickStartTemplatesProps {
13:   disabled: boolean;
14:   onSelect: (theme: CanvasTheme, preset: SketchPreset) => void;
15: }
16: 
17: export function QuickStartTemplates({
18:   disabled,
19:   onSelect,
20: }: QuickStartTemplatesProps) {
21:   return (
22:     <section className="mb-8">
23:       <div className="mb-3 flex items-center justify-between">
24:         <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
25:           Start from canvas preset
26:         </h2>
27:         <span className="text-[11px] text-muted-foreground">
28:           Infinite canvas
29:         </span>
30:       </div>
31: 
32:       <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
33:         {QUICK_START_TEMPLATES.map((template) => (
34:           <button
35:             key={template.id}
36:             type="button"
37:             disabled={disabled}
38:             onClick={() => onSelect(template.theme, template.preset)}
39:             className={cn(
40:               "group flex items-center gap-3 border border-border bg-card p-2.5 text-left transition-colors hover:border-foreground disabled:opacity-50",
41:               KEYBOARD_FOCUS_OUTLINE,
42:             )}
43:           >
44:             <BoardThumbnail
45:               theme={template.theme}
46:               preset={template.preset}
47:               compact
48:             />
49:             <div className="min-w-0 flex-1">
50:               <p className="truncate text-xs font-semibold">{template.label}</p>
51:               <p className="truncate text-[11px] text-muted-foreground">
52:                 {template.subtitle}
53:               </p>
54:             </div>
55:             <Icon
56:               icon={Add01Icon}
57:               size={14}
58:               strokeWidth={2}
59:               className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
60:             />
61:           </button>
62:         ))}
63:       </div>
64:     </section>
65:   );
66: }
```

## File: src/features/workspace/components/workspace-shell.tsx
```typescript
  1: "use client";
  2: 
  3: import { useRouter } from "next/navigation";
  4: import {
  5:   useCallback,
  6:   useDeferredValue,
  7:   useMemo,
  8:   useState,
  9:   useTransition,
 10: } from "react";
 11: 
 12: import { authClient } from "@/features/auth/client/auth-client";
 13: import {
 14:   createWorkspaceBoardAction,
 15:   moveBoardToTrashOrRestoreAction,
 16:   permanentlyDeleteTrashedBoardAction,
 17: } from "@/features/workspace/actions/board-action";
 18: import type { BoardMutationHandlers } from "@/features/workspace/components/board-actions-menu";
 19: import {
 20:   BoardEmptyState,
 21:   BoardGrid,
 22:   BoardTable,
 23: } from "@/features/workspace/components/board-views";
 24: import { CreateBoardDialog } from "@/features/workspace/components/create-board-dialog";
 25: import { QuickStartTemplates } from "@/features/workspace/components/quick-start-templates";
 26: import { WorkspaceHeader } from "@/features/workspace/components/workspace-header";
 27: import { WorkspaceSidebar } from "@/features/workspace/components/workspace-sidebar";
 28: import {
 29:   countBoardsBySection,
 30:   filterAndSortWorkspaceBoards,
 31: } from "@/features/workspace/lib/board-selectors";
 32: import {
 33:   ACTIVE_BOARD_LIMIT,
 34:   buildWorkspaceBoardHref,
 35:   SECTION_LABELS,
 36: } from "@/features/workspace/lib/constants";
 37: import type {
 38:   CreateBoardInput,
 39:   NavSection,
 40:   ServerActionResult,
 41:   SortOption,
 42:   ViewMode,
 43:   WorkspaceBoardSummary,
 44:   WorkspaceDashboardData,
 45: } from "@/features/workspace/lib/types";
 46: import type { CanvasTheme, SketchPreset } from "@/generated/client";
 47: import { useToast } from "@/hooks/use-toast";
 48: 
 49: const NETWORK_ERROR_MESSAGE = "Network error. Check your connection and retry.";
 50: 
 51: interface CreateBoardDraft {
 52:   theme: CanvasTheme;
 53:   preset: SketchPreset;
 54: }
 55: 
 56: export function WorkspaceShell({ data }: { data: WorkspaceDashboardData }) {
 57:   const router = useRouter();
 58:   const [isMutationPending, startMutationTransition] = useTransition();
 59:   const { toastMessage, showToast } = useToast();
 60: 
 61:   const [activeSection, setActiveSection] = useState<NavSection>("all");
 62:   const [searchQuery, setSearchQuery] = useState("");
 63:   const [viewMode, setViewMode] = useState<ViewMode>("grid");
 64:   const [sortBy, setSortBy] = useState<SortOption>("updated");
 65:   const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
 66:   const [createBoardDraft, setCreateBoardDraft] =
 67:     useState<CreateBoardDraft | null>(null);
 68: 
 69:   const deferredSearchQuery = useDeferredValue(searchQuery);
 70: 
 71:   const activeOrganization = useMemo(
 72:     () =>
 73:       data.organizations.find(
 74:         (organization) => organization.id === data.activeOrganizationId,
 75:       ) ?? data.organizations[0],
 76:     [data.organizations, data.activeOrganizationId],
 77:   );
 78: 
 79:   const boardCounts = useMemo(
 80:     () => countBoardsBySection(data.boards),
 81:     [data.boards],
 82:   );
 83: 
 84:   const visibleBoards = useMemo(
 85:     () =>
 86:       filterAndSortWorkspaceBoards(data.boards, {
 87:         section: activeSection,
 88:         searchQuery: deferredSearchQuery,
 89:         sortBy,
 90:       }),
 91:     [data.boards, activeSection, deferredSearchQuery, sortBy],
 92:   );
 93: 
 94:   const canCreateBoard = (boardCounts.all ?? 0) < ACTIVE_BOARD_LIMIT;
 95:   const shouldShowQuickStartTemplates =
 96:     (activeSection === "all" || activeSection === "recent") && !searchQuery;
 97: 
 98:   const executeServerBoardMutation = useCallback(
 99:     <T,>(
100:       serverAction: () => Promise<ServerActionResult<T>>,
101:       onSuccess: (payload: T) => void,
102:     ) => {
103:       startMutationTransition(async () => {
104:         try {
105:           const result = await serverAction();
106:           if (result.ok) {
107:             onSuccess(result.data);
108:           } else {
109:             showToast(result.error);
110:           }
111:         } catch {
112:           showToast(NETWORK_ERROR_MESSAGE);
113:         }
114:       });
115:     },
116:     [showToast],
117:   );
118: 
119:   const openCreateBoardDialog = useCallback(
120:     (theme: CanvasTheme = "DOT", preset: SketchPreset = "BLANK") => {
121:       setCreateBoardDraft({ theme, preset });
122:     },
123:     [],
124:   );
125: 
126:   const closeCreateBoardDialog = useCallback(() => {
127:     setCreateBoardDraft(null);
128:   }, []);
129: 
130:   const handleCreateBoard = useCallback(
131:     (input: CreateBoardInput) => {
132:       executeServerBoardMutation(
133:         () => createWorkspaceBoardAction(input),
134:         (createdBoard) => {
135:           setCreateBoardDraft(null);
136:           showToast(`Created "${createdBoard.name}"`);
137:           router.push(buildWorkspaceBoardHref(createdBoard.slug));
138:         },
139:       );
140:     },
141:     [executeServerBoardMutation, router, showToast],
142:   );
143: 
144:   const handleSwitchOrganization = useCallback(
145:     (organizationId: string) => {
146:       startMutationTransition(async () => {
147:         try {
148:           const { error } = await authClient.organization.setActive({
149:             organizationId,
150:           });
151:           if (error) {
152:             showToast("Could not switch workspace. Please try again.");
153:             return;
154:           }
155:           router.refresh();
156:         } catch {
157:           showToast(NETWORK_ERROR_MESSAGE);
158:         }
159:       });
160:     },
161:     [router, showToast],
162:   );
163: 
164:   const handleSelectSection = useCallback((section: NavSection) => {
165:     setActiveSection(section);
166:     setIsMobileNavOpen(false);
167:   }, []);
168: 
169:   const handleOpenMobileNav = useCallback(() => setIsMobileNavOpen(true), []);
170:   const handleCloseMobileNav = useCallback(() => setIsMobileNavOpen(false), []);
171: 
172:   const boardMutationHandlers = useMemo<BoardMutationHandlers>(
173:     () => ({
174:       onToggleTrash: (board: WorkspaceBoardSummary) =>
175:         executeServerBoardMutation(
176:           () => moveBoardToTrashOrRestoreAction(board.id),
177:           ({ isTrashed }) =>
178:             showToast(
179:               isTrashed
180:                 ? `Moved "${board.name}" to trash`
181:                 : `Restored "${board.name}"`,
182:             ),
183:         ),
184:       onDeleteForever: (board: WorkspaceBoardSummary) =>
185:         executeServerBoardMutation(
186:           () => permanentlyDeleteTrashedBoardAction(board.id),
187:           () => showToast(`Permanently deleted "${board.name}"`),
188:         ),
189:     }),
190:     [executeServerBoardMutation, showToast],
191:   );
192: 
193:   if (!activeOrganization) {
194:     return null;
195:   }
196: 
197:   const activeSectionLabel = SECTION_LABELS[activeSection];
198: 
199:   return (
200:     <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
201:       <WorkspaceSidebar
202:         user={data.user}
203:         activeOrganization={activeOrganization}
204:         organizations={data.organizations}
205:         activeSection={activeSection}
206:         boardCounts={boardCounts}
207:         isMobileOpen={isMobileNavOpen}
208:         isBusy={isMutationPending}
209:         canCreateBoard={canCreateBoard}
210:         onSelectSection={handleSelectSection}
211:         onCreateBoard={() => openCreateBoardDialog()}
212:         onSwitchOrganization={handleSwitchOrganization}
213:         onCloseMobile={handleCloseMobileNav}
214:       />
215: 
216:       <div className="flex min-w-0 flex-1 flex-col">
217:         <WorkspaceHeader
218:           organizationName={activeOrganization.name}
219:           sectionLabel={activeSectionLabel}
220:           searchQuery={searchQuery}
221:           sortBy={sortBy}
222:           viewMode={viewMode}
223:           onSearchQueryChange={setSearchQuery}
224:           onSortByChange={setSortBy}
225:           onViewModeChange={setViewMode}
226:           onOpenMobileNav={handleOpenMobileNav}
227:         />
228: 
229:         <main
230:           aria-busy={isMutationPending}
231:           className="flex-1 overflow-y-auto px-4 py-6 lg:px-8"
232:         >
233:           {shouldShowQuickStartTemplates ? (
234:             <QuickStartTemplates
235:               disabled={!canCreateBoard || isMutationPending}
236:               onSelect={openCreateBoardDialog}
237:             />
238:           ) : null}
239: 
240:           <div className="mb-4 flex items-center gap-2">
241:             <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
242:               {activeSectionLabel}
243:             </h2>
244:             <span className="border border-border bg-card px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
245:               {visibleBoards.length}
246:             </span>
247:           </div>
248: 
249:           {visibleBoards.length === 0 ? (
250:             <BoardEmptyState
251:               section={activeSection}
252:               canCreate={canCreateBoard}
253:               onCreate={() => openCreateBoardDialog()}
254:             />
255:           ) : viewMode === "grid" ? (
256:             <BoardGrid
257:               boards={visibleBoards}
258:               isBusy={isMutationPending}
259:               actions={boardMutationHandlers}
260:             />
261:           ) : (
262:             <BoardTable
263:               boards={visibleBoards}
264:               isBusy={isMutationPending}
265:               actions={boardMutationHandlers}
266:             />
267:           )}
268:         </main>
269:       </div>
270: 
271:       {createBoardDraft ? (
272:         <CreateBoardDialog
273:           initialTheme={createBoardDraft.theme}
274:           initialPreset={createBoardDraft.preset}
275:           isPending={isMutationPending}
276:           onClose={closeCreateBoardDialog}
277:           onSubmit={handleCreateBoard}
278:         />
279:       ) : null}
280: 
281:       {toastMessage ? (
282:         <output className="fixed bottom-5 right-5 z-50 flex items-center gap-2 border border-foreground bg-foreground px-3.5 py-2.5 text-xs font-medium text-background shadow-lg">
283:           <span className="size-1.5 bg-primary" />
284:           {toastMessage}
285:         </output>
286:       ) : null}
287:     </div>
288:   );
289: }
```

## File: src/features/workspace/components/workspace-sidebar.tsx
```typescript
  1: "use client";
  2: 
  3: import {
  4:   Add01Icon,
  5:   ArrowDown01Icon,
  6:   Clock01Icon,
  7:   Delete02Icon,
  8:   Layers01Icon,
  9:   StarIcon,
 10:   Tick02Icon,
 11:   UserGroupIcon,
 12: } from "@hugeicons/core-free-icons";
 13: import { useCallback, useRef, useState } from "react";
 14: 
 15: import { BetaBadge, FeatureGate } from "@/components/feature-gate";
 16: import { Icon, type IconType } from "@/components/ui/icons";
 17: import {
 18:   ACTIVE_BOARD_LIMIT,
 19:   KEYBOARD_FOCUS_OUTLINE,
 20: } from "@/features/workspace/lib/constants";
 21: import type {
 22:   NavSection,
 23:   WorkspaceOrganizationSummary,
 24:   WorkspaceUserSummary,
 25: } from "@/features/workspace/lib/types";
 26: import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction";
 27: import { type FeatureKey, isFeatureEnabled } from "@/lib/feature-flags";
 28: import { cn } from "@/lib/utils";
 29: 
 30: interface SidebarNavItem {
 31:   id: NavSection;
 32:   label: string;
 33:   icon: IconType;
 34:   feature: FeatureKey;
 35: }
 36: 
 37: const SIDEBAR_NAV_ITEMS: readonly SidebarNavItem[] = [
 38:   { id: "all", label: "All Boards", icon: Layers01Icon, feature: "allBoards" },
 39:   { id: "recent", label: "Recent", icon: Clock01Icon, feature: "recentBoards" },
 40:   { id: "trash", label: "Trash", icon: Delete02Icon, feature: "trashBoards" },
 41:   {
 42:     id: "shared",
 43:     label: "Shared",
 44:     icon: UserGroupIcon,
 45:     feature: "sharedBoards",
 46:   },
 47:   { id: "starred", label: "Starred", icon: StarIcon, feature: "starredBoards" },
 48: ];
 49: 
 50: const ENABLED_SIDEBAR_NAV_ITEMS = SIDEBAR_NAV_ITEMS.filter((item) =>
 51:   isFeatureEnabled(item.feature),
 52: );
 53: 
 54: function OrganizationSwitcher({
 55:   activeOrganization,
 56:   organizations,
 57:   disabled,
 58:   onSwitch,
 59: }: {
 60:   activeOrganization: WorkspaceOrganizationSummary;
 61:   organizations: readonly WorkspaceOrganizationSummary[];
 62:   disabled: boolean;
 63:   onSwitch: (organizationId: string) => void;
 64: }) {
 65:   const [isMenuOpen, setIsMenuOpen] = useState(false);
 66:   const containerRef = useRef<HTMLDivElement>(null);
 67:   const closeMenu = useCallback(() => setIsMenuOpen(false), []);
 68: 
 69:   useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu);
 70: 
 71:   const canSwitchOrganizations = organizations.length > 1 && !disabled;
 72:   const memberCountLabel =
 73:     activeOrganization.memberCount === 1 ? "member" : "members";
 74: 
 75:   return (
 76:     <div
 77:       ref={containerRef}
 78:       className="relative border-b border-sidebar-border p-3"
 79:     >
 80:       <button
 81:         type="button"
 82:         aria-expanded={isMenuOpen}
 83:         aria-haspopup="menu"
 84:         disabled={!canSwitchOrganizations}
 85:         onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
 86:         className={cn(
 87:           "flex w-full items-center justify-between px-2 py-1.5 text-left transition-colors hover:bg-sidebar-accent disabled:hover:bg-transparent",
 88:           KEYBOARD_FOCUS_OUTLINE,
 89:         )}
 90:       >
 91:         <div className="flex min-w-0 items-center gap-2.5">
 92:           <div className="flex size-7 shrink-0 items-center justify-center bg-primary text-xs font-bold text-primary-foreground">
 93:             {activeOrganization.initials}
 94:           </div>
 95:           <div className="min-w-0">
 96:             <p className="truncate text-sm font-semibold leading-tight">
 97:               {activeOrganization.name}
 98:             </p>
 99:             <p className="text-[11px] text-muted-foreground">
100:               {activeOrganization.memberCount} {memberCountLabel}
101:             </p>
102:           </div>
103:         </div>
104:         {organizations.length > 1 ? (
105:           <Icon
106:             icon={ArrowDown01Icon}
107:             size={16}
108:             strokeWidth={1.75}
109:             className="shrink-0 text-muted-foreground"
110:           />
111:         ) : null}
112:       </button>
113: 
114:       {isMenuOpen ? (
115:         <div
116:           role="menu"
117:           className="absolute left-3 right-3 top-15 z-50 border border-border bg-popover py-1 shadow-lg"
118:         >
119:           <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
120:             Switch workspace
121:           </div>
122:           {organizations.map((organization) => (
123:             <button
124:               key={organization.id}
125:               type="button"
126:               role="menuitem"
127:               onClick={() => {
128:                 closeMenu();
129:                 onSwitch(organization.id);
130:               }}
131:               className={cn(
132:                 "flex w-full items-center justify-between px-3 py-2 text-left text-xs transition-colors hover:bg-accent",
133:                 KEYBOARD_FOCUS_OUTLINE,
134:               )}
135:             >
136:               <span className="truncate font-medium">{organization.name}</span>
137:               {organization.id === activeOrganization.id ? (
138:                 <Icon
139:                   icon={Tick02Icon}
140:                   size={14}
141:                   strokeWidth={2}
142:                   className="text-primary"
143:                 />
144:               ) : null}
145:             </button>
146:           ))}
147:         </div>
148:       ) : null}
149:     </div>
150:   );
151: }
152: 
153: interface WorkspaceSidebarProps {
154:   user: WorkspaceUserSummary;
155:   activeOrganization: WorkspaceOrganizationSummary;
156:   organizations: readonly WorkspaceOrganizationSummary[];
157:   activeSection: NavSection;
158:   boardCounts: Partial<Record<NavSection, number>>;
159:   isMobileOpen: boolean;
160:   isBusy: boolean;
161:   canCreateBoard: boolean;
162:   onSelectSection: (section: NavSection) => void;
163:   onCreateBoard: () => void;
164:   onSwitchOrganization: (organizationId: string) => void;
165:   onCloseMobile: () => void;
166: }
167: 
168: export function WorkspaceSidebar({
169:   user,
170:   activeOrganization,
171:   organizations,
172:   activeSection,
173:   boardCounts,
174:   isMobileOpen,
175:   isBusy,
176:   canCreateBoard,
177:   onSelectSection,
178:   onCreateBoard,
179:   onSwitchOrganization,
180:   onCloseMobile,
181: }: WorkspaceSidebarProps) {
182:   const activeBoardsUsed = boardCounts.all ?? 0;
183:   const quotaPercentage = Math.min(
184:     100,
185:     (activeBoardsUsed / ACTIVE_BOARD_LIMIT) * 100,
186:   );
187: 
188:   return (
189:     <>
190:       {isMobileOpen ? (
191:         <button
192:           type="button"
193:           aria-label="Close navigation menu"
194:           onClick={onCloseMobile}
195:           className={cn(
196:             "fixed inset-0 z-30 bg-foreground/30 lg:hidden",
197:             KEYBOARD_FOCUS_OUTLINE,
198:           )}
199:         />
200:       ) : null}
201: 
202:       <aside
203:         className={cn(
204:           "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform duration-200 lg:static lg:translate-x-0",
205:           isMobileOpen ? "translate-x-0" : "-translate-x-full",
206:         )}
207:       >
208:         <OrganizationSwitcher
209:           activeOrganization={activeOrganization}
210:           organizations={organizations}
211:           disabled={isBusy}
212:           onSwitch={onSwitchOrganization}
213:         />
214: 
215:         <div className="p-3">
216:           <button
217:             type="button"
218:             disabled={!canCreateBoard || isBusy}
219:             title={canCreateBoard ? undefined : "Board limit reached"}
220:             onClick={onCreateBoard}
221:             className={cn(
222:               "flex w-full items-center justify-center gap-2 bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
223:               KEYBOARD_FOCUS_OUTLINE,
224:             )}
225:           >
226:             <Icon icon={Add01Icon} size={16} strokeWidth={2} />
227:             New Sketchboard
228:           </button>
229:         </div>
230: 
231:         <nav
232:           aria-label="Workspace navigation"
233:           className="flex-1 overflow-y-auto px-3 pb-4"
234:         >
235:           <div className="space-y-0.5">
236:             {ENABLED_SIDEBAR_NAV_ITEMS.map((item) => {
237:               const isSelected = activeSection === item.id;
238:               const sectionCount = boardCounts[item.id];
239: 
240:               return (
241:                 <button
242:                   key={item.id}
243:                   type="button"
244:                   aria-current={isSelected ? "page" : undefined}
245:                   onClick={() => onSelectSection(item.id)}
246:                   className={cn(
247:                     "flex w-full items-center justify-between px-2.5 py-2 text-xs font-medium transition-colors",
248:                     isSelected
249:                       ? "bg-sidebar-primary text-sidebar-primary-foreground"
250:                       : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
251:                     KEYBOARD_FOCUS_OUTLINE,
252:                   )}
253:                 >
254:                   <span className="flex items-center gap-2.5">
255:                     <Icon icon={item.icon} size={16} strokeWidth={1.75} />
256:                     {item.label}
257:                   </span>
258:                   {sectionCount === undefined ? (
259:                     <BetaBadge feature={item.feature} />
260:                   ) : (
261:                     <span className="text-[11px] tabular-nums opacity-75">
262:                       {sectionCount}
263:                     </span>
264:                   )}
265:                 </button>
266:               );
267:             })}
268:           </div>
269: 
270:           <FeatureGate feature="boardCollections">
271:             <div className="mt-6 border border-dashed border-border p-2.5">
272:               <div className="flex items-center justify-between">
273:                 <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
274:                   Collections
275:                 </span>
276:                 <BetaBadge feature="boardCollections" />
277:               </div>
278:               <p className="mt-1.5 text-[11px] text-muted-foreground">
279:                 Beta feature. Not available in production.
280:               </p>
281:             </div>
282:           </FeatureGate>
283:         </nav>
284: 
285:         <div className="border-t border-sidebar-border p-3">
286:           <div className="mb-3 border border-border bg-paper p-2.5">
287:             <div className="mb-1.5 flex items-center justify-between text-[11px]">
288:               <span className="font-medium">Workspace Boards</span>
289:               <span className="tabular-nums text-muted-foreground">
290:                 {activeBoardsUsed} / {ACTIVE_BOARD_LIMIT}
291:               </span>
292:             </div>
293:             <div className="h-1.5 w-full bg-border">
294:               <div
295:                 className="h-full bg-foreground transition-all"
296:                 style={{ width: `${quotaPercentage}%` }}
297:               />
298:             </div>
299:           </div>
300: 
301:           <div className="flex items-center justify-between px-1">
302:             <div className="flex min-w-0 items-center gap-2.5">
303:               <div className="flex size-7 shrink-0 items-center justify-center bg-foreground text-[11px] font-semibold text-background">
304:                 {user.initials}
305:               </div>
306:               <div className="min-w-0">
307:                 <p className="truncate text-xs font-medium leading-tight">
308:                   {user.name}
309:                 </p>
310:                 <p className="text-[11px] text-muted-foreground">
311:                   {user.roleLabel}
312:                 </p>
313:               </div>
314:             </div>
315:             <span
316:               className="size-2 shrink-0 rounded-full bg-emerald-600"
317:               title="Connected"
318:             />
319:           </div>
320:         </div>
321:       </aside>
322:     </>
323:   );
324: }
```

## File: src/features/workspace/lib/board-selectors.ts
```typescript
 1: import { RECENT_BOARDS_LIMIT } from "@/features/workspace/lib/constants";
 2: import type {
 3:   NavSection,
 4:   SortOption,
 5:   WorkspaceBoardSummary,
 6: } from "@/features/workspace/lib/types";
 7: 
 8: const BOARD_NAME_COLLATOR = new Intl.Collator(undefined, {
 9:   sensitivity: "base",
10: });
11: 
12: export function countBoardsBySection(
13:   boards: readonly WorkspaceBoardSummary[],
14: ): Partial<Record<NavSection, number>> {
15:   let activeBoardCount = 0;
16: 
17:   for (const board of boards) {
18:     if (board.deletedAt === null) {
19:       activeBoardCount += 1;
20:     }
21:   }
22: 
23:   return {
24:     all: activeBoardCount,
25:     recent: Math.min(RECENT_BOARDS_LIMIT, activeBoardCount),
26:     trash: boards.length - activeBoardCount,
27:   };
28: }
29: 
30: interface BoardFilterCriteria {
31:   section: NavSection;
32:   searchQuery: string;
33:   sortBy: SortOption;
34: }
35: 
36: export function filterAndSortWorkspaceBoards(
37:   boardsOrderedByUpdatedAt: readonly WorkspaceBoardSummary[],
38:   { section, searchQuery, sortBy }: BoardFilterCriteria,
39: ): WorkspaceBoardSummary[] {
40:   if (section === "shared" || section === "starred") {
41:     return [];
42:   }
43: 
44:   const shouldShowTrashedBoards = section === "trash";
45:   const normalizedNeedle = searchQuery.trim().toLowerCase();
46: 
47:   let matchingBoards = boardsOrderedByUpdatedAt.filter((board) => {
48:     const isTrashed = board.deletedAt !== null;
49:     if (isTrashed !== shouldShowTrashedBoards) {
50:       return false;
51:     }
52:     return (
53:       normalizedNeedle === "" ||
54:       board.name.toLowerCase().includes(normalizedNeedle)
55:     );
56:   });
57: 
58:   if (section === "recent" && normalizedNeedle === "") {
59:     matchingBoards = matchingBoards.slice(0, RECENT_BOARDS_LIMIT);
60:   }
61: 
62:   if (sortBy === "name") {
63:     return matchingBoards.toSorted((leftBoard, rightBoard) =>
64:       BOARD_NAME_COLLATOR.compare(leftBoard.name, rightBoard.name),
65:     );
66:   }
67: 
68:   return matchingBoards;
69: }
```

## File: src/features/workspace/lib/queries.ts
```typescript
  1: import "server-only";
  2: 
  3: import { randomUUID } from "node:crypto";
  4: 
  5: import { notFound, redirect } from "next/navigation";
  6: import { cache } from "react";
  7: import { z } from "zod";
  8: 
  9: import { getServerSession } from "@/features/auth/server/get-server-session";
 10: import {
 11:   BOARD_SLUG_MAX_LENGTH,
 12:   buildWorkspaceBoardHref,
 13: } from "@/features/workspace/lib/constants";
 14: import type {
 15:   AuthorizedWorkspaceBoard,
 16:   WorkspaceBoardSummary,
 17:   WorkspaceDashboardData,
 18: } from "@/features/workspace/lib/types";
 19: import { prisma } from "@/lib/prisma";
 20: import { extractNameInitials, generateOrganizationSlug } from "@/lib/slugify";
 21: 
 22: const WORKSPACE_BOARD_SUMMARY_SELECT = {
 23:   id: true,
 24:   slug: true,
 25:   name: true,
 26:   canvasTheme: true,
 27:   sketchPreset: true,
 28:   elementsCount: true,
 29:   deletedAt: true,
 30:   updatedAt: true,
 31: } as const;
 32: 
 33: const BOARD_SLUG_SCHEMA = z
 34:   .string()
 35:   .min(1)
 36:   .max(BOARD_SLUG_MAX_LENGTH)
 37:   .regex(/^[a-z0-9-]+$/);
 38: 
 39: export function resolveActiveOrganizationMembership<
 40:   T extends { organizationId: string },
 41: >(
 42:   memberships: readonly T[],
 43:   preferredOrganizationId: string | null | undefined,
 44: ): T | undefined {
 45:   return (
 46:     memberships.find(
 47:       (membership) => membership.organizationId === preferredOrganizationId,
 48:     ) ?? memberships[0]
 49:   );
 50: }
 51: 
 52: const getUserOrganizationMemberships = cache(async (userId: string) =>
 53:   prisma.member.findMany({
 54:     where: { userId },
 55:     orderBy: { createdAt: "asc" },
 56:     select: {
 57:       organizationId: true,
 58:       role: true,
 59:       organization: {
 60:         select: {
 61:           id: true,
 62:           name: true,
 63:           _count: { select: { members: true } },
 64:         },
 65:       },
 66:     },
 67:   }),
 68: );
 69: 
 70: async function ensureUserHasDefaultOrganization(user: {
 71:   id: string;
 72:   name: string;
 73: }) {
 74:   const firstName = user.name.trim().split(/\s+/)[0] || "Personal";
 75:   const organizationId = randomUUID();
 76: 
 77:   await prisma.organization.create({
 78:     data: {
 79:       id: organizationId,
 80:       name: `${firstName}'s Workspace`,
 81:       slug: generateOrganizationSlug(user.name, user.id),
 82:       createdAt: new Date(),
 83:       members: {
 84:         create: {
 85:           id: randomUUID(),
 86:           userId: user.id,
 87:           role: "owner",
 88:           createdAt: new Date(),
 89:         },
 90:       },
 91:     },
 92:   });
 93: 
 94:   return prisma.member.findMany({
 95:     where: { userId: user.id },
 96:     orderBy: { createdAt: "asc" },
 97:     select: {
 98:       organizationId: true,
 99:       role: true,
100:       organization: {
101:         select: {
102:           id: true,
103:           name: true,
104:           _count: { select: { members: true } },
105:         },
106:       },
107:     },
108:   });
109: }
110: 
111: async function fetchOrganizationBoards(
112:   organizationId: string,
113: ): Promise<WorkspaceBoardSummary[]> {
114:   const boards = await prisma.workspace.findMany({
115:     where: { organizationId },
116:     orderBy: { updatedAt: "desc" },
117:     select: WORKSPACE_BOARD_SUMMARY_SELECT,
118:   });
119: 
120:   return boards.map((board) => ({
121:     ...board,
122:     deletedAt: board.deletedAt?.toISOString() ?? null,
123:     updatedAt: board.updatedAt.toISOString(),
124:   }));
125: }
126: 
127: export async function getWorkspaceDashboardData(): Promise<WorkspaceDashboardData> {
128:   const session = await getServerSession();
129:   if (!session) {
130:     redirect("/auth?callbackURL=%2Fworkspace");
131:   }
132: 
133:   const preferredOrganizationId = session.session.activeOrganizationId;
134: 
135:   const [initialMemberships, speculativeBoards] = await Promise.all([
136:     getUserOrganizationMemberships(session.user.id),
137:     preferredOrganizationId
138:       ? fetchOrganizationBoards(preferredOrganizationId)
139:       : Promise.resolve<WorkspaceBoardSummary[] | null>(null),
140:   ]);
141: 
142:   const memberships =
143:     initialMemberships.length > 0
144:       ? initialMemberships
145:       : await ensureUserHasDefaultOrganization(session.user);
146: 
147:   const activeMembership = resolveActiveOrganizationMembership(
148:     memberships,
149:     preferredOrganizationId,
150:   );
151:   if (!activeMembership) {
152:     notFound();
153:   }
154: 
155:   const canReuseSpeculativeBoards =
156:     speculativeBoards !== null &&
157:     activeMembership.organizationId === preferredOrganizationId;
158: 
159:   const boards = canReuseSpeculativeBoards
160:     ? speculativeBoards
161:     : await fetchOrganizationBoards(activeMembership.organizationId);
162: 
163:   return {
164:     user: {
165:       name: session.user.name,
166:       initials: extractNameInitials(session.user.name),
167:       roleLabel:
168:         activeMembership.role === "owner" ? "Workspace Owner" : "Member",
169:     },
170:     activeOrganizationId: activeMembership.organizationId,
171:     organizations: memberships.map(({ organization }) => ({
172:       id: organization.id,
173:       name: organization.name,
174:       initials: extractNameInitials(organization.name),
175:       memberCount: organization._count.members,
176:     })),
177:     boards,
178:   };
179: }
180: 
181: export const getAuthorizedWorkspaceBoardBySlug = cache(
182:   async (rawBoardSlug: string): Promise<AuthorizedWorkspaceBoard> => {
183:     const parsedSlug = BOARD_SLUG_SCHEMA.safeParse(rawBoardSlug);
184:     if (!parsedSlug.success) {
185:       notFound();
186:     }
187: 
188:     const session = await getServerSession();
189:     if (!session) {
190:       const returnPath = encodeURIComponent(
191:         buildWorkspaceBoardHref(parsedSlug.data),
192:       );
193:       redirect(`/auth?callbackURL=${returnPath}`);
194:     }
195: 
196:     const authorizedBoard = await prisma.workspace.findFirst({
197:       where: {
198:         slug: parsedSlug.data,
199:         organization: {
200:           members: {
201:             some: { userId: session.user.id },
202:           },
203:         },
204:       },
205:       select: {
206:         id: true,
207:         slug: true,
208:         name: true,
209:         organizationId: true,
210:         canvasTheme: true,
211:         sketchPreset: true,
212:         elementsCount: true,
213:         deletedAt: true,
214:         updatedAt: true,
215:         organization: {
216:           select: {
217:             name: true,
218:           },
219:         },
220:         scene: {
221:           select: {
222:             elements: true,
223:             settings: true,
224:             version: true,
225:             updatedAt: true,
226:           },
227:         },
228:       },
229:     });
230: 
231:     if (!authorizedBoard) {
232:       notFound();
233:     }
234: 
235:     const boardUpdatedAtIso = authorizedBoard.updatedAt.toISOString();
236: 
237:     return {
238:       id: authorizedBoard.id,
239:       slug: authorizedBoard.slug,
240:       name: authorizedBoard.name,
241:       organizationId: authorizedBoard.organizationId,
242:       organizationName: authorizedBoard.organization.name,
243:       canvasTheme: authorizedBoard.canvasTheme,
244:       sketchPreset: authorizedBoard.sketchPreset,
245:       elementsCount: authorizedBoard.elementsCount,
246:       deletedAt: authorizedBoard.deletedAt?.toISOString() ?? null,
247:       updatedAt: boardUpdatedAtIso,
248:       scene: authorizedBoard.scene
249:         ? {
250:             elements: authorizedBoard.scene.elements,
251:             settings: authorizedBoard.scene.settings,
252:             version: authorizedBoard.scene.version,
253:             updatedAt: authorizedBoard.scene.updatedAt.toISOString(),
254:           }
255:         : {
256:             elements: [],
257:             settings: { theme: authorizedBoard.canvasTheme },
258:             version: 1,
259:             updatedAt: boardUpdatedAtIso,
260:           },
261:     };
262:   },
263: );
```

## File: src/lib/slugify.ts
```typescript
 1: import { randomBytes } from "node:crypto";
 2: 
 3: function normalizeSlugSegment(rawValue: string, maxLength: number): string {
 4:   return rawValue
 5:     .toLowerCase()
 6:     .replace(/[^a-z0-9]+/g, "-")
 7:     .replace(/^-|-$/g, "")
 8:     .slice(0, maxLength);
 9: }
10: 
11: export function generateBoardSlug(boardName: string): string {
12:   const normalizedPrefix = normalizeSlugSegment(boardName, 32) || "board";
13:   const randomSuffix = randomBytes(4).toString("hex");
14:   return `${normalizedPrefix}-${randomSuffix}`;
15: }
16: 
17: export function generateOrganizationSlug(
18:   ownerName: string,
19:   userId: string,
20: ): string {
21:   const normalizedPrefix = normalizeSlugSegment(ownerName, 24) || "workspace";
22:   const userSuffix = userId.slice(0, 6).toLowerCase();
23:   return `${normalizedPrefix}-${userSuffix}`;
24: }
25: 
26: export function extractNameInitials(displayName: string): string {
27:   const words = displayName.trim().split(/\s+/).filter(Boolean);
28:   const firstWord = words[0] ?? "";
29:   const secondWord = words[1] ?? "";
30: 
31:   if (secondWord) {
32:     return `${firstWord.charAt(0)}${secondWord.charAt(0)}`.toUpperCase();
33:   }
34: 
35:   return firstWord.slice(0, 2).toUpperCase() || "SB";
36: }
```

## File: biome.json
```json
 1: {
 2:   "$schema": "https://biomejs.dev/schemas/2.4.2/schema.json",
 3:   "vcs": {
 4:     "enabled": true,
 5:     "clientKind": "git",
 6:     "useIgnoreFile": true
 7:   },
 8:   "files": {
 9:     "ignoreUnknown": true,
10:     "includes": [
11:       "**",
12:       "!node_modules",
13:       "!.next",
14:       "!dist",
15:       "!build",
16:       "!**/dist",
17:       "!**/build",
18:       "!**/.next",
19:       "!**/src/generated",
20:       "!context"
21:     ]
22:   },
23:   "formatter": {
24:     "enabled": true,
25:     "indentStyle": "space",
26:     "indentWidth": 2,
27:     "lineWidth": 80,
28:     "lineEnding": "lf"
29:   },
30:   "javascript": {
31:     "formatter": {
32:       "quoteStyle": "double",
33:       "semicolons": "asNeeded",
34:       "trailingCommas": "es5"
35:     }
36:   },
37:   "css": {
38:     "parser": {
39:       "tailwindDirectives": true
40:     }
41:   },
42:   "linter": {
43:     "enabled": true,
44:     "rules": {
45:       "recommended": true,
46:       "correctness": {
47:         "noUnusedImports": "error",
48:         "noUnusedVariables": "error"
49:       },
50:       "style": {
51:         "useImportType": "error"
52:       },
53:       "suspicious": {
54:         "noExplicitAny": "error"
55:       }
56:     },
57:     "domains": {
58:       "next": "recommended",
59:       "react": "recommended"
60:     }
61:   },
62:   "assist": {
63:     "enabled": true,
64:     "actions": {
65:       "source": {
66:         "organizeImports": {
67:           "level": "on",
68:           "options": {
69:             "groups": [
70:               ":NODE:",
71:               ":BLANK_LINE:",
72:               ":PACKAGE:",
73:               ":BLANK_LINE:",
74:               ":ALIAS:",
75:               ":BLANK_LINE:",
76:               ":PATH:"
77:             ]
78:           }
79:         }
80:       }
81:     }
82:   }
83: }
```

## File: pnpm-workspace.yaml
```yaml
1: allowBuilds:
2:   '@prisma/engines': true
3:   '@swc/core': true
4:   esbuild: true
5:   prisma: true
6:   sharp: false
7:   unrs-resolver: false
8: minimumReleaseAgeExclude:
9:   - axis-logger@1.0.0
```

## File: prisma/schema.prisma
```prisma
  1: generator client {
  2:   provider = "prisma-client"
  3:   output   = "../src/generated"
  4: }
  5: 
  6: datasource db {
  7:   provider = "postgresql"
  8: }
  9: 
 10: enum CanvasTheme {
 11:   DOT
 12:   GRID
 13:   PLAIN
 14:   CHALKBOARD
 15: }
 16: 
 17: enum SketchPreset {
 18:   BLANK
 19:   ARCHITECTURE
 20:   WIREFRAME
 21:   FLOWCHART
 22:   MINDMAP
 23: }
 24: 
 25: model User {
 26:   id                String       @id
 27:   name              String
 28:   email             String
 29:   emailVerified     Boolean      @default(false)
 30:   image             String?
 31:   createdAt         DateTime     @default(now())
 32:   updatedAt         DateTime     @updatedAt
 33:   sessions          Session[]
 34:   accounts          Account[]
 35:   members           Member[]
 36:   invitations       Invitation[]
 37:   createdWorkspaces Workspace[]  @relation("WorkspaceCreator")
 38: 
 39:   @@unique([email])
 40:   @@map("user")
 41: }
 42: 
 43: model Session {
 44:   id                   String   @id
 45:   expiresAt            DateTime
 46:   token                String
 47:   createdAt            DateTime @default(now())
 48:   updatedAt            DateTime @updatedAt
 49:   ipAddress            String?
 50:   userAgent            String?
 51:   userId               String
 52:   user                 User     @relation(fields: [userId], references: [id], onDelete: Cascade)
 53:   activeOrganizationId String?
 54: 
 55:   @@unique([token])
 56:   @@index([userId])
 57:   @@map("session")
 58: }
 59: 
 60: model Account {
 61:   id                    String    @id
 62:   accountId             String
 63:   providerId            String
 64:   userId                String
 65:   user                  User      @relation(fields: [userId], references: [id], onDelete: Cascade)
 66:   accessToken           String?
 67:   refreshToken          String?
 68:   idToken               String?
 69:   accessTokenExpiresAt  DateTime?
 70:   refreshTokenExpiresAt DateTime?
 71:   scope                 String?
 72:   password              String?
 73:   createdAt             DateTime  @default(now())
 74:   updatedAt             DateTime  @updatedAt
 75: 
 76:   @@index([userId])
 77:   @@map("account")
 78: }
 79: 
 80: model Verification {
 81:   id         String   @id
 82:   identifier String
 83:   value      String
 84:   expiresAt  DateTime
 85:   createdAt  DateTime @default(now())
 86:   updatedAt  DateTime @updatedAt
 87: 
 88:   @@index([identifier])
 89:   @@map("verification")
 90: }
 91: 
 92: model Organization {
 93:   id          String       @id
 94:   name        String
 95:   slug        String
 96:   logo        String?
 97:   createdAt   DateTime     @default(now())
 98:   metadata    String?
 99:   members     Member[]
100:   invitations Invitation[]
101:   workspaces  Workspace[]
102: 
103:   @@unique([slug])
104:   @@map("organization")
105: }
106: 
107: model Member {
108:   id             String       @id
109:   organizationId String
110:   organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
111:   userId         String
112:   user           User         @relation(fields: [userId], references: [id], onDelete: Cascade)
113:   role           String       @default("member")
114:   createdAt      DateTime     @default(now())
115: 
116:   @@unique([organizationId, userId])
117:   @@index([organizationId])
118:   @@index([userId])
119:   @@map("member")
120: }
121: 
122: model Invitation {
123:   id             String       @id
124:   organizationId String
125:   organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
126:   email          String
127:   role           String?
128:   status         String       @default("pending")
129:   expiresAt      DateTime
130:   createdAt      DateTime     @default(now())
131:   inviterId      String
132:   user           User         @relation(fields: [inviterId], references: [id], onDelete: Cascade)
133: 
134:   @@index([organizationId])
135:   @@index([email])
136:   @@map("invitation")
137: }
138: 
139: model Workspace {
140:   id             String          @id @default(cuid())
141:   slug           String          @unique
142:   name           String
143:   organizationId String
144:   organization   Organization    @relation(fields: [organizationId], references: [id], onDelete: Cascade)
145:   createdById    String?
146:   createdBy      User?           @relation("WorkspaceCreator", fields: [createdById], references: [id], onDelete: SetNull)
147:   canvasTheme    CanvasTheme     @default(DOT)
148:   sketchPreset   SketchPreset    @default(BLANK)
149:   elementsCount  Int             @default(0)
150:   deletedAt      DateTime?
151:   createdAt      DateTime        @default(now())
152:   updatedAt      DateTime        @updatedAt
153:   scene          Scene?
154:   workspaceFiles WorkspaceFile[]
155: 
156:   @@index([organizationId, deletedAt, updatedAt(sort: Desc)])
157:   @@map("workspace")
158: }
159: 
160: model Scene {
161:   workspaceId String    @id
162:   workspace   Workspace @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
163:   elements    Json      @default("[]")
164:   settings    Json      @default("{}")
165:   version     Int       @default(1)
166:   updatedAt   DateTime  @updatedAt
167: 
168:   @@map("scene")
169: }
170: 
171: model WorkspaceFile {
172:   workspaceId String
173:   workspace   Workspace @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
174:   fileId      String
175:   mimeType    String
176:   size        Int
177:   createdAt   DateTime  @default(now())
178: 
179:   @@id([workspaceId, fileId])
180:   @@map("workspace_file")
181: }
```

## File: src/app/api/auth/[...all]/route.ts
```typescript
1: import { toNextJsHandler } from "better-auth/next-js"
2: 
3: import { auth } from "@/features/auth/server/auth"
4: 
5: export const { GET, POST } = toNextJsHandler(auth)
```

## File: src/app/workspace/page.tsx
```typescript
 1: import { MaxWidthWrapper } from "@/components/max-width-wrapper"
 2: import { WorkspaceShell } from "@/features/workspace/components/workspace-shell"
 3: import { getWorkspaceDashboardData } from "@/features/workspace/lib/queries"
 4: 
 5: export default async function WorkspacePage() {
 6:   const data = await getWorkspaceDashboardData()
 7: 
 8:   return (
 9:     <MaxWidthWrapper>
10:       <WorkspaceShell data={data} />
11:     </MaxWidthWrapper>
12:   )
13: }
```

## File: src/components/theme-provider-wrapper.tsx
```typescript
 1: "use client"
 2: 
 3: import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"
 4: import * as React from "react"
 5: 
 6: const THEME_HOTKEY = "m"
 7: 
 8: function isEditableTarget(target: EventTarget | null): boolean {
 9:   if (!(target instanceof HTMLElement)) return false
10: 
11:   return (
12:     target.isContentEditable ||
13:     target.closest(
14:       'input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="textbox"]'
15:     ) !== null
16:   )
17: }
18: 
19: function ThemeHotkey() {
20:   const { resolvedTheme, setTheme } = useTheme()
21: 
22:   const resolvedThemeRef = React.useRef(resolvedTheme)
23: 
24:   React.useEffect(() => {
25:     resolvedThemeRef.current = resolvedTheme
26:   }, [resolvedTheme])
27: 
28:   React.useEffect(() => {
29:     function onKeyDown(event: KeyboardEvent) {
30:       if (event.repeat || event.isComposing) return
31:       if (event.metaKey || event.ctrlKey || event.altKey) return
32:       if (event.key.toLowerCase() !== THEME_HOTKEY) return
33:       if (isEditableTarget(event.target)) return
34: 
35:       const current = resolvedThemeRef.current
36:       if (!current) return
37: 
38:       setTheme(current === "dark" ? "light" : "dark")
39:     }
40: 
41:     window.addEventListener("keydown", onKeyDown, { capture: true })
42:     return () => {
43:       window.removeEventListener("keydown", onKeyDown, { capture: true })
44:     }
45:   }, [setTheme])
46: 
47:   return null
48: }
49: 
50: export function ThemeProviderWrapper({
51:   children,
52:   ...props
53: }: React.ComponentProps<typeof NextThemesProvider>) {
54:   return (
55:     <NextThemesProvider
56:       attribute="class"
57:       defaultTheme="system"
58:       enableSystem
59:       disableTransitionOnChange
60:       {...props}
61:     >
62:       <ThemeHotkey />
63:       {children}
64:     </NextThemesProvider>
65:   )
66: }
```

## File: src/features/workspace/actions/board-action.ts
```typescript
  1: "use server";
  2: 
  3: import { revalidatePath } from "next/cache";
  4: import { z } from "zod";
  5: 
  6: import { getServerSession } from "@/features/auth/server/get-server-session";
  7: import {
  8:   ACTIVE_BOARD_LIMIT,
  9:   BOARD_NAME_MAX_LENGTH,
 10:   DEFAULT_BOARD_NAME,
 11:   WORKSPACE_ROOT_PATH,
 12: } from "@/features/workspace/lib/constants";
 13: import { resolveActiveOrganizationMembership } from "@/features/workspace/lib/queries";
 14: import type {
 15:   BoardReference,
 16:   CreateBoardInput,
 17:   ServerActionResult,
 18: } from "@/features/workspace/lib/types";
 19: import { CanvasTheme, Prisma, SketchPreset } from "@/generated/client";
 20: import {
 21:   assertFeatureEnabled,
 22:   FeatureDisabledError,
 23: } from "@/lib/feature-flags";
 24: import { prisma } from "@/lib/prisma";
 25: import { generateBoardSlug } from "@/lib/slugify";
 26: 
 27: const CREATE_BOARD_INPUT_SCHEMA = z.object({
 28:   name: z
 29:     .string()
 30:     .trim()
 31:     .max(BOARD_NAME_MAX_LENGTH)
 32:     .optional()
 33:     .transform((rawName) => rawName || DEFAULT_BOARD_NAME),
 34:   canvasTheme: z.enum(CanvasTheme).default(CanvasTheme.DOT),
 35:   sketchPreset: z.enum(SketchPreset).default(SketchPreset.BLANK),
 36: });
 37: 
 38: const BOARD_ID_SCHEMA = z.string().min(1).max(128);
 39: const BOARD_REFERENCE_SELECT = { id: true, slug: true, name: true } as const;
 40: const MAX_SLUG_GENERATION_ATTEMPTS = 3;
 41: 
 42: class WorkspaceBoardActionError extends Error {}
 43: 
 44: async function executeAuthorizedBoardAction<T>(
 45:   operation: () => Promise<T>,
 46: ): Promise<ServerActionResult<T>> {
 47:   try {
 48:     return { ok: true, data: await operation() };
 49:   } catch (error: unknown) {
 50:     if (error instanceof WorkspaceBoardActionError) {
 51:       return { ok: false, error: error.message };
 52:     }
 53:     if (error instanceof FeatureDisabledError) {
 54:       return { ok: false, error: "This feature is not available yet." };
 55:     }
 56:     if (error instanceof z.ZodError) {
 57:       return { ok: false, error: "Those board details are invalid." };
 58:     }
 59: 
 60:     console.error("[workspace] board action failed", error);
 61:     return { ok: false, error: "Something went wrong. Please try again." };
 62:   }
 63: }
 64: 
 65: async function requireAuthenticatedOrganizationContext() {
 66:   const session = await getServerSession();
 67:   if (!session) {
 68:     throw new WorkspaceBoardActionError(
 69:       "Your session expired. Please sign in again.",
 70:     );
 71:   }
 72: 
 73:   const memberships = await prisma.member.findMany({
 74:     where: { userId: session.user.id },
 75:     orderBy: { createdAt: "asc" },
 76:     select: { organizationId: true },
 77:   });
 78: 
 79:   const activeMembership = resolveActiveOrganizationMembership(
 80:     memberships,
 81:     session.session.activeOrganizationId,
 82:   );
 83:   if (!activeMembership) {
 84:     throw new WorkspaceBoardActionError("No active workspace found.");
 85:   }
 86: 
 87:   return {
 88:     userId: session.user.id,
 89:     organizationId: activeMembership.organizationId,
 90:   };
 91: }
 92: 
 93: async function assertOrganizationWithinActiveBoardLimit(
 94:   transactionClient: Prisma.TransactionClient,
 95:   organizationId: string,
 96: ): Promise<void> {
 97:   const activeBoardCount = await transactionClient.workspace.count({
 98:     where: { organizationId, deletedAt: null },
 99:   });
100: 
101:   if (activeBoardCount >= ACTIVE_BOARD_LIMIT) {
102:     throw new WorkspaceBoardActionError(
103:       `Board limit reached (${ACTIVE_BOARD_LIMIT}). Move a board to trash to free a slot.`,
104:     );
105:   }
106: }
107: 
108: function isUniqueConstraintViolation(error: unknown): boolean {
109:   return (
110:     error instanceof Prisma.PrismaClientKnownRequestError &&
111:     error.code === "P2002"
112:   );
113: }
114: 
115: export async function createWorkspaceBoardAction(
116:   input: CreateBoardInput,
117: ): Promise<ServerActionResult<BoardReference>> {
118:   return executeAuthorizedBoardAction(async () => {
119:     const { userId, organizationId } =
120:       await requireAuthenticatedOrganizationContext();
121:     const validatedInput = CREATE_BOARD_INPUT_SCHEMA.parse(input);
122: 
123:     for (
124:       let attempt = 1;
125:       attempt <= MAX_SLUG_GENERATION_ATTEMPTS;
126:       attempt += 1
127:     ) {
128:       try {
129:         const createdBoard = await prisma.$transaction(async (tx) => {
130:           await assertOrganizationWithinActiveBoardLimit(tx, organizationId);
131: 
132:           return tx.workspace.create({
133:             data: {
134:               name: validatedInput.name,
135:               slug: generateBoardSlug(validatedInput.name),
136:               organizationId,
137:               createdById: userId,
138:               canvasTheme: validatedInput.canvasTheme,
139:               sketchPreset: validatedInput.sketchPreset,
140:               scene: {
141:                 create: {
142:                   elements: [],
143:                   settings: { theme: validatedInput.canvasTheme },
144:                   version: 1,
145:                 },
146:               },
147:             },
148:             select: BOARD_REFERENCE_SELECT,
149:           });
150:         });
151: 
152:         revalidatePath(WORKSPACE_ROOT_PATH);
153:         return createdBoard;
154:       } catch (error: unknown) {
155:         if (
156:           isUniqueConstraintViolation(error) &&
157:           attempt < MAX_SLUG_GENERATION_ATTEMPTS
158:         ) {
159:           continue;
160:         }
161:         throw error;
162:       }
163:     }
164: 
165:     throw new WorkspaceBoardActionError(
166:       "Could not allocate a unique board URL. Please retry.",
167:     );
168:   });
169: }
170: 
171: export async function moveBoardToTrashOrRestoreAction(
172:   boardId: string,
173: ): Promise<ServerActionResult<{ isTrashed: boolean }>> {
174:   return executeAuthorizedBoardAction(async () => {
175:     assertFeatureEnabled("trashBoards");
176:     const { organizationId } = await requireAuthenticatedOrganizationContext();
177:     const validatedBoardId = BOARD_ID_SCHEMA.parse(boardId);
178: 
179:     const updatedState = await prisma.$transaction(async (tx) => {
180:       const targetBoard = await tx.workspace.findFirst({
181:         where: { id: validatedBoardId, organizationId },
182:         select: { id: true, deletedAt: true },
183:       });
184: 
185:       if (!targetBoard) {
186:         throw new WorkspaceBoardActionError("Board not found.");
187:       }
188: 
189:       const isRestoringFromTrash = targetBoard.deletedAt !== null;
190:       if (isRestoringFromTrash) {
191:         await assertOrganizationWithinActiveBoardLimit(tx, organizationId);
192:       }
193: 
194:       const updateResult = await tx.workspace.updateMany({
195:         where: {
196:           id: targetBoard.id,
197:           organizationId,
198:           deletedAt: targetBoard.deletedAt,
199:         },
200:         data: {
201:           deletedAt: isRestoringFromTrash ? null : new Date(),
202:         },
203:       });
204: 
205:       if (updateResult.count === 0) {
206:         throw new WorkspaceBoardActionError(
207:           "Board state changed concurrently. Refresh and try again.",
208:         );
209:       }
210: 
211:       return { isTrashed: !isRestoringFromTrash };
212:     });
213: 
214:     revalidatePath(WORKSPACE_ROOT_PATH);
215:     return updatedState;
216:   });
217: }
218: 
219: export async function permanentlyDeleteTrashedBoardAction(
220:   boardId: string,
221: ): Promise<ServerActionResult> {
222:   return executeAuthorizedBoardAction(async () => {
223:     assertFeatureEnabled("trashBoards");
224:     const { organizationId } = await requireAuthenticatedOrganizationContext();
225:     const validatedBoardId = BOARD_ID_SCHEMA.parse(boardId);
226: 
227:     const deletionResult = await prisma.workspace.deleteMany({
228:       where: {
229:         id: validatedBoardId,
230:         organizationId,
231:         deletedAt: { not: null },
232:       },
233:     });
234: 
235:     if (deletionResult.count === 0) {
236:       throw new WorkspaceBoardActionError("Board not found in trash.");
237:     }
238: 
239:     revalidatePath(WORKSPACE_ROOT_PATH);
240:     return undefined;
241:   });
242: }
```

## File: src/env.config.ts
```typescript
 1: import { createEnv } from "@t3-oss/env-nextjs"
 2: import { z } from "zod"
 3: 
 4: export const env = createEnv({
 5:   server: {
 6:     DATABASE_URL: z.url({
 7:       protocol: /^postgres(ql)?$/,
 8:       error: "DATABASE_URL must be a valid PostgreSQL connection URL",
 9:     }),
10:     BETTER_AUTH_SECRET: z
11:       .string()
12:       .min(32, "BETTER_AUTH_SECRET must be at least 32 characters"),
13:     BETTER_AUTH_URL: z.url("BETTER_AUTH_URL must be a valid URL"),
14:     GITHUB_CLIENT_ID: z.string().min(1),
15:     GITHUB_CLIENT_SECRET: z.string().min(1),
16:     GOOGLE_CLIENT_ID: z.string().min(1),
17:     GOOGLE_CLIENT_SECRET: z.string().min(1),
18:     SUPABASE_URL: z.url("SUPABASE_URL must be a valid URL"),
19:     SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
20:     SUPABASE_STORAGE_BUCKET: z.string().min(1).default("workspace-files"),
21:   },
22: 
23:   client: {
24:     NEXT_PUBLIC_APP_URL: z.url().optional(),
25:   },
26: 
27:   shared: {
28:     NODE_ENV: z
29:       .enum(["development", "test", "production"])
30:       .default("development"),
31:   },
32: 
33:   experimental__runtimeEnv: {
34:     NODE_ENV: process.env.NODE_ENV,
35:     NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
36:   },
37: 
38:   emptyStringAsUndefined: true,
39: 
40:   skipValidation:
41:     process.env.SKIP_ENV_VALIDATION === "true" ||
42:     process.env.SKIP_ENV_VALIDATION === "1",
43: })
```

## File: .gitignore
```
 1: # See https://help.github.com/articles/ignoring-files/ for more about ignoring files.
 2: 
 3: # dependencies
 4: /node_modules
 5: /.pnp
 6: .pnp.*
 7: .yarn/*
 8: !.yarn/patches
 9: !.yarn/plugins
10: !.yarn/releases
11: !.yarn/versions
12: 
13: # testing
14: /coverage
15: 
16: # next.js
17: /.next/
18: /out/
19: 
20: # production
21: /build
22: 
23: # misc
24: .DS_Store
25: *.pem
26: 
27: # debug
28: npm-debug.log*
29: yarn-debug.log*
30: yarn-error.log*
31: .pnpm-debug.log*
32: 
33: # env files (can opt-in for committing if needed)
34: .env*
35: 
36: # vercel
37: .vercel
38: 
39: # typescript
40: *.tsbuildinfo
41: next-env.d.ts
42: 
43: # custom files and folders
44: context
45: dump
46: docs
47: todo.md
48: generated
49: public/fonts
```

## File: prisma.config.ts
```typescript
 1: import "dotenv/config"
 2: 
 3: import { defineConfig } from "prisma/config"
 4: 
 5: export default defineConfig({
 6:   schema: "prisma/schema.prisma",
 7:   migrations: {
 8:     path: "prisma/migrations",
 9:   },
10:   datasource: {
11:     url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
12:   },
13: })
```

## File: tsconfig.json
```json
 1: {
 2:   "compilerOptions": {
 3:     "target": "ES2017",
 4:     "lib": ["dom", "dom.iterable", "esnext"],
 5:     "allowJs": true,
 6:     "skipLibCheck": true,
 7:     "strict": true,
 8:     "noUncheckedIndexedAccess": true,
 9:     "noImplicitOverride": true,
10:     "noFallthroughCasesInSwitch": true,
11:     "forceConsistentCasingInFileNames": true,
12:     "noEmit": true,
13:     "esModuleInterop": true,
14:     "module": "esnext",
15:     "moduleResolution": "bundler",
16:     "resolveJsonModule": true,
17:     "isolatedModules": true,
18:     "jsx": "react-jsx",
19:     "incremental": true,
20:     "plugins": [
21:       {
22:         "name": "next"
23:       }
24:     ],
25:     "paths": {
26:       "@/*": ["./src/*"]
27:     }
28:   },
29:   "include": [
30:     "next-env.d.ts",
31:     "**/*.ts",
32:     "**/*.tsx",
33:     ".next/types/**/*.ts",
34:     ".next/dev/types/**/*.ts",
35:     "**/*.mts"
36:   ],
37:   "exclude": ["node_modules", ".next", "dump"]
38: }
```

## File: src/features/auth/server/auth.ts
```typescript
 1: import "server-only";
 2: 
 3: import { randomUUID } from "node:crypto";
 4: 
 5: import { betterAuth } from "better-auth";
 6: import { prismaAdapter } from "better-auth/adapters/prisma";
 7: import { nextCookies } from "better-auth/next-js";
 8: import { organization } from "better-auth/plugins";
 9: 
10: import { env } from "@/env.config";
11: import { isFeatureEnabled } from "@/lib/feature-flags";
12: import { prisma } from "@/lib/prisma";
13: import { generateOrganizationSlug } from "@/lib/slugify";
14: 
15: function buildPersonalWorkspaceName(userDisplayName: string): string {
16:   const firstName = userDisplayName.trim().split(/\s+/)[0] || "Personal";
17:   return `${firstName}'s Workspace`;
18: }
19: 
20: export const auth = betterAuth({
21:   secret: env.BETTER_AUTH_SECRET,
22:   baseURL: env.BETTER_AUTH_URL,
23:   database: prismaAdapter(prisma, { provider: "postgresql" }),
24:   emailAndPassword: { enabled: false },
25:   socialProviders: {
26:     github: {
27:       clientId: env.GITHUB_CLIENT_ID,
28:       clientSecret: env.GITHUB_CLIENT_SECRET,
29:     },
30:     google: {
31:       clientId: env.GOOGLE_CLIENT_ID,
32:       clientSecret: env.GOOGLE_CLIENT_SECRET,
33:     },
34:   },
35:   databaseHooks: {
36:     user: {
37:       create: {
38:         after: async (user) => {
39:           const organizationId = randomUUID();
40:           await prisma.organization.create({
41:             data: {
42:               id: organizationId,
43:               name: buildPersonalWorkspaceName(user.name),
44:               slug: generateOrganizationSlug(user.name, user.id),
45:               createdAt: new Date(),
46:               members: {
47:                 create: {
48:                   id: randomUUID(),
49:                   userId: user.id,
50:                   role: "owner",
51:                   createdAt: new Date(),
52:                 },
53:               },
54:             },
55:           });
56:         },
57:       },
58:     },
59:     session: {
60:       create: {
61:         before: async (session) => {
62:           if (session.activeOrganizationId) {
63:             return { data: session };
64:           }
65: 
66:           const firstMembership = await prisma.member.findFirst({
67:             where: { userId: session.userId },
68:             orderBy: { createdAt: "asc" },
69:             select: { organizationId: true },
70:           });
71: 
72:           return {
73:             data: {
74:               ...session,
75:               activeOrganizationId: firstMembership?.organizationId ?? null,
76:             },
77:           };
78:         },
79:       },
80:     },
81:   },
82:   plugins: [
83:     organization({
84:       allowUserToCreateOrganization: isFeatureEnabled("organizationCreation"),
85:     }),
86:     nextCookies(),
87:   ],
88: });
```

## File: src/lib/fonts.ts
```typescript
 1: import localFont from "next/font/local"
 2: 
 3: const inter = localFont({
 4:   src: [
 5:     {
 6:       path: "../fonts/inter.woff2",
 7:       weight: "100 900",
 8:       style: "normal",
 9:     },
10:   ],
11:   variable: "--font-inter",
12:   display: "swap",
13: })
14: 
15: const mono = localFont({
16:   src: [
17:     {
18:       path: "../fonts/mono-light.woff2",
19:       weight: "300",
20:       style: "normal",
21:     },
22:     {
23:       path: "../fonts/mono-regular.woff2",
24:       weight: "400",
25:       style: "normal",
26:     },
27:   ],
28:   variable: "--font-mono-local",
29:   display: "swap",
30: })
31: 
32: export const fontVariables = `${inter.variable} ${mono.variable}`
```

## File: src/lib/utils.ts
```typescript
1: export { cn } from "cn"
2: 
3: export const IS_PRODUCTION = process.env.NODE_ENV === "production"
```

## File: src/styles/globals.css
```css
  1: @import "tailwindcss";
  2: @import "tw-animate-css";
  3: @import "shadcn/tailwind.css";
  4: 
  5: @custom-variant dark (&:is(.dark *));
  6: 
  7: @theme inline {
  8:   --color-background: var(--background);
  9:   --color-foreground: var(--foreground);
 10:   --font-sans: var(--font-inter);
 11:   --font-mono: var(--font-mono-local);
 12: 
 13:   /* Custom Sketchboard surface tokens */
 14:   --color-paper: var(--paper);
 15:   --color-chalkboard: var(--chalkboard);
 16:   --color-chalkboard-foreground: var(--chalkboard-foreground);
 17: 
 18:   /* Sidebar */
 19:   --color-sidebar-ring: var(--sidebar-ring);
 20:   --color-sidebar-border: var(--sidebar-border);
 21:   --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
 22:   --color-sidebar-accent: var(--sidebar-accent);
 23:   --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
 24:   --color-sidebar-primary: var(--sidebar-primary);
 25:   --color-sidebar-foreground: var(--sidebar-foreground);
 26:   --color-sidebar: var(--sidebar);
 27: 
 28:   /* Categorical / Collection accents */
 29:   --color-chart-5: var(--chart-5);
 30:   --color-chart-4: var(--chart-4);
 31:   --color-chart-3: var(--chart-3);
 32:   --color-chart-2: var(--chart-2);
 33:   --color-chart-1: var(--chart-1);
 34: 
 35:   /* Core semantic tokens */
 36:   --color-ring: var(--ring);
 37:   --color-input: var(--input);
 38:   --color-border: var(--border);
 39:   --color-destructive: var(--destructive);
 40:   --color-accent-foreground: var(--accent-foreground);
 41:   --color-accent: var(--accent);
 42:   --color-muted-foreground: var(--muted-foreground);
 43:   --color-muted: var(--muted);
 44:   --color-secondary-foreground: var(--secondary-foreground);
 45:   --color-secondary: var(--secondary);
 46:   --color-primary-foreground: var(--primary-foreground);
 47:   --color-primary: var(--primary);
 48:   --color-popover-foreground: var(--popover-foreground);
 49:   --color-popover: var(--popover);
 50:   --color-card-foreground: var(--card-foreground);
 51:   --color-card: var(--card);
 52: 
 53:   /* Sharp architectural geometry (0rem cascades across all scales) */
 54:   --radius-sm: calc(var(--radius) * 0.6);
 55:   --radius-md: calc(var(--radius) * 0.8);
 56:   --radius-lg: var(--radius);
 57:   --radius-xl: calc(var(--radius) * 1.4);
 58:   --radius-2xl: calc(var(--radius) * 1.8);
 59:   --radius-3xl: calc(var(--radius) * 2.2);
 60:   --radius-4xl: calc(var(--radius) * 2.6);
 61: }
 62: 
 63: :root {
 64:   /* Surfaces */
 65:   --background: oklch(0.973 0.005 95);
 66:   /* #F7F6F3 app canvas */
 67:   --foreground: oklch(0.205 0 0);
 68:   /* #171717 neutral-900 ink */
 69:   --paper: oklch(0.982 0.005 95);
 70:   /* #FAF9F6 warm paper tint */
 71:   --chalkboard: oklch(0.328 0.036 168);
 72:   /* #1F3A32 green board */
 73:   --chalkboard-foreground: oklch(0.945 0.01 162);
 74: 
 75:   --card: oklch(1 0 0);
 76:   /* #FFFFFF pure white cards */
 77:   --card-foreground: oklch(0.205 0 0);
 78:   --popover: oklch(1 0 0);
 79:   --popover-foreground: oklch(0.205 0 0);
 80: 
 81:   /* Brand & interactive accents */
 82:   --primary: oklch(0.548 0.149 31.5);
 83:   /* #B84A39 terracotta CTA */
 84:   --primary-foreground: oklch(1 0 0);
 85:   --secondary: oklch(0.982 0.005 95);
 86:   /* #FAF9F6 subtle controls */
 87:   --secondary-foreground: oklch(0.205 0 0);
 88:   --muted: oklch(0.982 0.005 95);
 89:   /* #FAF9F6 table headers / strips */
 90:   --muted-foreground: oklch(0.556 0 0);
 91:   /* #737373 metadata ink */
 92:   --accent: oklch(0.97 0 0);
 93:   /* neutral-100 hover surface */
 94:   --accent-foreground: oklch(0.205 0 0);
 95:   --destructive: oklch(0.577 0.215 27.325);
 96: 
 97:   /* Hairlines & focus border ink */
 98:   --border: oklch(0.922 0 0);
 99:   /* neutral-200 */
100:   --input: oklch(0.87 0 0);
101:   /* neutral-300 */
102:   --ring: oklch(0.205 0 0);
103:   /* neutral-900 crisp focus border */
104: 
105:   /* Sketchboard categorical accents */
106:   --chart-1: oklch(0.548 0.149 31.5);
107:   /* #B84A39 terracotta */
108:   --chart-2: oklch(0.432 0.056 168.5);
109:   /* #2D5A4C forest */
110:   --chart-3: oklch(0.431 0.051 264.5);
111:   /* #434E6B slate */
112:   --chart-4: oklch(0.474 0.072 56.5);
113:   /* #7C5233 umber */
114:   --chart-5: oklch(0.21 0.006 285.885);
115:   /* #18181B charcoal */
116: 
117:   /* Sharp Swiss-grid edges */
118:   --radius: 0rem;
119: 
120:   /* Sidebar */
121:   --sidebar: oklch(1 0 0);
122:   /* Crisp white sidebar */
123:   --sidebar-foreground: oklch(0.205 0 0);
124:   --sidebar-primary: oklch(0.205 0 0);
125:   /* Solid ink active nav */
126:   --sidebar-primary-foreground: oklch(1 0 0);
127:   --sidebar-accent: oklch(0.97 0 0);
128:   /* Subtle hover */
129:   --sidebar-accent-foreground: oklch(0.205 0 0);
130:   --sidebar-border: oklch(0.922 0 0);
131:   --sidebar-ring: oklch(0.205 0 0);
132: }
133: 
134: .dark {
135:   --background: oklch(0.16 0.003 90);
136:   --foreground: oklch(0.96 0.003 90);
137:   --paper: oklch(0.19 0.003 90);
138:   --chalkboard: oklch(0.28 0.035 168);
139:   --chalkboard-foreground: oklch(0.945 0.01 162);
140: 
141:   --card: oklch(0.195 0.003 90);
142:   --card-foreground: oklch(0.96 0.003 90);
143:   --popover: oklch(0.195 0.003 90);
144:   --popover-foreground: oklch(0.96 0.003 90);
145: 
146:   --primary: oklch(0.61 0.155 31.5);
147:   --primary-foreground: oklch(1 0 0);
148:   --secondary: oklch(0.24 0.004 90);
149:   --secondary-foreground: oklch(0.96 0.003 90);
150:   --muted: oklch(0.23 0.004 90);
151:   --muted-foreground: oklch(0.68 0 0);
152:   --accent: oklch(0.25 0.004 90);
153:   --accent-foreground: oklch(0.96 0.003 90);
154:   --destructive: oklch(0.65 0.2 25);
155: 
156:   --border: oklch(1 0 0 / 12%);
157:   --input: oklch(1 0 0 / 18%);
158:   --ring: oklch(0.85 0 0);
159: 
160:   --chart-1: oklch(0.61 0.155 31.5);
161:   --chart-2: oklch(0.58 0.075 168.5);
162:   --chart-3: oklch(0.6 0.07 264.5);
163:   --chart-4: oklch(0.62 0.085 56.5);
164:   --chart-5: oklch(0.82 0 0);
165: 
166:   --sidebar: oklch(0.185 0.003 90);
167:   --sidebar-foreground: oklch(0.96 0.003 90);
168:   --sidebar-primary: oklch(0.96 0.003 90);
169:   --sidebar-primary-foreground: oklch(0.16 0 0);
170:   --sidebar-accent: oklch(0.24 0.004 90);
171:   --sidebar-accent-foreground: oklch(0.96 0.003 90);
172:   --sidebar-border: oklch(1 0 0 / 12%);
173:   --sidebar-ring: oklch(0.85 0 0);
174: }
175: 
176: @layer base {
177:   * {
178:     @apply border-border;
179:   }
180: 
181:   *:focus:not(:focus-visible) {
182:     outline: none;
183:   }
184: 
185:   html {
186:     @apply font-sans;
187:   }
188: 
189:   body {
190:     @apply bg-background text-foreground antialiased;
191:   }
192: }
```

## File: next.config.ts
```typescript
 1: import type { NextConfig } from "next";
 2: 
 3: import "@/env.config";
 4: 
 5: const nextConfig: NextConfig = {
 6:   experimental: {
 7:     optimizePackageImports: ["@hugeicons/core-free-icons", "@hugeicons/react"],
 8:   },
 9:   turbopack: {
10:     rules: {
11:       "*.css": {
12:         loaders: ["@tailwindcss/turbopack"],
13:         as: "*.css",
14:       },
15:     },
16:   },
17: };
18: 
19: export default nextConfig;
```

## File: src/lib/prisma.ts
```typescript
 1: import { PrismaPg } from "@prisma/adapter-pg";
 2: 
 3: import { env } from "@/env.config";
 4: import { PrismaClient } from "@/generated/client";
 5: 
 6: declare global {
 7:   var sketchspacePrismaClient: PrismaClient | undefined;
 8: }
 9: 
10: function createPrismaClient(): PrismaClient {
11:   const adapter = new PrismaPg({
12:     connectionString: env.DATABASE_URL,
13:   });
14: 
15:   return new PrismaClient({ adapter });
16: }
17: 
18: export const prisma =
19:   globalThis.sketchspacePrismaClient ?? createPrismaClient();
20: 
21: if (env.NODE_ENV !== "production") {
22:   globalThis.sketchspacePrismaClient = prisma;
23: }
```

## File: src/app/auth/page.tsx
```typescript
 1: import { redirect } from "next/navigation";
 2: 
 3: import { MaxWidthWrapper } from "@/components/max-width-wrapper";
 4: import { sanitizeRelativeRedirectPath } from "@/features/auth/actions/sign-in-with-social-provider";
 5: import { AuthContainer } from "@/features/auth/components/auth-container";
 6: import { SocialAuthButtons } from "@/features/auth/components/social-auth-buttons";
 7: import { getServerSession } from "@/features/auth/server/get-server-session";
 8: import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants";
 9: 
10: interface AuthPageProps {
11:   searchParams: Promise<{
12:     error?: string | string[];
13:     callbackURL?: string | string[];
14:   }>;
15: }
16: 
17: function takeFirstQueryValue(
18:   value: string | string[] | undefined,
19: ): string | undefined {
20:   return Array.isArray(value) ? value[0] : value;
21: }
22: 
23: export default async function AuthPage({ searchParams }: AuthPageProps) {
24:   const [session, resolvedSearchParams] = await Promise.all([
25:     getServerSession(),
26:     searchParams,
27:   ]);
28: 
29:   const safeCallbackURL = sanitizeRelativeRedirectPath(
30:     takeFirstQueryValue(resolvedSearchParams.callbackURL),
31:     WORKSPACE_ROOT_PATH,
32:   );
33: 
34:   if (session) {
35:     redirect(safeCallbackURL);
36:   }
37: 
38:   return (
39:     <MaxWidthWrapper>
40:       <AuthContainer>
41:         <SocialAuthButtons
42:           callbackURL={safeCallbackURL}
43:           hasError={Boolean(resolvedSearchParams.error)}
44:         />
45:       </AuthContainer>
46:     </MaxWidthWrapper>
47:   );
48: }
```

## File: package.json
```json
 1: {
 2:   "name": "sketchspace",
 3:   "version": "0.1.0",
 4:   "private": true,
 5:   "type": "module",
 6:   "scripts": {
 7:     "preinstall": "node scripts/only-pnpm.mjs",
 8:     "postinstall": "prisma generate && node scripts/copy-excalidraw-fonts.mjs",
 9:     "dev": "next dev",
10:     "build": "next build",
11:     "start": "next start",
12:     "typecheck": "tsc --noEmit",
13:     "check": "biome check .",
14:     "check:fix": "biome check --write .",
15:     "lint": "biome lint .",
16:     "script:check:all": "tsx scripts/fix-and-clean.mts",
17:     "script:clean:modules": "tsx scripts/clean-modules.mts",
18:     "g:docs": "repomix",
19:     "db:migrate": "prisma migrate dev",
20:     "db:generate": "prisma generate"
21:   },
22:   "dependencies": {
23:     "@base-ui/react": "^1.9.0",
24:     "@excalidraw/excalidraw": "0.18.1",
25:     "@hugeicons/core-free-icons": "^4.4.0",
26:     "@hugeicons/react": "^1.1.10",
27:     "@prisma/adapter-pg": "^7.10.1",
28:     "@prisma/client": "^7.10.1",
29:     "@supabase/supabase-js": "^2.119.2",
30:     "@t3-oss/env-nextjs": "^0.13.11",
31:     "axis-logger": "^1.0.0",
32:     "better-auth": "^1.7.27",
33:     "class-variance-authority": "^0.7.1",
34:     "cn": "^0.5.2",
35:     "dotenv": "^18.0.10",
36:     "idb-keyval": "^6.3.0",
37:     "next": "16.4.6",
38:     "next-themes": "^0.4.6",
39:     "pg": "^8.23.1",
40:     "react": "19.3.0",
41:     "react-dom": "19.3.0",
42:     "shadcn": "^4.23.0",
43:     "tw-animate-css": "^1.4.0",
44:     "zod": "^4.6.7"
45:   },
46:   "devDependencies": {
47:     "@biomejs/biome": "2.4.2",
48:     "@tailwindcss/turbopack": "4.3.3",
49:     "@types/cross-spawn": "^6.0.6",
50:     "@types/node": "^20",
51:     "@types/pg": "^8.23.1",
52:     "@types/react": "^19",
53:     "@types/react-dom": "^19",
54:     "cross-spawn": "^7.0.6",
55:     "esbuild": "^0.28.2",
56:     "prisma": "^7.10.1",
57:     "repomix": "^1.19.0",
58:     "tailwindcss": "4.3.3",
59:     "tsx": "^4.23.15",
60:     "typescript": "^5"
61:   },
62:   "packageManager": "pnpm@12.5.1"
63: }
```

## File: src/app/layout.tsx
```typescript
 1: import type { Metadata } from "next";
 2: 
 3: import "@/styles/globals.css";
 4: 
 5: import { fontVariables } from "@/lib/fonts";
 6: import { cn } from "@/lib/utils";
 7: 
 8: export const metadata: Metadata = {
 9:   title: "Sketchspace",
10:   description: "A whiteboard with workspaces that sync across your devices.",
11: };
12: 
13: export default function RootLayout({ children }: LayoutProps<"/">) {
14:   return (
15:     <html
16:       lang="en"
17:       suppressHydrationWarning
18:       className={cn("leading-normal font-normal antialiased", fontVariables)}
19:     >
20:       <body>{children}</body>
21:     </html>
22:   );
23: }
```
