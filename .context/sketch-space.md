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
  sw.js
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
      icons/
        search/
          route.ts
      workspace/
        [slug]/
          files/
            [fileId]/
              route.ts
            route.ts
          scene/
            route.ts
    auth/
      page.tsx
    offline/
      page.tsx
    privacy/
      page.tsx
    terms/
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
    manifest.ts
    not-found.tsx
  components/
    ui/
      button.tsx
      icons.tsx
    feature-gate.tsx
    logo.tsx
    max-width-wrapper.tsx
    pwa-registrar.tsx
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
        sign-out-button.tsx
        social-auth-buttons.tsx
        social-submit-button.tsx
      lib/
        redirect-path.ts
      server/
        auth.ts
        create-personal-organization.ts
        get-server-session.ts
    canvas/
      components/
        board-conflict-banner.tsx
        board-editor-client.tsx
        board-editor-shell.tsx
        board-settings-menu.tsx
        excalidraw-stage.tsx
        guest-editor-client.tsx
        guest-editor-shell.tsx
        guest-settings-menu.tsx
        save-guest-board-dialog.tsx
      hooks/
        use-board-sync-engine.ts
        use-canvas-shortcuts.ts
        use-guest-canvas-engine.ts
      lib/
        canvas-presets.ts
        canvas-scene-types.ts
        excalidraw-serialization.ts
        local-board-storage.ts
      store/
        board-editor-store.ts
        guest-editor-store.ts
    cloudinary/
      client/
        workspace-file-api.ts
      lib/
        constants.ts
        local-file-cache.ts
      server/
        cloudinary-client.ts
        workspace-asset-storage.ts
    icons/
      client/
        icon-search-api.ts
      components/
        hugeicons-library-menu.tsx
      lib/
        curated-cache.ts
        insert-into-excalidraw.ts
        types.ts
      server/
        hugeicons-catalog.ts
    workspace/
      actions/
        board-action.ts
      components/
        board-actions-menu.tsx
        board-thumbnail.tsx
        board-views.tsx
        create-board-prompt-dialog.tsx
        workspace-shell.tsx
        workspace-sidebar.tsx
      context/
        workspace-provider.tsx
      lib/
        board-selectors.ts
        constants.ts
        queries.ts
        types.ts
      store/
        workspace-ui-store.ts
  fonts/
    inter.woff2
    mono-light.woff2
    mono-regular.woff2
  hooks/
    use-dismiss-on-outside-interaction.ts
  lib/
    feature-flags.ts
    fonts.ts
    prisma.ts
    slugify.ts
    utils.ts
  styles/
    excalidraw-theme.css
    globals.css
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

## File: public/sw.js
```javascript
  1: const CACHE_VERSION = "sketchspace-v1"
  2: const STATIC_CACHE = `${CACHE_VERSION}-static`
  3: const PAGE_CACHE = `${CACHE_VERSION}-pages`
  4: 
  5: const PRECACHE_ROUTES = ["/", "/offline"]
  6: const STATIC_ASSET_PREFIXES = ["/_next/static/", "/fonts/", "/icons/"]
  7: const BYPASS_PREFIXES = ["/api/", "/auth"]
  8: 
  9: const sw = globalThis
 10: 
 11: function isStaticAssetPath(pathname) {
 12:   return STATIC_ASSET_PREFIXES.some((prefix) => pathname.startsWith(prefix))
 13: }
 14: 
 15: function isCacheablePagePath(pathname) {
 16:   return (
 17:     pathname === "/" ||
 18:     pathname === "/offline" ||
 19:     pathname === "/workspace" ||
 20:     pathname.startsWith("/workspace/")
 21:   )
 22: }
 23: 
 24: function shouldBypassRequest(request, url) {
 25:   if (request.method !== "GET") {
 26:     return true
 27:   }
 28:   if (url.origin !== sw.location.origin) {
 29:     return true
 30:   }
 31:   if (url.pathname === "/sw.js") {
 32:     return true
 33:   }
 34:   if (BYPASS_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) {
 35:     return true
 36:   }
 37:   if (
 38:     request.headers.get("RSC") === "1" ||
 39:     request.headers.get("Next-Router-Prefetch") === "1" ||
 40:     url.searchParams.has("_rsc")
 41:   ) {
 42:     return true
 43:   }
 44:   return false
 45: }
 46: 
 47: async function handleStaticAssetRequest(request) {
 48:   const cache = await caches.open(STATIC_CACHE)
 49:   const cachedResponse = await cache.match(request)
 50:   if (cachedResponse) {
 51:     return cachedResponse
 52:   }
 53: 
 54:   const networkResponse = await fetch(request)
 55:   if (networkResponse.ok && networkResponse.type === "basic") {
 56:     await cache.put(request, networkResponse.clone())
 57:   }
 58:   return networkResponse
 59: }
 60: 
 61: async function handleNavigationRequest(request, url) {
 62:   const cache = await caches.open(PAGE_CACHE)
 63:   const normalizedCacheKey = new Request(url.pathname, { method: "GET" })
 64: 
 65:   try {
 66:     const networkResponse = await fetch(request)
 67:     if (
 68:       networkResponse.ok &&
 69:       networkResponse.type === "basic" &&
 70:       !networkResponse.redirected &&
 71:       isCacheablePagePath(url.pathname)
 72:     ) {
 73:       await cache.put(normalizedCacheKey, networkResponse.clone())
 74:     }
 75:     return networkResponse
 76:   } catch {
 77:     const cachedPage = await cache.match(normalizedCacheKey)
 78:     if (cachedPage) {
 79:       return cachedPage
 80:     }
 81: 
 82:     const offlineFallback = await cache.match("/offline")
 83:     if (offlineFallback) {
 84:       return offlineFallback
 85:     }
 86: 
 87:     return new Response("Offline", {
 88:       status: 503,
 89:       headers: { "Content-Type": "text/plain; charset=utf-8" },
 90:     })
 91:   }
 92: }
 93: 
 94: sw.addEventListener("install", (event) => {
 95:   event.waitUntil(
 96:     caches
 97:       .open(PAGE_CACHE)
 98:       .then((cache) => cache.addAll(PRECACHE_ROUTES))
 99:       .then(() => sw.skipWaiting())
100:   )
101: })
102: 
103: sw.addEventListener("activate", (event) => {
104:   event.waitUntil(
105:     caches
106:       .keys()
107:       .then((cacheNames) =>
108:         Promise.all(
109:           cacheNames
110:             .filter((name) => name !== STATIC_CACHE && name !== PAGE_CACHE)
111:             .map((name) => caches.delete(name))
112:         )
113:       )
114:       .then(() => sw.clients.claim())
115:   )
116: })
117: 
118: sw.addEventListener("message", (event) => {
119:   if (event.data?.type !== "CLEAR_AUTH_PAGES") {
120:     return
121:   }
122: 
123:   event.waitUntil(
124:     caches.open(PAGE_CACHE).then(async (cache) => {
125:       const cachedRequests = await cache.keys()
126:       await Promise.all(
127:         cachedRequests
128:           .filter((req) => new URL(req.url).pathname.startsWith("/workspace"))
129:           .map((req) => cache.delete(req))
130:       )
131:     })
132:   )
133: })
134: 
135: sw.addEventListener("fetch", (event) => {
136:   const { request } = event
137:   const url = new URL(request.url)
138: 
139:   if (shouldBypassRequest(request, url)) {
140:     return
141:   }
142: 
143:   if (isStaticAssetPath(url.pathname)) {
144:     event.respondWith(handleStaticAssetRequest(request))
145:     return
146:   }
147: 
148:   if (request.mode === "navigate") {
149:     event.respondWith(handleNavigationRequest(request, url))
150:   }
151: })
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

## File: src/app/api/icons/search/route.ts
```typescript
 1: import { NextResponse } from "next/server"
 2: import { z } from "zod"
 3: 
 4: import type { IconSearchResponse } from "@/features/icons/lib/types"
 5: import {
 6:   getCuratedDailyIcons,
 7:   searchHugeiconsCatalog,
 8: } from "@/features/icons/server/hugeicons-catalog"
 9: 
10: const SEARCH_QUERY_SCHEMA = z.object({
11:   q: z.string().trim().max(64).default(""),
12:   limit: z.coerce.number().int().min(1).max(60).default(48),
13: })
14: 
15: export async function GET(request: Request) {
16:   const { searchParams } = new URL(request.url)
17:   const parsed = SEARCH_QUERY_SCHEMA.safeParse({
18:     q: searchParams.get("q") ?? "",
19:     limit: searchParams.get("limit") ?? "48",
20:   })
21: 
22:   if (!parsed.success) {
23:     return NextResponse.json(
24:       { ok: false, error: "Invalid icon search query." },
25:       { status: 400 }
26:     )
27:   }
28: 
29:   const { q, limit } = parsed.data
30:   const result = q
31:     ? searchHugeiconsCatalog({ query: q, limit })
32:     : getCuratedDailyIcons()
33: 
34:   const payload: IconSearchResponse = {
35:     ok: true,
36:     query: q,
37:     totalCatalogCount: result.totalCatalogCount,
38:     icons: result.icons,
39:   }
40: 
41:   return NextResponse.json(payload, {
42:     status: 200,
43:     headers: {
44:       "Cache-Control": q
45:         ? "public, max-age=3600, stale-while-revalidate=86400"
46:         : "public, max-age=86400, stale-while-revalidate=604800",
47:     },
48:   })
49: }
```

## File: src/app/api/workspace/[slug]/files/[fileId]/route.ts
```typescript
 1: import { NextResponse } from "next/server"
 2: import { z } from "zod"
 3: 
 4: import { getServerSession } from "@/features/auth/server/get-server-session"
 5: import { WORKSPACE_FILE_ID_SCHEMA } from "@/features/cloudinary/lib/constants"
 6: import { downloadWorkspaceAssetFromCloudinary } from "@/features/cloudinary/server/workspace-asset-storage"
 7: import { BOARD_SLUG_MAX_LENGTH } from "@/features/workspace/lib/constants"
 8: import { prisma } from "@/lib/prisma"
 9: 
10: const ROUTE_SLUG_SCHEMA = z
11:   .string()
12:   .min(1)
13:   .max(BOARD_SLUG_MAX_LENGTH)
14:   .regex(/^[a-z0-9-]+$/)
15: 
16: export async function GET(
17:   _request: Request,
18:   context: { params: Promise<{ slug: string; fileId: string }> }
19: ) {
20:   const [session, { slug, fileId }] = await Promise.all([
21:     getServerSession(),
22:     context.params,
23:   ])
24: 
25:   if (!session) {
26:     return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
27:   }
28: 
29:   const parsedSlug = ROUTE_SLUG_SCHEMA.safeParse(slug)
30:   const parsedFileId = WORKSPACE_FILE_ID_SCHEMA.safeParse(fileId)
31:   if (!parsedSlug.success || !parsedFileId.success) {
32:     return NextResponse.json({ error: "Not found" }, { status: 404 })
33:   }
34: 
35:   const authorizedBoard = await prisma.workspace.findFirst({
36:     where: {
37:       slug: parsedSlug.data,
38:       organization: {
39:         members: {
40:           some: { userId: session.user.id },
41:         },
42:       },
43:     },
44:     select: {
45:       id: true,
46:       organizationId: true,
47:       workspaceFiles: {
48:         where: { fileId: parsedFileId.data },
49:         select: {
50:           fileId: true,
51:           mimeType: true,
52:         },
53:         take: 1,
54:       },
55:     },
56:   })
57: 
58:   const fileRecord = authorizedBoard?.workspaceFiles[0]
59:   if (!authorizedBoard || !fileRecord) {
60:     return NextResponse.json({ error: "Not found" }, { status: 404 })
61:   }
62: 
63:   try {
64:     const fileBytes = await downloadWorkspaceAssetFromCloudinary({
65:       organizationId: authorizedBoard.organizationId,
66:       workspaceId: authorizedBoard.id,
67:       fileId: fileRecord.fileId,
68:     })
69: 
70:     if (!fileBytes) {
71:       return NextResponse.json({ error: "Not found" }, { status: 404 })
72:     }
73: 
74:     return new Response(fileBytes, {
75:       status: 200,
76:       headers: {
77:         "Content-Type": fileRecord.mimeType,
78:         "Cache-Control": "private, max-age=31536000, immutable",
79:         "X-Content-Type-Options": "nosniff",
80:         "Content-Security-Policy": "sandbox",
81:       },
82:     })
83:   } catch (error: unknown) {
84:     console.error("[cloudinary] workspace file download failed", error)
85:     return NextResponse.json(
86:       { error: "Could not load workspace image." },
87:       { status: 502 }
88:     )
89:   }
90: }
```

## File: src/app/api/workspace/[slug]/files/route.ts
```typescript
  1: import { NextResponse } from "next/server"
  2: import { z } from "zod"
  3: 
  4: import { getServerSession } from "@/features/auth/server/get-server-session"
  5: import {
  6:   isAllowedWorkspaceFileMimeType,
  7:   MAX_FILES_PER_WORKSPACE_BOARD,
  8:   MAX_WORKSPACE_FILE_BYTES,
  9:   type UploadWorkspaceFileResponse,
 10:   WORKSPACE_FILE_ID_SCHEMA,
 11: } from "@/features/cloudinary/lib/constants"
 12: import { uploadWorkspaceAssetToCloudinary } from "@/features/cloudinary/server/workspace-asset-storage"
 13: import { BOARD_SLUG_MAX_LENGTH } from "@/features/workspace/lib/constants"
 14: import { prisma } from "@/lib/prisma"
 15: 
 16: const ROUTE_SLUG_SCHEMA = z
 17:   .string()
 18:   .min(1)
 19:   .max(BOARD_SLUG_MAX_LENGTH)
 20:   .regex(/^[a-z0-9-]+$/)
 21: 
 22: function jsonResponse(
 23:   body: UploadWorkspaceFileResponse,
 24:   status: number
 25: ): NextResponse<UploadWorkspaceFileResponse> {
 26:   return NextResponse.json(body, { status })
 27: }
 28: 
 29: export async function POST(
 30:   request: Request,
 31:   context: { params: Promise<{ slug: string }> }
 32: ) {
 33:   const [session, { slug }] = await Promise.all([
 34:     getServerSession(),
 35:     context.params,
 36:   ])
 37: 
 38:   if (!session) {
 39:     return jsonResponse(
 40:       { ok: false, code: "UNAUTHORIZED", error: "Session expired." },
 41:       401
 42:     )
 43:   }
 44: 
 45:   const parsedSlug = ROUTE_SLUG_SCHEMA.safeParse(slug)
 46:   if (!parsedSlug.success) {
 47:     return jsonResponse(
 48:       { ok: false, code: "NOT_FOUND", error: "Workspace board not found." },
 49:       404
 50:     )
 51:   }
 52: 
 53:   let formData: FormData
 54:   try {
 55:     formData = await request.formData()
 56:   } catch {
 57:     return jsonResponse(
 58:       {
 59:         ok: false,
 60:         code: "INVALID_FILE",
 61:         error: "Invalid multipart form payload.",
 62:       },
 63:       400
 64:     )
 65:   }
 66: 
 67:   const parsedFileId = WORKSPACE_FILE_ID_SCHEMA.safeParse(
 68:     formData.get("fileId")
 69:   )
 70:   const uploadedEntry = formData.get("file")
 71: 
 72:   if (!parsedFileId.success || !(uploadedEntry instanceof File)) {
 73:     return jsonResponse(
 74:       { ok: false, code: "INVALID_FILE", error: "Missing or invalid file." },
 75:       400
 76:     )
 77:   }
 78: 
 79:   const normalizedMimeType = uploadedEntry.type.split(";")[0]?.trim() ?? ""
 80:   if (!isAllowedWorkspaceFileMimeType(normalizedMimeType)) {
 81:     return jsonResponse(
 82:       {
 83:         ok: false,
 84:         code: "INVALID_FILE",
 85:         error: "Unsupported image format.",
 86:       },
 87:       415
 88:     )
 89:   }
 90: 
 91:   if (
 92:     uploadedEntry.size <= 0 ||
 93:     uploadedEntry.size > MAX_WORKSPACE_FILE_BYTES
 94:   ) {
 95:     return jsonResponse(
 96:       {
 97:         ok: false,
 98:         code: "INVALID_FILE",
 99:         error: "File must be under 5 MB.",
100:       },
101:       413
102:     )
103:   }
104: 
105:   const authorizedBoard = await prisma.workspace.findFirst({
106:     where: {
107:       slug: parsedSlug.data,
108:       deletedAt: null,
109:       organization: {
110:         members: {
111:           some: { userId: session.user.id },
112:         },
113:       },
114:     },
115:     select: {
116:       id: true,
117:       organizationId: true,
118:       _count: {
119:         select: { workspaceFiles: true },
120:       },
121:       workspaceFiles: {
122:         where: { fileId: parsedFileId.data },
123:         select: { fileId: true },
124:         take: 1,
125:       },
126:     },
127:   })
128: 
129:   if (!authorizedBoard) {
130:     return jsonResponse(
131:       { ok: false, code: "NOT_FOUND", error: "Workspace board not found." },
132:       404
133:     )
134:   }
135: 
136:   const alreadyExists = authorizedBoard.workspaceFiles.length > 0
137:   if (
138:     !alreadyExists &&
139:     authorizedBoard._count.workspaceFiles >= MAX_FILES_PER_WORKSPACE_BOARD
140:   ) {
141:     return jsonResponse(
142:       {
143:         ok: false,
144:         code: "QUOTA_EXCEEDED",
145:         error: `Board image limit reached (${MAX_FILES_PER_WORKSPACE_BOARD}).`,
146:       },
147:       422
148:     )
149:   }
150: 
151:   try {
152:     const fileBuffer = Buffer.from(await uploadedEntry.arrayBuffer())
153: 
154:     await uploadWorkspaceAssetToCloudinary({
155:       organizationId: authorizedBoard.organizationId,
156:       workspaceId: authorizedBoard.id,
157:       fileId: parsedFileId.data,
158:       buffer: fileBuffer,
159:     })
160: 
161:     await prisma.workspaceFile.upsert({
162:       where: {
163:         workspaceId_fileId: {
164:           workspaceId: authorizedBoard.id,
165:           fileId: parsedFileId.data,
166:         },
167:       },
168:       create: {
169:         workspaceId: authorizedBoard.id,
170:         fileId: parsedFileId.data,
171:         mimeType: normalizedMimeType,
172:         size: fileBuffer.byteLength,
173:       },
174:       update: {
175:         mimeType: normalizedMimeType,
176:         size: fileBuffer.byteLength,
177:       },
178:     })
179: 
180:     return jsonResponse(
181:       {
182:         ok: true,
183:         fileId: parsedFileId.data,
184:         mimeType: normalizedMimeType,
185:         size: fileBuffer.byteLength,
186:       },
187:       200
188:     )
189:   } catch (error: unknown) {
190:     console.error("[cloudinary] workspace file upload failed", error)
191:     return jsonResponse(
192:       {
193:         ok: false,
194:         code: "UPLOAD_FAILED",
195:         error: "Could not upload image to Cloudinary.",
196:       },
197:       500
198:     )
199:   }
200: }
```

## File: src/components/pwa-registrar.tsx
```typescript
 1: "use client"
 2: 
 3: import { useEffect } from "react"
 4: 
 5: export function clearAuthenticatedPwaCache(): void {
 6:   if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) {
 7:     return
 8:   }
 9: 
10:   navigator.serviceWorker.controller?.postMessage({
11:     type: "CLEAR_AUTH_PAGES",
12:   })
13: }
14: 
15: export function PwaRegistrar() {
16:   useEffect(() => {
17:     if (
18:       process.env.NODE_ENV !== "production" ||
19:       !("serviceWorker" in navigator)
20:     ) {
21:       return
22:     }
23: 
24:     navigator.serviceWorker
25:       .register("/sw.js", {
26:         scope: "/",
27:         updateViaCache: "none",
28:       })
29:       .catch((error: unknown) => {
30:         console.error("[pwa] service worker registration failed", error)
31:       })
32:   }, [])
33: 
34:   return null
35: }
```

## File: src/features/auth/lib/redirect-path.ts
```typescript
 1: export function sanitizeRelativeRedirectPath(
 2:   candidatePath: string | FormDataEntryValue | null | undefined,
 3:   fallbackPath: string
 4: ): string {
 5:   if (typeof candidatePath !== "string") {
 6:     return fallbackPath
 7:   }
 8: 
 9:   const trimmedPath = candidatePath.trim()
10:   if (
11:     !trimmedPath.startsWith("/") ||
12:     trimmedPath.startsWith("//") ||
13:     trimmedPath.startsWith("/\\")
14:   ) {
15:     return fallbackPath
16:   }
17: 
18:   try {
19:     const parsedUrl = new URL(trimmedPath, "http://localhost")
20:     if (parsedUrl.origin !== "http://localhost") {
21:       return fallbackPath
22:     }
23:     return `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`
24:   } catch {
25:     return fallbackPath
26:   }
27: }
```

## File: src/features/auth/server/create-personal-organization.ts
```typescript
 1: import "server-only"
 2: 
 3: import { randomInt, randomUUID } from "node:crypto"
 4: 
 5: import { Prisma } from "@/generated/client"
 6: import { prisma } from "@/lib/prisma"
 7: import { generateOrganizationSlug } from "@/lib/slugify"
 8: 
 9: const MAX_ORGANIZATION_SLUG_ATTEMPTS = 5
10: 
11: function buildPersonalWorkspaceName(userDisplayName: string): string {
12:   const firstName = userDisplayName.trim().split(/\s+/)[0] || "Personal"
13:   return `${firstName}'s Workspace`
14: }
15: 
16: function isUniqueConstraintError(error: unknown): boolean {
17:   return (
18:     error instanceof Prisma.PrismaClientKnownRequestError &&
19:     error.code === "P2002"
20:   )
21: }
22: 
23: export async function createPersonalOrganization(user: {
24:   id: string
25:   name: string
26: }): Promise<void> {
27:   const baseSlug = generateOrganizationSlug(user.name)
28:   const workspaceName = buildPersonalWorkspaceName(user.name)
29: 
30:   for (
31:     let attempt = 0;
32:     attempt < MAX_ORGANIZATION_SLUG_ATTEMPTS;
33:     attempt += 1
34:   ) {
35:     const candidateSlug =
36:       attempt === 0 ? baseSlug : `${baseSlug}-${randomInt(1000, 10000)}`
37: 
38:     try {
39:       await prisma.organization.create({
40:         data: {
41:           id: randomUUID(),
42:           name: workspaceName,
43:           slug: candidateSlug,
44:           createdAt: new Date(),
45:           members: {
46:             create: {
47:               id: randomUUID(),
48:               userId: user.id,
49:               role: "owner",
50:               createdAt: new Date(),
51:             },
52:           },
53:         },
54:       })
55:       return
56:     } catch (error: unknown) {
57:       if (
58:         isUniqueConstraintError(error) &&
59:         attempt < MAX_ORGANIZATION_SLUG_ATTEMPTS - 1
60:       ) {
61:         continue
62:       }
63:       throw error
64:     }
65:   }
66: }
```

## File: src/features/canvas/components/guest-editor-shell.tsx
```typescript
 1: "use client"
 2: 
 3: import dynamic from "next/dynamic"
 4: 
 5: function GuestEditorLoadingFallback() {
 6:   return (
 7:     <main className="flex h-dvh w-full items-center justify-center bg-paper text-foreground">
 8:       <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
 9:         Loading sketchboard...
10:       </span>
11:     </main>
12:   )
13: }
14: 
15: const DynamicGuestEditorClient = dynamic(
16:   () => import("@/features/canvas/components/guest-editor-client"),
17:   {
18:     ssr: false,
19:     loading: () => <GuestEditorLoadingFallback />,
20:   }
21: )
22: 
23: export function GuestEditorShell({
24:   isAuthenticated,
25:   shouldPromptImport,
26: }: {
27:   isAuthenticated: boolean
28:   shouldPromptImport: boolean
29: }) {
30:   return (
31:     <DynamicGuestEditorClient
32:       isAuthenticated={isAuthenticated}
33:       shouldPromptImport={shouldPromptImport}
34:     />
35:   )
36: }
```

## File: src/features/canvas/components/guest-settings-menu.tsx
```typescript
  1: "use client"
  2: 
  3: import {
  4:   ArrowUpRight01Icon,
  5:   Cancel01Icon,
  6:   CloudUploadIcon,
  7:   Delete02Icon,
  8:   Layers01Icon,
  9:   Loading03Icon,
 10:   Menu01Icon,
 11:   Tick02Icon,
 12: } from "@hugeicons/core-free-icons"
 13: import Link from "next/link"
 14: import { useCallback, useId, useRef, useState } from "react"
 15: import { useStore } from "zustand"
 16: 
 17: import { Icon } from "@/components/ui/icons"
 18: import type {
 19:   GuestEditorStore,
 20:   GuestSaveStatus,
 21: } from "@/features/canvas/store/guest-editor-store"
 22: import {
 23:   BOARD_MODE_OPTIONS,
 24:   CANVAS_SURFACE_OPTIONS,
 25:   WORKSPACE_ROOT_PATH,
 26: } from "@/features/workspace/lib/constants"
 27: import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
 28: import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction"
 29: import { cn } from "@/lib/utils"
 30: 
 31: interface GuestSettingsMenuProps {
 32:   isAuthenticated: boolean
 33:   editorStore: GuestEditorStore
 34:   onChangeCanvasTheme: (nextSurface: CanvasSurface) => void
 35:   onChangeBoardMode: (nextMode: BoardMode) => void
 36:   onClearCanvas: () => void
 37:   onStartSignInFlow: () => void
 38:   onOpenSaveDialog: () => void
 39: }
 40: 
 41: function getGuestStatusPresentation(saveStatus: GuestSaveStatus) {
 42:   switch (saveStatus) {
 43:     case "hydrating":
 44:       return {
 45:         label: "Loading scratchpad...",
 46:         dotClass: "bg-neutral-400",
 47:         icon: Loading03Icon,
 48:         spin: true,
 49:       }
 50:     case "saving":
 51:       return {
 52:         label: "Saving locally...",
 53:         dotClass: "bg-amber-500",
 54:         icon: Loading03Icon,
 55:         spin: true,
 56:       }
 57:     case "saved-local":
 58:       return {
 59:         label: "Saved in browser",
 60:         dotClass: "bg-amber-500",
 61:         icon: Tick02Icon,
 62:         spin: false,
 63:       }
 64:     case "empty":
 65:       return {
 66:         label: "Local scratchpad",
 67:         dotClass: "bg-emerald-500",
 68:         icon: Tick02Icon,
 69:         spin: false,
 70:       }
 71:   }
 72: }
 73: 
 74: export function GuestSettingsMenu({
 75:   isAuthenticated,
 76:   editorStore,
 77:   onChangeCanvasTheme,
 78:   onChangeBoardMode,
 79:   onClearCanvas,
 80:   onStartSignInFlow,
 81:   onOpenSaveDialog,
 82: }: GuestSettingsMenuProps) {
 83:   const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
 84:   const boardMode = useStore(editorStore, (state) => state.boardMode)
 85:   const hasElements = useStore(editorStore, (state) => state.hasElements)
 86:   const saveStatus = useStore(editorStore, (state) => state.saveStatus)
 87: 
 88:   const [isMenuOpen, setIsMenuOpen] = useState(false)
 89:   const containerRef = useRef<HTMLDivElement>(null)
 90:   const menuPanelId = useId()
 91: 
 92:   const closeMenu = useCallback(() => setIsMenuOpen(false), [])
 93:   useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu)
 94: 
 95:   const statusPresentation = getGuestStatusPresentation(saveStatus)
 96: 
 97:   return (
 98:     <div ref={containerRef} className="relative">
 99:       <button
100:         type="button"
101:         aria-label="Canvas menu"
102:         aria-expanded={isMenuOpen}
103:         aria-controls={menuPanelId}
104:         onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
105:         className="sketchspace-excalidraw-trigger"
106:       >
107:         <Icon
108:           icon={isMenuOpen ? Cancel01Icon : Menu01Icon}
109:           size={16}
110:           strokeWidth={1.75}
111:         />
112:         <span
113:           aria-hidden="true"
114:           className={cn(
115:             "absolute right-1.5 top-1.5 size-1.5 rounded-full",
116:             statusPresentation.dotClass
117:           )}
118:         />
119:       </button>
120: 
121:       {isMenuOpen ? (
122:         <div
123:           id={menuPanelId}
124:           role="dialog"
125:           aria-label="Canvas menu"
126:           className="sketchspace-excalidraw-popover"
127:         >
128:           <div className="space-y-3.5 p-3">
129:             <fieldset>
130:               <legend className="sketchspace-excalidraw-label">Theme</legend>
131:               <div className="grid grid-cols-3 gap-1.5">
132:                 {BOARD_MODE_OPTIONS.map((option) => {
133:                   const isSelected = boardMode === option.value
134:                   return (
135:                     <button
136:                       key={option.value}
137:                       type="button"
138:                       aria-pressed={isSelected}
139:                       data-active={isSelected ? "true" : "false"}
140:                       onClick={() => onChangeBoardMode(option.value)}
141:                       className="sketchspace-excalidraw-option"
142:                     >
143:                       {option.label}
144:                     </button>
145:                   )
146:                 })}
147:               </div>
148:             </fieldset>
149: 
150:             <fieldset>
151:               <legend className="sketchspace-excalidraw-label">
152:                 Canvas Surface
153:               </legend>
154:               <div className="grid grid-cols-3 gap-1.5">
155:                 {CANVAS_SURFACE_OPTIONS.map((option) => {
156:                   const isSelected = canvasTheme === option.value
157:                   return (
158:                     <button
159:                       key={option.value}
160:                       type="button"
161:                       aria-pressed={isSelected}
162:                       data-active={isSelected ? "true" : "false"}
163:                       onClick={() => onChangeCanvasTheme(option.value)}
164:                       className="sketchspace-excalidraw-option"
165:                     >
166:                       {option.label}
167:                     </button>
168:                   )
169:                 })}
170:               </div>
171:             </fieldset>
172: 
173:             <div className="sketchspace-excalidraw-divider pt-3">
174:               <div className="flex items-center justify-between gap-2">
175:                 <div className="flex min-w-0 items-center gap-2 text-xs">
176:                   <span
177:                     className={cn(
178:                       "size-1.5 shrink-0 rounded-full",
179:                       statusPresentation.dotClass
180:                     )}
181:                   />
182:                   <Icon
183:                     icon={statusPresentation.icon}
184:                     size={13}
185:                     strokeWidth={1.75}
186:                     className={cn(
187:                       "shrink-0 opacity-70",
188:                       statusPresentation.spin && "animate-spin"
189:                     )}
190:                   />
191:                   <span className="truncate font-medium">
192:                     {statusPresentation.label}
193:                   </span>
194:                 </div>
195: 
196:                 {hasElements ? (
197:                   <button
198:                     type="button"
199:                     onClick={() => {
200:                       closeMenu()
201:                       onClearCanvas()
202:                     }}
203:                     className="sketchspace-excalidraw-sync-btn inline-flex items-center gap-1"
204:                   >
205:                     <Icon icon={Delete02Icon} size={12} strokeWidth={1.75} />
206:                     Clear
207:                   </button>
208:                 ) : null}
209:               </div>
210: 
211:               <div className="mt-3">
212:                 {isAuthenticated ? (
213:                   hasElements ? (
214:                     <button
215:                       type="button"
216:                       onClick={() => {
217:                         closeMenu()
218:                         onOpenSaveDialog()
219:                       }}
220:                       className="sketchspace-excalidraw-primary-btn"
221:                     >
222:                       <Icon
223:                         icon={CloudUploadIcon}
224:                         size={14}
225:                         strokeWidth={1.75}
226:                       />
227:                       Save to Workspace
228:                     </button>
229:                   ) : null
230:                 ) : (
231:                   <button
232:                     type="button"
233:                     onClick={() => {
234:                       closeMenu()
235:                       onStartSignInFlow()
236:                     }}
237:                     className="sketchspace-excalidraw-primary-btn"
238:                   >
239:                     <Icon icon={CloudUploadIcon} size={14} strokeWidth={1.75} />
240:                     {hasElements
241:                       ? "Sign in & Save to Workspace"
242:                       : "Sign in to Sync"}
243:                   </button>
244:                 )}
245:               </div>
246:             </div>
247:           </div>
248: 
249:           {isAuthenticated ? (
250:             <div className="sketchspace-excalidraw-footer">
251:               <Link
252:                 href={WORKSPACE_ROOT_PATH}
253:                 className="sketchspace-excalidraw-link"
254:               >
255:                 <span className="inline-flex min-w-0 items-center gap-1.5">
256:                   <Icon icon={Layers01Icon} size={14} strokeWidth={1.75} />
257:                   <span className="truncate">Open Workspace</span>
258:                 </span>
259:                 <Icon icon={ArrowUpRight01Icon} size={13} strokeWidth={1.75} />
260:               </Link>
261:             </div>
262:           ) : null}
263:         </div>
264:       ) : null}
265:     </div>
266:   )
267: }
```

## File: src/features/canvas/components/save-guest-board-dialog.tsx
```typescript
  1: "use client"
  2: 
  3: import { Alert02Icon, Cancel01Icon } from "@hugeicons/core-free-icons"
  4: import Link from "next/link"
  5: import {
  6:   type PointerEvent,
  7:   type SubmitEvent,
  8:   useEffect,
  9:   useId,
 10:   useRef,
 11:   useState,
 12: } from "react"
 13: import { useStore } from "zustand"
 14: 
 15: import { Icon } from "@/components/ui/icons"
 16: import type { GuestEditorStore } from "@/features/canvas/store/guest-editor-store"
 17: import {
 18:   BOARD_NAME_MAX_LENGTH,
 19:   DEFAULT_BOARD_NAME,
 20:   KEYBOARD_FOCUS_OUTLINE,
 21:   WORKSPACE_ROOT_PATH,
 22: } from "@/features/workspace/lib/constants"
 23: import { cn } from "@/lib/utils"
 24: 
 25: interface SaveGuestBoardDialogProps {
 26:   editorStore: GuestEditorStore
 27:   onConfirmSave: (boardName: string) => void
 28: }
 29: 
 30: function SaveGuestBoardForm({
 31:   editorStore,
 32:   onConfirmSave,
 33: }: SaveGuestBoardDialogProps) {
 34:   const handoffStatus = useStore(editorStore, (state) => state.handoffStatus)
 35:   const handoffError = useStore(editorStore, (state) => state.handoffError)
 36:   const closeSaveDialog = useStore(
 37:     editorStore,
 38:     (state) => state.closeSaveDialog
 39:   )
 40: 
 41:   const [boardName, setBoardName] = useState("")
 42:   const dialogRef = useRef<HTMLDialogElement>(null)
 43:   const nameInputRef = useRef<HTMLInputElement>(null)
 44:   const dialogTitleId = useId()
 45:   const nameInputId = useId()
 46: 
 47:   const isSaving = handoffStatus === "saving"
 48: 
 49:   useEffect(() => {
 50:     const dialogElement = dialogRef.current
 51:     if (dialogElement && !dialogElement.open) {
 52:       dialogElement.showModal()
 53:     }
 54:     const frameId = requestAnimationFrame(() => {
 55:       nameInputRef.current?.focus()
 56:     })
 57:     return () => cancelAnimationFrame(frameId)
 58:   }, [])
 59: 
 60:   function handleFormSubmit(event: SubmitEvent<HTMLFormElement>) {
 61:     event.preventDefault()
 62:     if (isSaving) {
 63:       return
 64:     }
 65:     onConfirmSave(boardName.trim() || DEFAULT_BOARD_NAME)
 66:   }
 67: 
 68:   function handleBackdropPointerDown(event: PointerEvent<HTMLDialogElement>) {
 69:     if (!isSaving && event.target === dialogRef.current) {
 70:       closeSaveDialog()
 71:     }
 72:   }
 73: 
 74:   return (
 75:     <dialog
 76:       ref={dialogRef}
 77:       aria-labelledby={dialogTitleId}
 78:       onClose={closeSaveDialog}
 79:       onPointerDown={handleBackdropPointerDown}
 80:       className="m-auto w-full max-w-[calc(100%-2rem)] border border-border bg-popover p-0 text-popover-foreground shadow-xl backdrop:bg-foreground/35 backdrop:backdrop-blur-[2px] sm:max-w-sm"
 81:     >
 82:       <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
 83:         <h2
 84:           id={dialogTitleId}
 85:           className="truncate text-sm font-semibold tracking-tight"
 86:         >
 87:           Save to workspace
 88:         </h2>
 89:         <button
 90:           type="button"
 91:           disabled={isSaving}
 92:           onClick={closeSaveDialog}
 93:           aria-label="Close dialog"
 94:           className={cn(
 95:             "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-50",
 96:             KEYBOARD_FOCUS_OUTLINE
 97:           )}
 98:         >
 99:           <Icon icon={Cancel01Icon} size={16} strokeWidth={1.75} />
100:         </button>
101:       </div>
102: 
103:       <form onSubmit={handleFormSubmit} className="space-y-4 p-4">
104:         <div>
105:           <label
106:             htmlFor={nameInputId}
107:             className="mb-1.5 block text-xs font-medium text-foreground"
108:           >
109:             Board name
110:           </label>
111:           <input
112:             ref={nameInputRef}
113:             id={nameInputId}
114:             type="text"
115:             disabled={isSaving}
116:             value={boardName}
117:             maxLength={BOARD_NAME_MAX_LENGTH}
118:             onChange={(event) => setBoardName(event.target.value)}
119:             placeholder="e.g. Product Architecture"
120:             className={cn(
121:               "h-9 w-full border border-input bg-card px-3 text-xs text-foreground transition-colors placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60",
122:               KEYBOARD_FOCUS_OUTLINE
123:             )}
124:           />
125:           <p className="mt-1.5 text-[11px] text-muted-foreground">
126:             Your drawing and pasted images will be synced to your cloud
127:             workspace.
128:           </p>
129:         </div>
130: 
131:         {handoffError ? (
132:           <div
133:             role="alert"
134:             className="flex items-start gap-2 border border-destructive/40 bg-destructive/5 p-2.5 text-[11px] text-destructive"
135:           >
136:             <Icon
137:               icon={Alert02Icon}
138:               size={14}
139:               strokeWidth={1.75}
140:               className="mt-0.5 shrink-0"
141:             />
142:             <div className="space-y-1">
143:               <p>{handoffError}</p>
144:               <Link
145:                 href={WORKSPACE_ROOT_PATH}
146:                 className="inline-block font-medium underline underline-offset-2"
147:               >
148:                 Open Workspace to manage boards
149:               </Link>
150:             </div>
151:           </div>
152:         ) : null}
153: 
154:         <div className="flex items-center justify-end gap-2 border-t border-border pt-3.5">
155:           <button
156:             type="button"
157:             disabled={isSaving}
158:             onClick={closeSaveDialog}
159:             className={cn(
160:               "border border-input bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent disabled:opacity-50",
161:               KEYBOARD_FOCUS_OUTLINE
162:             )}
163:           >
164:             Cancel
165:           </button>
166:           <button
167:             type="submit"
168:             disabled={isSaving}
169:             className={cn(
170:               "bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
171:               KEYBOARD_FOCUS_OUTLINE
172:             )}
173:           >
174:             {isSaving ? "Saving..." : "Save & Open"}
175:           </button>
176:         </div>
177:       </form>
178:     </dialog>
179:   )
180: }
181: 
182: export function SaveGuestBoardDialog({
183:   editorStore,
184:   onConfirmSave,
185: }: SaveGuestBoardDialogProps) {
186:   const isSaveDialogOpen = useStore(
187:     editorStore,
188:     (state) => state.isSaveDialogOpen
189:   )
190: 
191:   if (!isSaveDialogOpen) {
192:     return null
193:   }
194: 
195:   return (
196:     <SaveGuestBoardForm
197:       editorStore={editorStore}
198:       onConfirmSave={onConfirmSave}
199:     />
200:   )
201: }
```

## File: src/features/canvas/lib/excalidraw-serialization.ts
```typescript
  1: import { restoreElements } from "@excalidraw/excalidraw"
  2: import type {
  3:   AppState,
  4:   BinaryFileData,
  5:   ExcalidrawProps,
  6: } from "@excalidraw/excalidraw/types"
  7: 
  8: import {
  9:   type CanvasSceneSettings,
 10:   type PersistedCanvasElement,
 11:   parsePersistedCanvasElements,
 12:   sanitizePersistedElement,
 13: } from "@/features/canvas/lib/canvas-scene-types"
 14: import {
 15:   type CachedWorkspaceFile,
 16:   isAllowedWorkspaceFileMimeType,
 17:   WORKSPACE_FILE_ID_SCHEMA,
 18: } from "@/features/cloudinary/lib/constants"
 19: import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
 20: 
 21: export type ExcalidrawSceneElements = Parameters<
 22:   NonNullable<ExcalidrawProps["onChange"]>
 23: >[0]
 24: export type ExcalidrawSceneFiles = Parameters<
 25:   NonNullable<ExcalidrawProps["onChange"]>
 26: >[2]
 27: 
 28: type ExcalidrawSingleElement = ExcalidrawSceneElements[number]
 29: 
 30: function isRestorableExcalidrawElement(
 31:   candidate: PersistedCanvasElement
 32: ): candidate is ExcalidrawSingleElement & PersistedCanvasElement {
 33:   return (
 34:     typeof candidate.id === "string" &&
 35:     typeof candidate.type === "string" &&
 36:     typeof candidate.x === "number" &&
 37:     typeof candidate.y === "number"
 38:   )
 39: }
 40: 
 41: export function restorePersistedElementsForExcalidraw(
 42:   persistedElements: readonly PersistedCanvasElement[]
 43: ): ExcalidrawSceneElements {
 44:   const validElements = persistedElements
 45:     .map(sanitizePersistedElement)
 46:     .filter(isRestorableExcalidrawElement)
 47: 
 48:   return restoreElements(validElements, null)
 49: }
 50: 
 51: export function serializeActiveElementsForStorage(
 52:   elements: ExcalidrawSceneElements
 53: ): PersistedCanvasElement[] {
 54:   const activeElements = elements.filter((element) => !element.isDeleted)
 55:   const clonedJson: unknown = JSON.parse(JSON.stringify(activeElements))
 56:   return parsePersistedCanvasElements(clonedJson)
 57: }
 58: 
 59: export function extractPersistableSceneSettings(
 60:   appState: AppState,
 61:   canvasTheme: CanvasSurface,
 62:   boardMode: BoardMode
 63: ): CanvasSceneSettings {
 64:   return {
 65:     theme: canvasTheme,
 66:     boardMode,
 67:     viewBackgroundColor: appState.viewBackgroundColor || "transparent",
 68:     gridModeEnabled: Boolean(appState.gridModeEnabled),
 69:     zenModeEnabled: Boolean(appState.zenModeEnabled),
 70:     scrollX: Number.isFinite(appState.scrollX) ? appState.scrollX : 0,
 71:     scrollY: Number.isFinite(appState.scrollY) ? appState.scrollY : 0,
 72:     zoomValue: Number.isFinite(appState.zoom.value) ? appState.zoom.value : 1,
 73:   }
 74: }
 75: 
 76: export function collectActiveExcalidrawImageFileIds(
 77:   elements: ExcalidrawSceneElements
 78: ): Set<string> {
 79:   const activeFileIds = new Set<string>()
 80:   for (const element of elements) {
 81:     if (
 82:       element.type === "image" &&
 83:       !element.isDeleted &&
 84:       element.fileId !== null &&
 85:       WORKSPACE_FILE_ID_SCHEMA.safeParse(element.fileId).success
 86:     ) {
 87:       activeFileIds.add(element.fileId)
 88:     }
 89:   }
 90:   return activeFileIds
 91: }
 92: 
 93: export function toExcalidrawBinaryFileData(
 94:   file: CachedWorkspaceFile
 95: ): BinaryFileData {
 96:   return {
 97:     id: file.id as BinaryFileData["id"],
 98:     mimeType: file.mimeType,
 99:     dataURL: file.dataURL as BinaryFileData["dataURL"],
100:     created: file.created,
101:   }
102: }
103: 
104: export function toCachedWorkspaceFile(
105:   fileData: BinaryFileData
106: ): CachedWorkspaceFile | null {
107:   if (!WORKSPACE_FILE_ID_SCHEMA.safeParse(fileData.id).success) {
108:     return null
109:   }
110:   if (!isAllowedWorkspaceFileMimeType(fileData.mimeType)) {
111:     return null
112:   }
113:   if (!fileData.dataURL.startsWith("data:")) {
114:     return null
115:   }
116: 
117:   return {
118:     id: fileData.id,
119:     mimeType: fileData.mimeType,
120:     dataURL: fileData.dataURL,
121:     created: fileData.created,
122:   }
123: }
```

## File: src/features/canvas/store/guest-editor-store.ts
```typescript
 1: import { createStore, type StoreApi } from "zustand/vanilla"
 2: 
 3: import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
 4: 
 5: export type GuestSaveStatus = "hydrating" | "empty" | "saving" | "saved-local"
 6: export type GuestHandoffStatus = "idle" | "saving" | "error"
 7: 
 8: export interface GuestEditorUIState {
 9:   canvasTheme: CanvasSurface
10:   boardMode: BoardMode
11:   hasElements: boolean
12:   saveStatus: GuestSaveStatus
13:   isSaveDialogOpen: boolean
14:   handoffStatus: GuestHandoffStatus
15:   handoffError: string | null
16:   setCanvasTheme: (surface: CanvasSurface) => void
17:   setBoardMode: (mode: BoardMode) => void
18:   markLocalSavePending: (hasElements: boolean) => void
19:   markLocalSaveCompleted: (hasElements: boolean) => void
20:   openSaveDialog: () => void
21:   closeSaveDialog: () => void
22:   markHandoffStarted: () => void
23:   markHandoffFailed: (message: string) => void
24:   hydrateGuestState: (params: {
25:     canvasTheme: CanvasSurface
26:     boardMode: BoardMode
27:     hasElements: boolean
28:     openSaveDialog: boolean
29:   }) => void
30: }
31: 
32: export type GuestEditorStore = StoreApi<GuestEditorUIState>
33: 
34: export function createGuestEditorStore(): GuestEditorStore {
35:   return createStore<GuestEditorUIState>((set) => ({
36:     canvasTheme: "DOT",
37:     boardMode: "LIGHT",
38:     hasElements: false,
39:     saveStatus: "hydrating",
40:     isSaveDialogOpen: false,
41:     handoffStatus: "idle",
42:     handoffError: null,
43: 
44:     setCanvasTheme: (canvasTheme) => set({ canvasTheme }),
45:     setBoardMode: (boardMode) => set({ boardMode }),
46:     markLocalSavePending: (hasElements) =>
47:       set({
48:         hasElements,
49:         saveStatus: hasElements ? "saving" : "empty",
50:       }),
51:     markLocalSaveCompleted: (hasElements) =>
52:       set({
53:         hasElements,
54:         saveStatus: hasElements ? "saved-local" : "empty",
55:       }),
56:     openSaveDialog: () =>
57:       set({
58:         isSaveDialogOpen: true,
59:         handoffStatus: "idle",
60:         handoffError: null,
61:       }),
62:     closeSaveDialog: () =>
63:       set((state) =>
64:         state.handoffStatus === "saving"
65:           ? state
66:           : {
67:               isSaveDialogOpen: false,
68:               handoffStatus: "idle",
69:               handoffError: null,
70:             }
71:       ),
72:     markHandoffStarted: () =>
73:       set({
74:         handoffStatus: "saving",
75:         handoffError: null,
76:       }),
77:     markHandoffFailed: (handoffError) =>
78:       set({
79:         handoffStatus: "error",
80:         handoffError,
81:       }),
82:     hydrateGuestState: ({
83:       canvasTheme,
84:       boardMode,
85:       hasElements,
86:       openSaveDialog,
87:     }) =>
88:       set({
89:         canvasTheme,
90:         boardMode,
91:         hasElements,
92:         saveStatus: hasElements ? "saved-local" : "empty",
93:         isSaveDialogOpen: openSaveDialog,
94:       }),
95:   }))
96: }
```

## File: src/features/cloudinary/client/workspace-file-api.ts
```typescript
 1: "use client"
 2: 
 3: import {
 4:   type CachedWorkspaceFile,
 5:   convertBlobToDataUrl,
 6:   convertDataUrlToBlob,
 7:   isAllowedWorkspaceFileMimeType,
 8:   MAX_WORKSPACE_FILE_BYTES,
 9:   type UploadWorkspaceFileResponse,
10: } from "@/features/cloudinary/lib/constants"
11: 
12: export async function uploadWorkspaceBoardFile(params: {
13:   boardSlug: string
14:   file: CachedWorkspaceFile
15: }): Promise<UploadWorkspaceFileResponse> {
16:   const blob = convertDataUrlToBlob(params.file.dataURL, params.file.mimeType)
17:   if (!blob) {
18:     return {
19:       ok: false,
20:       code: "INVALID_FILE",
21:       error: "Could not encode image for upload.",
22:     }
23:   }
24: 
25:   if (blob.size > MAX_WORKSPACE_FILE_BYTES) {
26:     return {
27:       ok: false,
28:       code: "INVALID_FILE",
29:       error: "Image exceeds the 5 MB upload limit.",
30:     }
31:   }
32: 
33:   const formData = new FormData()
34:   formData.append("fileId", params.file.id)
35:   formData.append("file", blob, params.file.id)
36: 
37:   const response = await fetch(
38:     `/api/workspace/${encodeURIComponent(params.boardSlug)}/files`,
39:     {
40:       method: "POST",
41:       body: formData,
42:     }
43:   )
44: 
45:   return (await response.json()) as UploadWorkspaceFileResponse
46: }
47: 
48: export async function downloadWorkspaceBoardFile(params: {
49:   boardSlug: string
50:   fileId: string
51: }): Promise<CachedWorkspaceFile | null> {
52:   const response = await fetch(
53:     `/api/workspace/${encodeURIComponent(params.boardSlug)}/files/${encodeURIComponent(params.fileId)}`
54:   )
55: 
56:   if (!response.ok) {
57:     return null
58:   }
59: 
60:   const rawContentType = response.headers
61:     .get("content-type")
62:     ?.split(";")[0]
63:     ?.trim()
64:   if (!rawContentType || !isAllowedWorkspaceFileMimeType(rawContentType)) {
65:     return null
66:   }
67: 
68:   const blob = await response.blob()
69:   const typedBlob =
70:     blob.type === rawContentType
71:       ? blob
72:       : new Blob([blob], { type: rawContentType })
73:   const dataURL = await convertBlobToDataUrl(typedBlob)
74: 
75:   return {
76:     id: params.fileId,
77:     mimeType: rawContentType,
78:     dataURL,
79:     created: Date.now(),
80:   }
81: }
```

## File: src/features/cloudinary/lib/constants.ts
```typescript
  1: import { z } from "zod"
  2: 
  3: export const MAX_WORKSPACE_FILE_BYTES = 5 * 1024 * 1024
  4: export const MAX_FILES_PER_WORKSPACE_BOARD = 50
  5: export const MAX_CONCURRENT_FILE_UPLOADS = 3
  6: 
  7: export const ALLOWED_WORKSPACE_FILE_MIME_TYPES = [
  8:   "image/png",
  9:   "image/jpeg",
 10:   "image/webp",
 11:   "image/gif",
 12:   "image/avif",
 13:   "image/svg+xml",
 14: ] as const
 15: 
 16: export type AllowedWorkspaceFileMimeType =
 17:   (typeof ALLOWED_WORKSPACE_FILE_MIME_TYPES)[number]
 18: 
 19: export const WORKSPACE_FILE_MIME_SCHEMA = z.enum(
 20:   ALLOWED_WORKSPACE_FILE_MIME_TYPES
 21: )
 22: 
 23: export const WORKSPACE_FILE_ID_SCHEMA = z
 24:   .string()
 25:   .min(8)
 26:   .max(128)
 27:   .regex(/^[a-zA-Z0-9_-]+$/)
 28: 
 29: export interface CachedWorkspaceFile {
 30:   id: string
 31:   mimeType: AllowedWorkspaceFileMimeType
 32:   dataURL: string
 33:   created: number
 34: }
 35: 
 36: export type UploadWorkspaceFileResponse =
 37:   | {
 38:       ok: true
 39:       fileId: string
 40:       mimeType: AllowedWorkspaceFileMimeType
 41:       size: number
 42:     }
 43:   | {
 44:       ok: false
 45:       code:
 46:         | "UNAUTHORIZED"
 47:         | "NOT_FOUND"
 48:         | "INVALID_FILE"
 49:         | "QUOTA_EXCEEDED"
 50:         | "UPLOAD_FAILED"
 51:       error: string
 52:     }
 53: 
 54: export function isAllowedWorkspaceFileMimeType(
 55:   mimeType: string
 56: ): mimeType is AllowedWorkspaceFileMimeType {
 57:   return WORKSPACE_FILE_MIME_SCHEMA.safeParse(mimeType).success
 58: }
 59: 
 60: export function convertDataUrlToBlob(
 61:   dataUrl: string,
 62:   fallbackMimeType: AllowedWorkspaceFileMimeType
 63: ): Blob | null {
 64:   const commaIndex = dataUrl.indexOf(",")
 65:   if (commaIndex === -1) {
 66:     return null
 67:   }
 68: 
 69:   const metadataPart = dataUrl.slice(0, commaIndex)
 70:   const payloadPart = dataUrl.slice(commaIndex + 1)
 71:   const mimeMatch = /^data:([^;]+);base64$/i.exec(metadataPart)
 72: 
 73:   if (!mimeMatch) {
 74:     return null
 75:   }
 76: 
 77:   const parsedMime = mimeMatch[1]
 78:   const resolvedMime =
 79:     parsedMime && isAllowedWorkspaceFileMimeType(parsedMime)
 80:       ? parsedMime
 81:       : fallbackMimeType
 82: 
 83:   try {
 84:     const binaryString = atob(payloadPart)
 85:     const bytes = new Uint8Array(binaryString.length)
 86:     for (let index = 0; index < binaryString.length; index += 1) {
 87:       bytes[index] = binaryString.charCodeAt(index)
 88:     }
 89:     return new Blob([bytes], { type: resolvedMime })
 90:   } catch {
 91:     return null
 92:   }
 93: }
 94: 
 95: export function convertBlobToDataUrl(blob: Blob): Promise<string> {
 96:   return new Promise((resolve, reject) => {
 97:     const reader = new FileReader()
 98:     reader.onload = () => {
 99:       if (typeof reader.result === "string") {
100:         resolve(reader.result)
101:       } else {
102:         reject(new Error("Could not convert file blob to data URL."))
103:       }
104:     }
105:     reader.onerror = () => {
106:       reject(reader.error ?? new Error("FileReader failed."))
107:     }
108:     reader.readAsDataURL(blob)
109:   })
110: }
```

## File: src/features/cloudinary/server/cloudinary-client.ts
```typescript
 1: import "server-only"
 2: 
 3: import { v2 as cloudinary } from "cloudinary"
 4: 
 5: import { env } from "@/env.config"
 6: 
 7: let isCloudinaryConfigured = false
 8: 
 9: export function getCloudinaryClient() {
10:   if (!isCloudinaryConfigured) {
11:     cloudinary.config({
12:       cloud_name: env.CLOUDINARY_CLOUD_NAME,
13:       api_key: env.CLOUDINARY_API_KEY,
14:       api_secret: env.CLOUDINARY_API_SECRET,
15:       secure: true,
16:     })
17:     isCloudinaryConfigured = true
18:   }
19: 
20:   return cloudinary
21: }
```

## File: src/features/icons/client/icon-search-api.ts
```typescript
 1: "use client"
 2: 
 3: import type { IconSearchResponse } from "@/features/icons/lib/types"
 4: 
 5: export async function fetchHugeiconsSearch(params: {
 6:   query: string
 7:   signal?: AbortSignal
 8: }): Promise<IconSearchResponse | null> {
 9:   const searchParams = new URLSearchParams()
10:   if (params.query.trim()) {
11:     searchParams.set("q", params.query.trim())
12:     searchParams.set("limit", "48")
13:   }
14: 
15:   const queryString = searchParams.toString()
16:   const endpoint = queryString
17:     ? `/api/icons/search?${queryString}`
18:     : "/api/icons/search"
19: 
20:   const response = await fetch(endpoint, { signal: params.signal })
21:   if (!response.ok) {
22:     return null
23:   }
24: 
25:   return (await response.json()) as IconSearchResponse
26: }
```

## File: src/features/icons/components/hugeicons-library-menu.tsx
```typescript
  1: "use client"
  2: 
  3: import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types"
  4: import {
  5:   Cancel01Icon,
  6:   Layers01Icon,
  7:   Loading03Icon,
  8:   Search01Icon,
  9:   Tick02Icon,
 10: } from "@hugeicons/core-free-icons"
 11: import { useCallback, useEffect, useId, useRef, useState } from "react"
 12: 
 13: import { Icon } from "@/components/ui/icons"
 14: import { fetchHugeiconsSearch } from "@/features/icons/client/icon-search-api"
 15: import {
 16:   readCachedCuratedIcons,
 17:   writeCachedCuratedIcons,
 18: } from "@/features/icons/lib/curated-cache"
 19: import {
 20:   insertHugeiconIntoExcalidraw,
 21:   recolorSelectedHugeicons,
 22: } from "@/features/icons/lib/insert-into-excalidraw"
 23: import {
 24:   type CatalogIconItem,
 25:   ICON_COLOR_SWATCHES,
 26:   type IconColorOptionId,
 27:   type IconNodeTuple,
 28:   resolveIconStrokeColor,
 29: } from "@/features/icons/lib/types"
 30: import type { BoardMode } from "@/features/workspace/lib/types"
 31: import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction"
 32: import { cn } from "@/lib/utils"
 33: 
 34: interface HugeiconsLibraryMenuProps {
 35:   boardMode: BoardMode
 36:   getExcalidrawApi: () => ExcalidrawImperativeAPI | null
 37: }
 38: 
 39: function IconNodePreview({
 40:   nodes,
 41:   color,
 42: }: {
 43:   nodes: readonly IconNodeTuple[]
 44:   color: string
 45: }) {
 46:   return (
 47:     <svg
 48:       aria-hidden="true"
 49:       viewBox="0 0 24 24"
 50:       width={18}
 51:       height={18}
 52:       fill="none"
 53:       stroke={color}
 54:       style={{ color }}
 55:       className="shrink-0"
 56:     >
 57:       {nodes.map(([tag, attrs], index) => {
 58:         const elementKey =
 59:           typeof attrs.key === "string" || typeof attrs.key === "number"
 60:             ? String(attrs.key)
 61:             : `${tag}-${index}`
 62:         const {
 63:           key: _ignoredKey,
 64:           stroke: rawStroke,
 65:           fill: rawFill,
 66:           ...restProps
 67:         } = attrs
 68: 
 69:         const resolvedStroke =
 70:           rawStroke === "none"
 71:             ? "none"
 72:             : rawStroke !== undefined
 73:               ? color
 74:               : undefined
 75:         const resolvedFill =
 76:           rawFill === "none"
 77:             ? "none"
 78:             : rawFill !== undefined
 79:               ? color
 80:               : undefined
 81: 
 82:         const normalizedProps = {
 83:           ...restProps,
 84:           ...(resolvedStroke !== undefined ? { stroke: resolvedStroke } : {}),
 85:           ...(resolvedFill !== undefined ? { fill: resolvedFill } : {}),
 86:           strokeWidth: 1.75,
 87:         }
 88: 
 89:         switch (tag) {
 90:           case "path":
 91:             return <path key={elementKey} {...normalizedProps} />
 92:           case "circle":
 93:             return <circle key={elementKey} {...normalizedProps} />
 94:           case "rect":
 95:             return <rect key={elementKey} {...normalizedProps} />
 96:           case "line":
 97:             return <line key={elementKey} {...normalizedProps} />
 98:           case "polyline":
 99:             return <polyline key={elementKey} {...normalizedProps} />
100:           case "polygon":
101:             return <polygon key={elementKey} {...normalizedProps} />
102:           case "ellipse":
103:             return <ellipse key={elementKey} {...normalizedProps} />
104:           default:
105:             return null
106:         }
107:       })}
108:     </svg>
109:   )
110: }
111: export function HugeiconsLibraryMenu({
112:   boardMode,
113:   getExcalidrawApi,
114: }: HugeiconsLibraryMenuProps) {
115:   const [isOpen, setIsOpen] = useState(false)
116:   const [searchQuery, setSearchQuery] = useState("")
117:   const [selectedColorId, setSelectedColorId] =
118:     useState<IconColorOptionId>("auto")
119:   const [curatedIcons, setCuratedIcons] = useState<CatalogIconItem[]>([])
120:   const [displayedIcons, setDisplayedIcons] = useState<CatalogIconItem[]>([])
121:   const [totalCatalogCount, setTotalCatalogCount] = useState<number>(0)
122:   const [isLoading, setIsLoading] = useState(false)
123:   const [lastInsertedLabel, setLastInsertedLabel] = useState<string | null>(
124:     null
125:   )
126: 
127:   const containerRef = useRef<HTMLDivElement>(null)
128:   const searchInputRef = useRef<HTMLInputElement>(null)
129:   const insertedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
130:   const popoverId = useId()
131:   const searchInputId = useId()
132: 
133:   const closeMenu = useCallback(() => setIsOpen(false), [])
134:   useDismissOnOutsideInteraction(containerRef, isOpen, closeMenu)
135: 
136:   const resolvedStrokeColor = resolveIconStrokeColor(selectedColorId, boardMode)
137: 
138:   useEffect(() => {
139:     return () => {
140:       if (insertedTimerRef.current !== null) {
141:         clearTimeout(insertedTimerRef.current)
142:       }
143:     }
144:   }, [])
145: 
146:   // Focus search input cleanly when popover opens
147:   useEffect(() => {
148:     if (!isOpen) {
149:       return
150:     }
151:     const frameId = requestAnimationFrame(() => {
152:       searchInputRef.current?.focus()
153:     })
154:     return () => cancelAnimationFrame(frameId)
155:   }, [isOpen])
156: 
157:   // Load 36 curated daily-used icons on first open (IndexedDB first, then refresh)
158:   useEffect(() => {
159:     if (!isOpen || curatedIcons.length > 0) {
160:       return
161:     }
162: 
163:     const abortController = new AbortController()
164:     let isCancelled = false
165: 
166:     async function loadCuratedDailyIcons() {
167:       const cached = await readCachedCuratedIcons()
168:       if (!isCancelled && cached && cached.icons.length > 0) {
169:         setCuratedIcons(cached.icons)
170:         setTotalCatalogCount(cached.totalCatalogCount)
171:         if (!searchQuery.trim()) {
172:           setDisplayedIcons(cached.icons)
173:         }
174:         return
175:       }
176: 
177:       setIsLoading(true)
178:       try {
179:         const result = await fetchHugeiconsSearch({
180:           query: "",
181:           signal: abortController.signal,
182:         })
183:         if (!isCancelled && result) {
184:           setCuratedIcons(result.icons)
185:           setTotalCatalogCount(result.totalCatalogCount)
186:           if (!searchQuery.trim()) {
187:             setDisplayedIcons(result.icons)
188:           }
189:           void writeCachedCuratedIcons({
190:             totalCatalogCount: result.totalCatalogCount,
191:             icons: result.icons,
192:           })
193:         }
194:       } catch {
195:         // Offline or aborted; keep empty/cached state cleanly.
196:       } finally {
197:         if (!isCancelled) {
198:           setIsLoading(false)
199:         }
200:       }
201:     }
202: 
203:     void loadCuratedDailyIcons()
204: 
205:     return () => {
206:       isCancelled = true
207:       abortController.abort()
208:     }
209:   }, [curatedIcons.length, isOpen, searchQuery])
210: 
211:   // Debounced full-catalog search when typing, instant curated reset when cleared
212:   useEffect(() => {
213:     if (!isOpen) {
214:       return
215:     }
216: 
217:     const trimmedQuery = searchQuery.trim()
218:     if (!trimmedQuery) {
219:       setDisplayedIcons(curatedIcons)
220:       setIsLoading(false)
221:       return
222:     }
223: 
224:     const normalized = trimmedQuery.toLowerCase()
225:     const localCuratedMatches = curatedIcons.filter((icon) =>
226:       `${icon.label} ${icon.category} ${icon.id}`
227:         .toLowerCase()
228:         .includes(normalized)
229:     )
230:     setDisplayedIcons(localCuratedMatches)
231: 
232:     const abortController = new AbortController()
233:     let isCancelled = false
234: 
235:     const debounceTimer = setTimeout(() => {
236:       setIsLoading(true)
237:       void fetchHugeiconsSearch({
238:         query: trimmedQuery,
239:         signal: abortController.signal,
240:       })
241:         .then((result) => {
242:           if (!isCancelled && result) {
243:             setDisplayedIcons(result.icons)
244:             setTotalCatalogCount(result.totalCatalogCount)
245:           }
246:         })
247:         .catch(() => {
248:           // Offline fallback: keep localCuratedMatches visible.
249:         })
250:         .finally(() => {
251:           if (!isCancelled) {
252:             setIsLoading(false)
253:           }
254:         })
255:     }, 200)
256: 
257:     return () => {
258:       isCancelled = true
259:       clearTimeout(debounceTimer)
260:       abortController.abort()
261:     }
262:   }, [curatedIcons, isOpen, searchQuery])
263: 
264:   function handleInsertIcon(icon: CatalogIconItem) {
265:     const api = getExcalidrawApi()
266:     if (!api) {
267:       return
268:     }
269: 
270:     insertHugeiconIntoExcalidraw({
271:       api,
272:       icon,
273:       hexColor: resolvedStrokeColor,
274:     })
275: 
276:     setLastInsertedLabel(icon.label)
277:     if (insertedTimerRef.current !== null) {
278:       clearTimeout(insertedTimerRef.current)
279:     }
280:     insertedTimerRef.current = setTimeout(() => {
281:       setLastInsertedLabel(null)
282:     }, 1400)
283:   }
284: 
285:   function handleSelectColorSwatch(swatchId: IconColorOptionId) {
286:     setSelectedColorId(swatchId)
287:     const api = getExcalidrawApi()
288:     if (!api) {
289:       return
290:     }
291: 
292:     const nextHex = resolveIconStrokeColor(swatchId, boardMode)
293:     const recoloredCount = recolorSelectedHugeicons({ api, hexColor: nextHex })
294:     if (recoloredCount > 0) {
295:       setLastInsertedLabel(
296:         recoloredCount === 1 ? "icon color" : `${recoloredCount} icons`
297:       )
298:       if (insertedTimerRef.current !== null) {
299:         clearTimeout(insertedTimerRef.current)
300:       }
301:       insertedTimerRef.current = setTimeout(() => {
302:         setLastInsertedLabel(null)
303:       }, 1400)
304:     }
305:   }
306:   return (
307:     <div ref={containerRef} className="relative">
308:       <button
309:         type="button"
310:         aria-label="Icons library"
311:         title="Icons library"
312:         aria-expanded={isOpen}
313:         aria-controls={popoverId}
314:         onClick={() => setIsOpen((currentlyOpen) => !currentlyOpen)}
315:         className="sketchspace-excalidraw-trigger"
316:       >
317:         <Icon
318:           icon={isOpen ? Cancel01Icon : Layers01Icon}
319:           size={16}
320:           strokeWidth={1.75}
321:         />
322:       </button>
323: 
324:       {isOpen ? (
325:         <div
326:           id={popoverId}
327:           role="dialog"
328:           aria-label="Hugeicons library"
329:           className="sketchspace-excalidraw-popover sketchspace-icon-library-popover"
330:         >
331:           <div className="space-y-3 p-3">
332:             <div className="flex items-center justify-between gap-2">
333:               <span className="sketchspace-excalidraw-label mb-0">
334:                 Icons Library
335:               </span>
336:               <span className="text-[10px] font-medium tabular-nums opacity-65">
337:                 {searchQuery.trim()
338:                   ? `${displayedIcons.length} results`
339:                   : `${curatedIcons.length} daily`}
340:               </span>
341:             </div>
342: 
343:             <div className="relative">
344:               <label htmlFor={searchInputId} className="sr-only">
345:                 Search icons
346:               </label>
347:               <Icon
348:                 icon={isLoading ? Loading03Icon : Search01Icon}
349:                 size={13}
350:                 strokeWidth={1.75}
351:                 className={cn(
352:                   "pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 opacity-60",
353:                   isLoading && "animate-spin"
354:                 )}
355:               />
356:               <input
357:                 ref={searchInputRef}
358:                 id={searchInputId}
359:                 type="search"
360:                 value={searchQuery}
361:                 onChange={(event) => setSearchQuery(event.target.value)}
362:                 placeholder={
363:                   totalCatalogCount > 0
364:                     ? `Search ${totalCatalogCount.toLocaleString()}+ icons...`
365:                     : "Search all icons..."
366:                 }
367:                 className="sketchspace-icon-search-input"
368:               />
369:             </div>
370: 
371:             <fieldset>
372:               <legend className="sketchspace-excalidraw-label">
373:                 Icon Color
374:               </legend>
375:               <div className="flex items-center gap-1.5">
376:                 {ICON_COLOR_SWATCHES.map((swatch) => {
377:                   const isSelected = selectedColorId === swatch.id
378:                   const dotHex = resolveIconStrokeColor(swatch.id, boardMode)
379:                   return (
380:                     <button
381:                       key={swatch.id}
382:                       type="button"
383:                       title={swatch.label}
384:                       aria-label={swatch.label}
385:                       aria-pressed={isSelected}
386:                       data-active={isSelected ? "true" : "false"}
387:                       onClick={() => handleSelectColorSwatch(swatch.id)}
388:                       className="sketchspace-icon-swatch-btn"
389:                     >
390:                       <span
391:                         aria-hidden="true"
392:                         style={{ backgroundColor: dotHex }}
393:                         className="size-3.5 rounded-full border border-black/20"
394:                       />
395:                     </button>
396:                   )
397:                 })}
398:               </div>
399:             </fieldset>
400: 
401:             <div className="sketchspace-icon-grid-scroll">
402:               {displayedIcons.length > 0 ? (
403:                 <div className="grid grid-cols-6 gap-1">
404:                   {displayedIcons.map((icon) => (
405:                     <button
406:                       key={icon.id}
407:                       type="button"
408:                       title={icon.label}
409:                       aria-label={`Insert ${icon.label} icon`}
410:                       onClick={() => handleInsertIcon(icon)}
411:                       className="sketchspace-icon-tile"
412:                     >
413:                       <IconNodePreview
414:                         nodes={icon.nodes}
415:                         color={resolvedStrokeColor}
416:                       />
417:                     </button>
418:                   ))}
419:                 </div>
420:               ) : (
421:                 <div className="flex h-28 items-center justify-center text-center text-[11px] opacity-65">
422:                   {isLoading
423:                     ? "Searching icons..."
424:                     : "No matching icons found."}
425:                 </div>
426:               )}
427:             </div>
428:           </div>
429: 
430:           <div className="sketchspace-excalidraw-footer flex items-center justify-between px-3 py-2 text-[11px]">
431:             <output className="inline-flex items-center gap-1.5">
432:               {lastInsertedLabel ? (
433:                 <>
434:                   <Icon
435:                     icon={Tick02Icon}
436:                     size={12}
437:                     strokeWidth={2}
438:                     className="text-emerald-600"
439:                   />
440:                   <span>Added {lastInsertedLabel}</span>
441:                 </>
442:               ) : (
443:                 <span className="opacity-65">Click an icon to add</span>
444:               )}
445:             </output>
446:             <span className="text-[10px] uppercase tracking-wider opacity-55">
447:               SVG
448:             </span>
449:           </div>
450:         </div>
451:       ) : null}
452:     </div>
453:   )
454: }
```

## File: src/features/icons/lib/curated-cache.ts
```typescript
 1: import { get, set } from "idb-keyval"
 2: 
 3: import type { CatalogIconItem } from "@/features/icons/lib/types"
 4: 
 5: const CURATED_ICONS_CACHE_KEY = "sketchspace:hugeicons-curated:v1"
 6: 
 7: interface CachedCuratedIconsRecord {
 8:   totalCatalogCount: number
 9:   icons: CatalogIconItem[]
10:   cachedAt: number
11: }
12: 
13: export async function readCachedCuratedIcons(): Promise<CachedCuratedIconsRecord | null> {
14:   if (typeof window === "undefined") {
15:     return null
16:   }
17: 
18:   try {
19:     const stored = await get<unknown>(CURATED_ICONS_CACHE_KEY)
20:     if (
21:       typeof stored !== "object" ||
22:       stored === null ||
23:       !("icons" in stored) ||
24:       !Array.isArray(stored.icons)
25:     ) {
26:       return null
27:     }
28:     return stored as CachedCuratedIconsRecord
29:   } catch {
30:     return null
31:   }
32: }
33: 
34: export async function writeCachedCuratedIcons(params: {
35:   totalCatalogCount: number
36:   icons: CatalogIconItem[]
37: }): Promise<void> {
38:   if (typeof window === "undefined") {
39:     return
40:   }
41: 
42:   try {
43:     const record: CachedCuratedIconsRecord = {
44:       totalCatalogCount: params.totalCatalogCount,
45:       icons: params.icons,
46:       cachedAt: Date.now(),
47:     }
48:     await set(CURATED_ICONS_CACHE_KEY, record)
49:   } catch {
50:     // Ignore restricted browser storage contexts.
51:   }
52: }
```

## File: src/features/icons/lib/insert-into-excalidraw.ts
```typescript
  1: "use client"
  2: 
  3: import {
  4:   CaptureUpdateAction,
  5:   convertToExcalidrawElements,
  6: } from "@excalidraw/excalidraw"
  7: import type {
  8:   BinaryFileData,
  9:   ExcalidrawImperativeAPI,
 10: } from "@excalidraw/excalidraw/types"
 11: 
 12: import {
 13:   buildDeterministicIconFileId,
 14:   type CatalogIconItem,
 15:   type IconNodeTuple,
 16:   serializeIconNodesToSvgDataUrl,
 17: } from "@/features/icons/lib/types"
 18: 
 19: const DEFAULT_INSERTED_ICON_SIZE_PX = 64
 20: const CASCADE_STEP_PX = 16
 21: const CASCADE_CYCLE = 5
 22: 
 23: let consecutiveInsertOffset = 0
 24: 
 25: interface StoredHugeiconMetadata {
 26:   id: string
 27:   nodes: readonly IconNodeTuple[]
 28: }
 29: 
 30: function extractHugeiconMetadata(
 31:   customData: unknown
 32: ): StoredHugeiconMetadata | null {
 33:   if (typeof customData !== "object" || customData === null) {
 34:     return null
 35:   }
 36:   const maybeHugeicon = (customData as Record<string, unknown>).hugeicon
 37:   if (typeof maybeHugeicon !== "object" || maybeHugeicon === null) {
 38:     return null
 39:   }
 40:   const candidate = maybeHugeicon as Record<string, unknown>
 41:   if (typeof candidate.id !== "string" || !Array.isArray(candidate.nodes)) {
 42:     return null
 43:   }
 44: 
 45:   return {
 46:     id: candidate.id,
 47:     nodes: candidate.nodes as readonly IconNodeTuple[],
 48:   }
 49: }
 50: 
 51: function createIconBinaryFile(
 52:   iconId: string,
 53:   nodes: readonly IconNodeTuple[],
 54:   hexColor: string
 55: ): BinaryFileData {
 56:   return {
 57:     id: buildDeterministicIconFileId(iconId, hexColor) as BinaryFileData["id"],
 58:     mimeType: "image/svg+xml",
 59:     dataURL: serializeIconNodesToSvgDataUrl(
 60:       nodes,
 61:       hexColor,
 62:       DEFAULT_INSERTED_ICON_SIZE_PX
 63:     ) as BinaryFileData["dataURL"],
 64:     created: Date.now(),
 65:   }
 66: }
 67: 
 68: export function insertHugeiconIntoExcalidraw(params: {
 69:   api: ExcalidrawImperativeAPI
 70:   icon: CatalogIconItem
 71:   hexColor: string
 72: }): void {
 73:   const { api, icon, hexColor } = params
 74:   const binaryFile = createIconBinaryFile(icon.id, icon.nodes, hexColor)
 75: 
 76:   api.addFiles([binaryFile])
 77: 
 78:   const appState = api.getAppState()
 79:   const zoomValue =
 80:     Number.isFinite(appState.zoom.value) && appState.zoom.value > 0
 81:       ? appState.zoom.value
 82:       : 1
 83: 
 84:   const viewportCenterX = -appState.scrollX + appState.width / (2 * zoomValue)
 85:   const viewportCenterY = -appState.scrollY + appState.height / (2 * zoomValue)
 86:   const cascadeDelta =
 87:     (consecutiveInsertOffset % CASCADE_CYCLE) * CASCADE_STEP_PX
 88:   consecutiveInsertOffset += 1
 89: 
 90:   const x = Math.round(
 91:     viewportCenterX - DEFAULT_INSERTED_ICON_SIZE_PX / 2 + cascadeDelta
 92:   )
 93:   const y = Math.round(
 94:     viewportCenterY - DEFAULT_INSERTED_ICON_SIZE_PX / 2 + cascadeDelta
 95:   )
 96: 
 97:   const [createdElement] = convertToExcalidrawElements([
 98:     {
 99:       type: "image",
100:       x,
101:       y,
102:       width: DEFAULT_INSERTED_ICON_SIZE_PX,
103:       height: DEFAULT_INSERTED_ICON_SIZE_PX,
104:       fileId: binaryFile.id,
105:       status: "saved",
106:     },
107:   ])
108: 
109:   if (!createdElement) {
110:     return
111:   }
112: 
113:   const elementWithMetadata = {
114:     ...createdElement,
115:     customData: {
116:       ...createdElement.customData,
117:       hugeicon: {
118:         id: icon.id,
119:         nodes: icon.nodes,
120:       } satisfies StoredHugeiconMetadata,
121:     },
122:   }
123: 
124:   api.updateScene({
125:     elements: [...api.getSceneElements(), elementWithMetadata],
126:     appState: {
127:       selectedElementIds: {
128:         [elementWithMetadata.id]: true,
129:       },
130:     },
131:     captureUpdate: CaptureUpdateAction.IMMEDIATELY,
132:   })
133: }
134: 
135: export function recolorSelectedHugeicons(params: {
136:   api: ExcalidrawImperativeAPI
137:   hexColor: string
138: }): number {
139:   const { api, hexColor } = params
140:   const selectedIds = api.getAppState().selectedElementIds
141:   const currentElements = api.getSceneElements()
142: 
143:   const filesToAdd: BinaryFileData[] = []
144:   let recoloredCount = 0
145: 
146:   const nextElements = currentElements.map((element) => {
147:     if (
148:       element.isDeleted ||
149:       element.type !== "image" ||
150:       !selectedIds[element.id]
151:     ) {
152:       return element
153:     }
154: 
155:     const hugeicon = extractHugeiconMetadata(element.customData)
156:     if (!hugeicon) {
157:       return element
158:     }
159: 
160:     const nextBinaryFile = createIconBinaryFile(
161:       hugeicon.id,
162:       hugeicon.nodes,
163:       hexColor
164:     )
165:     if (element.fileId === nextBinaryFile.id) {
166:       return element
167:     }
168: 
169:     filesToAdd.push(nextBinaryFile)
170:     recoloredCount += 1
171: 
172:     return {
173:       ...element,
174:       fileId: nextBinaryFile.id,
175:       version: element.version + 1,
176:       versionNonce: Math.floor(Math.random() * 2_147_483_647),
177:       updated: Date.now(),
178:     }
179:   })
180: 
181:   if (recoloredCount === 0) {
182:     return 0
183:   }
184: 
185:   api.addFiles(filesToAdd)
186:   api.updateScene({
187:     elements: nextElements,
188:     captureUpdate: CaptureUpdateAction.IMMEDIATELY,
189:   })
190: 
191:   return recoloredCount
192: }
```

## File: src/features/icons/lib/types.ts
```typescript
  1: import type { BoardMode } from "@/features/workspace/lib/types"
  2: 
  3: export type IconNodeTuple = readonly [
  4:   tag: string,
  5:   attrs: Record<string, string | number>,
  6: ]
  7: 
  8: export interface CatalogIconItem {
  9:   id: string
 10:   label: string
 11:   category: string
 12:   nodes: readonly IconNodeTuple[]
 13: }
 14: 
 15: export interface IconSearchResponse {
 16:   ok: true
 17:   query: string
 18:   totalCatalogCount: number
 19:   icons: CatalogIconItem[]
 20: }
 21: 
 22: export type IconColorOptionId =
 23:   | "auto"
 24:   | "ink"
 25:   | "terracotta"
 26:   | "forest"
 27:   | "slate"
 28:   | "amber"
 29:   | "chalk"
 30: 
 31: export interface IconColorSwatch {
 32:   id: IconColorOptionId
 33:   label: string
 34:   hex: string | null
 35:   previewClass: string
 36: }
 37: 
 38: export const ICON_COLOR_SWATCHES: readonly IconColorSwatch[] = [
 39:   {
 40:     id: "auto",
 41:     label: "Auto ink",
 42:     hex: null,
 43:     previewClass: "bg-foreground",
 44:   },
 45:   {
 46:     id: "ink",
 47:     label: "Ink",
 48:     hex: "#18181B",
 49:     previewClass: "bg-[#18181B]",
 50:   },
 51:   {
 52:     id: "terracotta",
 53:     label: "Terracotta",
 54:     hex: "#B84A39",
 55:     previewClass: "bg-[#B84A39]",
 56:   },
 57:   {
 58:     id: "forest",
 59:     label: "Forest",
 60:     hex: "#2D5A4C",
 61:     previewClass: "bg-[#2D5A4C]",
 62:   },
 63:   {
 64:     id: "slate",
 65:     label: "Slate",
 66:     hex: "#434E6B",
 67:     previewClass: "bg-[#434E6B]",
 68:   },
 69:   {
 70:     id: "amber",
 71:     label: "Amber",
 72:     hex: "#B45309",
 73:     previewClass: "bg-[#B45309]",
 74:   },
 75:   {
 76:     id: "chalk",
 77:     label: "Chalk",
 78:     hex: "#F5F5F4",
 79:     previewClass: "bg-[#F5F5F4]",
 80:   },
 81: ]
 82: 
 83: const SVG_ATTR_NAME_MAP: Record<string, string> = {
 84:   strokeWidth: "stroke-width",
 85:   strokeLinecap: "stroke-linecap",
 86:   strokeLinejoin: "stroke-linejoin",
 87:   strokeMiterlimit: "stroke-miterlimit",
 88:   strokeDasharray: "stroke-dasharray",
 89:   strokeDashoffset: "stroke-dashoffset",
 90:   strokeOpacity: "stroke-opacity",
 91:   fillRule: "fill-rule",
 92:   clipRule: "clip-rule",
 93:   fillOpacity: "fill-opacity",
 94: }
 95: 
 96: const ALLOWED_SVG_CHILD_TAGS = new Set([
 97:   "path",
 98:   "circle",
 99:   "rect",
100:   "line",
101:   "polyline",
102:   "polygon",
103:   "ellipse",
104: ])
105: 
106: function escapeXmlAttribute(value: string): string {
107:   return value
108:     .replaceAll("&", "&amp;")
109:     .replaceAll('"', "&quot;")
110:     .replaceAll("<", "&lt;")
111:     .replaceAll(">", "&gt;")
112: }
113: 
114: export function resolveIconStrokeColor(
115:   swatchId: IconColorOptionId,
116:   boardMode: BoardMode
117: ): string {
118:   const matched = ICON_COLOR_SWATCHES.find((swatch) => swatch.id === swatchId)
119:   if (matched?.hex) {
120:     return matched.hex
121:   }
122: 
123:   switch (boardMode) {
124:     case "DARK":
125:       return "#F5F5F4"
126:     case "GREEN":
127:       return "#E8F3EC"
128:     case "LIGHT":
129:       return "#18181B"
130:   }
131: }
132: 
133: export function buildDeterministicIconFileId(
134:   iconId: string,
135:   hexColor: string
136: ): string {
137:   const safeName = iconId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 96)
138:   const safeHex =
139:     hexColor.replace(/[^a-fA-F0-9]/g, "").toLowerCase() || "18181b"
140:   return `hi_${safeName}_${safeHex}`.slice(0, 128)
141: }
142: export function serializeIconNodesToSvgDataUrl(
143:   nodes: readonly IconNodeTuple[],
144:   hexColor: string,
145:   sizePx = 64
146: ): string {
147:   const childElements = nodes
148:     .filter(([tag]) => ALLOWED_SVG_CHILD_TAGS.has(tag))
149:     .map(([tag, attrs]) => {
150:       const serializedAttrs: string[] = []
151:       let hasExplicitStroke = false
152:       let hasVisibleFill = false
153: 
154:       for (const [rawKey, rawValue] of Object.entries(attrs)) {
155:         if (rawKey === "key") {
156:           continue
157:         }
158: 
159:         const attrName = SVG_ATTR_NAME_MAP[rawKey] ?? rawKey
160:         let attrValue = String(rawValue)
161: 
162:         if (attrName === "stroke") {
163:           hasExplicitStroke = true
164:           if (attrValue !== "none") {
165:             attrValue = hexColor
166:           }
167:         } else if (attrName === "fill") {
168:           if (attrValue !== "none") {
169:             hasVisibleFill = true
170:             attrValue = hexColor
171:           }
172:         } else if (attrName === "stroke-width") {
173:           attrValue = "1.75"
174:         }
175: 
176:         serializedAttrs.push(`${attrName}="${escapeXmlAttribute(attrValue)}"`)
177:       }
178: 
179:       if (!hasExplicitStroke && !hasVisibleFill) {
180:         serializedAttrs.push(`stroke="${escapeXmlAttribute(hexColor)}"`)
181:       }
182: 
183:       return `<${tag} ${serializedAttrs.join(" ")} />`
184:     })
185:     .join("")
186: 
187:   const svgMarkup = [
188:     `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${sizePx}" height="${sizePx}" fill="none" stroke="${escapeXmlAttribute(hexColor)}" color="${escapeXmlAttribute(hexColor)}">`,
189:     childElements,
190:     "</svg>",
191:   ].join("")
192: 
193:   const bytes = new TextEncoder().encode(svgMarkup)
194:   let binary = ""
195:   for (const byte of bytes) {
196:     binary += String.fromCharCode(byte)
197:   }
198: 
199:   return `data:image/svg+xml;base64,${btoa(binary)}`
200: }
```

## File: src/features/icons/server/hugeicons-catalog.ts
```typescript
  1: import "server-only"
  2: 
  3: import * as HugeiconsCore from "@hugeicons/core-free-icons"
  4: 
  5: import type { CatalogIconItem, IconNodeTuple } from "@/features/icons/lib/types"
  6: 
  7: interface IndexedCatalogEntry {
  8:   item: CatalogIconItem
  9:   searchTokens: string
 10:   normalizedName: string
 11: }
 12: 
 13: interface CuratedIconSpec {
 14:   preferredExports: readonly string[]
 15:   fallbackTerms: readonly string[]
 16:   label: string
 17:   category: string
 18: }
 19: 
 20: // 36 daily-used diagram, workflow, and product icons loaded by default
 21: const CURATED_DAILY_ICON_SPECS: readonly CuratedIconSpec[] = [
 22:   {
 23:     preferredExports: ["Home01Icon", "Home02Icon"],
 24:     fallbackTerms: ["home"],
 25:     label: "Home",
 26:     category: "Core",
 27:   },
 28:   {
 29:     preferredExports: ["UserIcon", "User02Icon"],
 30:     fallbackTerms: ["user"],
 31:     label: "User",
 32:     category: "People",
 33:   },
 34:   {
 35:     preferredExports: ["UserGroupIcon", "UserMultipleIcon"],
 36:     fallbackTerms: ["user group"],
 37:     label: "Team",
 38:     category: "People",
 39:   },
 40:   {
 41:     preferredExports: ["Search01Icon", "Search02Icon"],
 42:     fallbackTerms: ["search"],
 43:     label: "Search",
 44:     category: "Core",
 45:   },
 46:   {
 47:     preferredExports: ["Settings01Icon", "Settings02Icon"],
 48:     fallbackTerms: ["settings"],
 49:     label: "Settings",
 50:     category: "Core",
 51:   },
 52:   {
 53:     preferredExports: ["Tick02Icon", "CheckmarkCircle01Icon"],
 54:     fallbackTerms: ["tick", "checkmark"],
 55:     label: "Check",
 56:     category: "Status",
 57:   },
 58:   {
 59:     preferredExports: ["Alert02Icon", "AlertCircleIcon"],
 60:     fallbackTerms: ["alert"],
 61:     label: "Alert",
 62:     category: "Status",
 63:   },
 64:   {
 65:     preferredExports: ["InformationCircleIcon", "HelpCircleIcon"],
 66:     fallbackTerms: ["information"],
 67:     label: "Info",
 68:     category: "Status",
 69:   },
 70:   {
 71:     preferredExports: ["StarIcon", "StarCircleIcon"],
 72:     fallbackTerms: ["star"],
 73:     label: "Star",
 74:     category: "Core",
 75:   },
 76:   {
 77:     preferredExports: ["FavouriteIcon", "HeartCheckIcon"],
 78:     fallbackTerms: ["favourite", "heart"],
 79:     label: "Heart",
 80:     category: "Core",
 81:   },
 82:   {
 83:     preferredExports: ["Bookmark01Icon", "Bookmark02Icon"],
 84:     fallbackTerms: ["bookmark"],
 85:     label: "Bookmark",
 86:     category: "Core",
 87:   },
 88:   {
 89:     preferredExports: ["Mail01Icon", "Mail02Icon"],
 90:     fallbackTerms: ["mail"],
 91:     label: "Mail",
 92:     category: "Comm",
 93:   },
 94:   {
 95:     preferredExports: ["Message01Icon", "Comment01Icon"],
 96:     fallbackTerms: ["message", "chat"],
 97:     label: "Message",
 98:     category: "Comm",
 99:   },
100:   {
101:     preferredExports: ["Notification01Icon", "Notification02Icon"],
102:     fallbackTerms: ["notification"],
103:     label: "Bell",
104:     category: "Comm",
105:   },
106:   {
107:     preferredExports: ["Calendar01Icon", "Calendar03Icon"],
108:     fallbackTerms: ["calendar"],
109:     label: "Calendar",
110:     category: "Work",
111:   },
112:   {
113:     preferredExports: ["Clock01Icon", "Time01Icon"],
114:     fallbackTerms: ["clock"],
115:     label: "Clock",
116:     category: "Work",
117:   },
118:   {
119:     preferredExports: ["Folder01Icon", "Folder02Icon"],
120:     fallbackTerms: ["folder"],
121:     label: "Folder",
122:     category: "Files",
123:   },
124:   {
125:     preferredExports: ["File01Icon", "File02Icon"],
126:     fallbackTerms: ["file"],
127:     label: "File",
128:     category: "Files",
129:   },
130:   {
131:     preferredExports: ["CloudIcon", "CloudUploadIcon"],
132:     fallbackTerms: ["cloud"],
133:     label: "Cloud",
134:     category: "Tech",
135:   },
136:   {
137:     preferredExports: ["Database01Icon", "DatabaseIcon"],
138:     fallbackTerms: ["database"],
139:     label: "Database",
140:     category: "Tech",
141:   },
142:   {
143:     preferredExports: ["ServerStack01Icon", "HardDriveIcon"],
144:     fallbackTerms: ["server", "drive"],
145:     label: "Server",
146:     category: "Tech",
147:   },
148:   {
149:     preferredExports: ["SourceCodeIcon", "CodeIcon"],
150:     fallbackTerms: ["code"],
151:     label: "Code",
152:     category: "Tech",
153:   },
154:   {
155:     preferredExports: ["CommandLineIcon", "ComputerTerminal01Icon"],
156:     fallbackTerms: ["terminal", "command"],
157:     label: "Terminal",
158:     category: "Tech",
159:   },
160:   {
161:     preferredExports: ["Globe02Icon", "GlobeIcon"],
162:     fallbackTerms: ["globe"],
163:     label: "Web",
164:     category: "Tech",
165:   },
166:   {
167:     preferredExports: ["SquareLock01Icon", "LockIcon"],
168:     fallbackTerms: ["lock"],
169:     label: "Lock",
170:     category: "Security",
171:   },
172:   {
173:     preferredExports: ["Shield01Icon", "SecurityCheckIcon"],
174:     fallbackTerms: ["shield", "security"],
175:     label: "Shield",
176:     category: "Security",
177:   },
178:   {
179:     preferredExports: ["Key01Icon", "Key02Icon"],
180:     fallbackTerms: ["key"],
181:     label: "Key",
182:     category: "Security",
183:   },
184:   {
185:     preferredExports: ["Link01Icon", "Link02Icon"],
186:     fallbackTerms: ["link"],
187:     label: "Link",
188:     category: "Core",
189:   },
190:   {
191:     preferredExports: ["LaptopIcon", "ComputerIcon"],
192:     fallbackTerms: ["laptop", "computer"],
193:     label: "Laptop",
194:     category: "Devices",
195:   },
196:   {
197:     preferredExports: ["SmartPhone01Icon", "SmartphoneWifiIcon"],
198:     fallbackTerms: ["smartphone", "phone"],
199:     label: "Mobile",
200:     category: "Devices",
201:   },
202:   {
203:     preferredExports: ["Image01Icon", "Image02Icon"],
204:     fallbackTerms: ["image"],
205:     label: "Image",
206:     category: "Media",
207:   },
208:   {
209:     preferredExports: ["PlayCircleIcon", "Video01Icon"],
210:     fallbackTerms: ["play", "video"],
211:     label: "Video",
212:     category: "Media",
213:   },
214:   {
215:     preferredExports: ["Analytics01Icon", "ChartLineData01Icon"],
216:     fallbackTerms: ["analytics", "chart"],
217:     label: "Chart",
218:     category: "Work",
219:   },
220:   {
221:     preferredExports: ["Layers01Icon", "Layers02Icon"],
222:     fallbackTerms: ["layers"],
223:     label: "Layers",
224:     category: "Design",
225:   },
226:   {
227:     preferredExports: ["Idea01Icon", "BulbIcon"],
228:     fallbackTerms: ["idea", "bulb"],
229:     label: "Idea",
230:     category: "Work",
231:   },
232:   {
233:     preferredExports: ["Rocket01Icon", "RocketIcon"],
234:     fallbackTerms: ["rocket"],
235:     label: "Launch",
236:     category: "Work",
237:   },
238: ]
239: 
240: let cachedIndex: {
241:   allEntries: IndexedCatalogEntry[]
242:   curatedIcons: CatalogIconItem[]
243: } | null = null
244: 
245: function isIconNodeList(value: unknown): value is readonly IconNodeTuple[] {
246:   if (!Array.isArray(value) || value.length === 0) {
247:     return false
248:   }
249:   const first = value[0]
250:   return (
251:     Array.isArray(first) &&
252:     first.length === 2 &&
253:     typeof first[0] === "string" &&
254:     typeof first[1] === "object" &&
255:     first[1] !== null
256:   )
257: }
258: 
259: function formatExportNameToLabel(exportName: string): string {
260:   return exportName
261:     .replace(/Icon$/, "")
262:     .replace(/([a-z])([A-Z])/g, "$1 $2")
263:     .replace(/([a-zA-Z])(\d+)/g, "$1 $2")
264:     .replace(/\s+0?\d+$/, "")
265:     .trim()
266: }
267: 
268: function buildCatalogIndex() {
269:   if (cachedIndex) {
270:     return cachedIndex
271:   }
272: 
273:   const allEntries: IndexedCatalogEntry[] = []
274:   const byExportName = new Map<string, IndexedCatalogEntry>()
275: 
276:   for (const [exportName, exportValue] of Object.entries(HugeiconsCore)) {
277:     if (!exportName.endsWith("Icon") || !isIconNodeList(exportValue)) {
278:       continue
279:     }
280: 
281:     const readableLabel = formatExportNameToLabel(exportName)
282:     const normalizedName = readableLabel.toLowerCase()
283:     const entry: IndexedCatalogEntry = {
284:       item: {
285:         id: exportName,
286:         label: readableLabel,
287:         category: "Hugeicons",
288:         nodes: exportValue,
289:       },
290:       normalizedName,
291:       searchTokens: `${normalizedName} ${exportName.toLowerCase()}`,
292:     }
293: 
294:     allEntries.push(entry)
295:     byExportName.set(exportName, entry)
296:   }
297: 
298:   const curatedIcons: CatalogIconItem[] = []
299:   const usedIds = new Set<string>()
300: 
301:   for (const spec of CURATED_DAILY_ICON_SPECS) {
302:     let matchedEntry: IndexedCatalogEntry | undefined
303: 
304:     for (const candidateName of spec.preferredExports) {
305:       const exact = byExportName.get(candidateName)
306:       if (exact && !usedIds.has(exact.item.id)) {
307:         matchedEntry = exact
308:         break
309:       }
310:     }
311: 
312:     if (!matchedEntry) {
313:       for (const term of spec.fallbackTerms) {
314:         const fallback = allEntries.find(
315:           (entry) =>
316:             !usedIds.has(entry.item.id) && entry.normalizedName.includes(term)
317:         )
318:         if (fallback) {
319:           matchedEntry = fallback
320:           break
321:         }
322:       }
323:     }
324: 
325:     if (matchedEntry) {
326:       usedIds.add(matchedEntry.item.id)
327:       curatedIcons.push({
328:         id: matchedEntry.item.id,
329:         label: spec.label,
330:         category: spec.category,
331:         nodes: matchedEntry.item.nodes,
332:       })
333:     }
334:   }
335: 
336:   cachedIndex = { allEntries, curatedIcons }
337:   return cachedIndex
338: }
339: 
340: export function getCuratedDailyIcons(): {
341:   totalCatalogCount: number
342:   icons: CatalogIconItem[]
343: } {
344:   const { allEntries, curatedIcons } = buildCatalogIndex()
345:   return {
346:     totalCatalogCount: allEntries.length,
347:     icons: curatedIcons,
348:   }
349: }
350: 
351: export function searchHugeiconsCatalog(params: {
352:   query: string
353:   limit: number
354: }): {
355:   totalCatalogCount: number
356:   icons: CatalogIconItem[]
357: } {
358:   const { allEntries, curatedIcons } = buildCatalogIndex()
359:   const normalizedQuery = params.query.trim().toLowerCase()
360: 
361:   if (!normalizedQuery) {
362:     return {
363:       totalCatalogCount: allEntries.length,
364:       icons: curatedIcons,
365:     }
366:   }
367: 
368:   const queryTerms = normalizedQuery.split(/\s+/).filter(Boolean)
369:   const exactMatches: CatalogIconItem[] = []
370:   const prefixMatches: CatalogIconItem[] = []
371:   const substringMatches: CatalogIconItem[] = []
372: 
373:   for (const entry of allEntries) {
374:     const matchesAllTerms = queryTerms.every((term) =>
375:       entry.searchTokens.includes(term)
376:     )
377:     if (!matchesAllTerms) {
378:       continue
379:     }
380: 
381:     if (entry.normalizedName === normalizedQuery) {
382:       exactMatches.push(entry.item)
383:     } else if (entry.normalizedName.startsWith(normalizedQuery)) {
384:       prefixMatches.push(entry.item)
385:     } else {
386:       substringMatches.push(entry.item)
387:     }
388:   }
389: 
390:   return {
391:     totalCatalogCount: allEntries.length,
392:     icons: [...exactMatches, ...prefixMatches, ...substringMatches].slice(
393:       0,
394:       params.limit
395:     ),
396:   }
397: }
```

## File: src/features/workspace/components/create-board-prompt-dialog.tsx
```typescript
  1: "use client"
  2: 
  3: import { Cancel01Icon } from "@hugeicons/core-free-icons"
  4: import {
  5:   type PointerEvent,
  6:   type SubmitEvent,
  7:   useEffect,
  8:   useId,
  9:   useRef,
 10:   useState,
 11: } from "react"
 12: 
 13: import { Icon } from "@/components/ui/icons"
 14: import {
 15:   useIsWorkspaceMutationPending,
 16:   useWorkspaceActions,
 17:   useWorkspaceUIStore,
 18: } from "@/features/workspace/context/workspace-provider"
 19: import {
 20:   BOARD_NAME_MAX_LENGTH,
 21:   DEFAULT_BOARD_NAME,
 22:   KEYBOARD_FOCUS_OUTLINE,
 23:   STARTER_LAYOUT_OPTIONS,
 24: } from "@/features/workspace/lib/constants"
 25: import type { SketchPreset } from "@/generated/client"
 26: import { cn } from "@/lib/utils"
 27: 
 28: function resolveStarterLayoutLabel(preset: SketchPreset): string | null {
 29:   if (preset === "BLANK") {
 30:     return null
 31:   }
 32: 
 33:   return (
 34:     STARTER_LAYOUT_OPTIONS.find((option) => option.value === preset)?.label ??
 35:     null
 36:   )
 37: }
 38: 
 39: function CreateBoardPromptForm({
 40:   starterPreset,
 41: }: {
 42:   starterPreset: SketchPreset
 43: }) {
 44:   const { createBoard } = useWorkspaceActions()
 45:   const isMutationPending = useIsWorkspaceMutationPending()
 46:   const closeCreateBoardPrompt = useWorkspaceUIStore(
 47:     (state) => state.closeCreateBoardPrompt
 48:   )
 49: 
 50:   const [boardName, setBoardName] = useState("")
 51:   const dialogRef = useRef<HTMLDialogElement>(null)
 52:   const nameInputRef = useRef<HTMLInputElement>(null)
 53:   const dialogTitleId = useId()
 54:   const nameInputId = useId()
 55: 
 56:   useEffect(() => {
 57:     const dialogElement = dialogRef.current
 58:     if (dialogElement && !dialogElement.open) {
 59:       dialogElement.showModal()
 60:     }
 61:     const frameId = requestAnimationFrame(() => {
 62:       nameInputRef.current?.focus()
 63:     })
 64:     return () => cancelAnimationFrame(frameId)
 65:   }, [])
 66: 
 67:   const starterLayoutLabel = resolveStarterLayoutLabel(starterPreset)
 68: 
 69:   function handleFormSubmit(event: SubmitEvent<HTMLFormElement>) {
 70:     event.preventDefault()
 71:     createBoard({
 72:       name: boardName.trim() || DEFAULT_BOARD_NAME,
 73:       sketchPreset: starterPreset,
 74:     })
 75:   }
 76: 
 77:   function handleBackdropPointerDown(event: PointerEvent<HTMLDialogElement>) {
 78:     if (event.target === dialogRef.current) {
 79:       closeCreateBoardPrompt()
 80:     }
 81:   }
 82: 
 83:   return (
 84:     <dialog
 85:       ref={dialogRef}
 86:       aria-labelledby={dialogTitleId}
 87:       onClose={closeCreateBoardPrompt}
 88:       onPointerDown={handleBackdropPointerDown}
 89:       className="m-auto w-full max-w-[calc(100%-2rem)] border border-border bg-popover p-0 text-popover-foreground shadow-xl backdrop:bg-foreground/35 backdrop:backdrop-blur-[2px] sm:max-w-sm"
 90:     >
 91:       <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
 92:         <div className="flex min-w-0 items-center gap-2">
 93:           <h2
 94:             id={dialogTitleId}
 95:             className="truncate text-sm font-semibold tracking-tight"
 96:           >
 97:             New sketchboard
 98:           </h2>
 99:           {starterLayoutLabel ? (
100:             <span className="shrink-0 border border-border bg-paper px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
101:               {starterLayoutLabel}
102:             </span>
103:           ) : null}
104:         </div>
105:         <button
106:           type="button"
107:           onClick={closeCreateBoardPrompt}
108:           aria-label="Close dialog"
109:           className={cn(
110:             "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
111:             KEYBOARD_FOCUS_OUTLINE
112:           )}
113:         >
114:           <Icon icon={Cancel01Icon} size={16} strokeWidth={1.75} />
115:         </button>
116:       </div>
117: 
118:       <form onSubmit={handleFormSubmit} className="space-y-4 p-4">
119:         <div>
120:           <label
121:             htmlFor={nameInputId}
122:             className="mb-1.5 block text-xs font-medium text-foreground"
123:           >
124:             Board name
125:           </label>
126:           <input
127:             ref={nameInputRef}
128:             id={nameInputId}
129:             type="text"
130:             value={boardName}
131:             maxLength={BOARD_NAME_MAX_LENGTH}
132:             onChange={(event) => setBoardName(event.target.value)}
133:             placeholder="e.g. API Gateway Architecture"
134:             className={cn(
135:               "h-9 w-full border border-input bg-card px-3 text-xs text-foreground transition-colors placeholder:text-muted-foreground focus:border-foreground",
136:               KEYBOARD_FOCUS_OUTLINE
137:             )}
138:           />
139:         </div>
140: 
141:         <div className="flex items-center justify-end gap-2 border-t border-border pt-3.5">
142:           <button
143:             type="button"
144:             onClick={closeCreateBoardPrompt}
145:             className={cn(
146:               "border border-input bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent",
147:               KEYBOARD_FOCUS_OUTLINE
148:             )}
149:           >
150:             Cancel
151:           </button>
152:           <button
153:             type="submit"
154:             disabled={isMutationPending}
155:             className={cn(
156:               "bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
157:               KEYBOARD_FOCUS_OUTLINE
158:             )}
159:           >
160:             {isMutationPending ? "Creating..." : "Create"}
161:           </button>
162:         </div>
163:       </form>
164:     </dialog>
165:   )
166: }
167: 
168: export function CreateBoardPromptDialog() {
169:   const pendingCreateBoardPreset = useWorkspaceUIStore(
170:     (state) => state.pendingCreateBoardPreset
171:   )
172: 
173:   if (pendingCreateBoardPreset === null) {
174:     return null
175:   }
176: 
177:   return <CreateBoardPromptForm starterPreset={pendingCreateBoardPreset} />
178: }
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
 9:     `\n[sketchspace] This repository requires pnpm (detected: ${detected}).\n` +
10:       "Run `pnpm install` instead.\n\n"
11:   )
12:   process.exit(1)
13: }
```

## File: src/app/privacy/page.tsx
```typescript
  1: import { ArrowLeft01Icon } from "@hugeicons/core-free-icons"
  2: import type { Metadata } from "next"
  3: import Link from "next/link"
  4: 
  5: import { Icon } from "@/components/ui/icons"
  6: import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants"
  7: 
  8: export const metadata: Metadata = {
  9:   title: "Privacy Policy | SketchSpace",
 10:   description:
 11:     "How SketchSpace handles local browser storage, authentication, and cloud board assets.",
 12: }
 13: 
 14: const PRIVACY_SECTIONS = [
 15:   {
 16:     id: "local-first",
 17:     title: "1. Guest Mode & Local Browser Storage",
 18:     body: "When using SketchSpace without signing in, your drawings and pasted images stay exclusively in your browser's IndexedDB and are never uploaded to our servers.",
 19:   },
 20:   {
 21:     id: "account-data",
 22:     title: "2. Account & Authentication Data",
 23:     body: "When you sign in using Google or GitHub OAuth, we store your name, email address, profile avatar, and active session identifiers to authenticate your workspace access.",
 24:   },
 25:   {
 26:     id: "workspace-storage",
 27:     title: "3. Cloud Boards & Private Image Assets",
 28:     body: "Synced board JSON scenes are stored in PostgreSQL scoped to your workspace organization. Pasted images are stored in tenant-isolated private folders and delivered only after server-side session and workspace membership verification.",
 29:   },
 30:   {
 31:     id: "deletion",
 32:     title: "4. Automatic Pruning & Deletion",
 33:     body: "Images removed from a synced board are pruned from cloud storage automatically during scene sync. Permanently deleting a board from Trash purges its database scene and all associated cloud image assets. Signing out clears cached authenticated pages from your browser's offline cache.",
 34:   },
 35:   {
 36:     id: "third-parties",
 37:     title: "5. Infrastructure Providers",
 38:     body: "We rely only on essential infrastructure providers—PostgreSQL hosting for board metadata/scenes, Cloudinary for private image assets, and OAuth providers (Google/GitHub) for sign-in. We never sell your data or run third-party ad trackers.",
 39:   },
 40: ] as const
 41: 
 42: export default function PrivacyPage() {
 43:   return (
 44:     <main className="min-h-dvh bg-background px-4 py-10 text-foreground sm:px-6">
 45:       <article className="mx-auto max-w-2xl border border-border bg-card">
 46:         <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
 47:           <Link
 48:             href="/"
 49:             className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground"
 50:           >
 51:             <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
 52:             Back to Canvas
 53:           </Link>
 54:           <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
 55:             Effective Nov 2026
 56:           </span>
 57:         </header>
 58: 
 59:         <div className="border-b border-border bg-paper px-6 py-6">
 60:           <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
 61:             Legal
 62:           </p>
 63:           <h1 className="mt-1 text-lg font-semibold tracking-tight">
 64:             Privacy Policy
 65:           </h1>
 66:           <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
 67:             How SketchSpace stores your drawings locally and protects synced
 68:             cloud workspaces.
 69:           </p>
 70:         </div>
 71: 
 72:         <div className="divide-y divide-border">
 73:           {PRIVACY_SECTIONS.map((section) => (
 74:             <section key={section.id} className="px-6 py-5">
 75:               <h2 className="text-sm font-semibold tracking-tight">
 76:                 {section.title}
 77:               </h2>
 78:               <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
 79:                 {section.body}
 80:               </p>
 81:             </section>
 82:           ))}
 83:         </div>
 84: 
 85:         <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-paper px-6 py-4 text-xs">
 86:           <Link
 87:             href="/terms"
 88:             className="font-medium text-foreground underline underline-offset-4 outline-none hover:text-primary focus-visible:text-primary"
 89:           >
 90:             Read Terms of Service
 91:           </Link>
 92:           <Link
 93:             href={WORKSPACE_ROOT_PATH}
 94:             className="border border-border bg-card px-3 py-1.5 font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
 95:           >
 96:             Open Workspace
 97:           </Link>
 98:         </footer>
 99:       </article>
100:     </main>
101:   )
102: }
```

## File: src/app/terms/page.tsx
```typescript
  1: import { ArrowLeft01Icon } from "@hugeicons/core-free-icons"
  2: import type { Metadata } from "next"
  3: import Link from "next/link"
  4: 
  5: import { Icon } from "@/components/ui/icons"
  6: import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants"
  7: 
  8: export const metadata: Metadata = {
  9:   title: "Terms of Service | SketchSpace",
 10:   description:
 11:     "Terms governing the use of SketchSpace whiteboards and cloud workspaces.",
 12: }
 13: 
 14: const TERMS_SECTIONS = [
 15:   {
 16:     id: "service",
 17:     title: "1. Service Scope",
 18:     body: "SketchSpace provides an infinite-canvas whiteboard accessible locally in your browser without an account, and optionally synced to a cloud workspace when you sign in via Google or GitHub.",
 19:   },
 20:   {
 21:     id: "ownership",
 22:     title: "2. Your Content & Ownership",
 23:     body: "You retain full ownership of all diagrams, text, and images you create or upload to SketchSpace. We only store and process your boards and image assets to render, sync, and back up your workspace.",
 24:   },
 25:   {
 26:     id: "limits",
 27:     title: "3. Acceptable Use & Workspace Quotas",
 28:     body: "Do not upload unlawful, malicious, or infringing material or attempt to bypass tenant isolation or storage quotas. Cloud workspaces enforce per-board element, image size (5 MB), and file count limits to keep syncing fast and reliable.",
 29:   },
 30:   {
 31:     id: "availability",
 32:     title: "4. Local Storage & Availability",
 33:     body: "Guest scratchpads and offline edits are stored in your browser's IndexedDB. Clearing browser site data removes unsynced local drafts. While we aim for reliable cloud syncing, you should export critical diagrams periodically.",
 34:   },
 35:   {
 36:     id: "termination",
 37:     title: "5. Deletion & Account Closure",
 38:     body: "You may move boards to Trash or permanently delete them at any time. Permanently deleting a board removes its scene data and associated cloud image assets.",
 39:   },
 40: ] as const
 41: 
 42: export default function TermsPage() {
 43:   return (
 44:     <main className="min-h-dvh bg-background px-4 py-10 text-foreground sm:px-6">
 45:       <article className="mx-auto max-w-2xl border border-border bg-card">
 46:         <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
 47:           <Link
 48:             href="/"
 49:             className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground"
 50:           >
 51:             <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
 52:             Back to Canvas
 53:           </Link>
 54:           <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
 55:             Effective Nov 2026
 56:           </span>
 57:         </header>
 58: 
 59:         <div className="border-b border-border bg-paper px-6 py-6">
 60:           <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
 61:             Legal
 62:           </p>
 63:           <h1 className="mt-1 text-lg font-semibold tracking-tight">
 64:             Terms of Service
 65:           </h1>
 66:           <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
 67:             Simple terms for using SketchSpace locally and with cloud
 68:             workspaces.
 69:           </p>
 70:         </div>
 71: 
 72:         <div className="divide-y divide-border">
 73:           {TERMS_SECTIONS.map((section) => (
 74:             <section key={section.id} className="px-6 py-5">
 75:               <h2 className="text-sm font-semibold tracking-tight">
 76:                 {section.title}
 77:               </h2>
 78:               <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
 79:                 {section.body}
 80:               </p>
 81:             </section>
 82:           ))}
 83:         </div>
 84: 
 85:         <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-paper px-6 py-4 text-xs">
 86:           <Link
 87:             href="/privacy"
 88:             className="font-medium text-foreground underline underline-offset-4 outline-none hover:text-primary focus-visible:text-primary"
 89:           >
 90:             Read Privacy Policy
 91:           </Link>
 92:           <Link
 93:             href={WORKSPACE_ROOT_PATH}
 94:             className="border border-border bg-card px-3 py-1.5 font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
 95:           >
 96:             Open Workspace
 97:           </Link>
 98:         </footer>
 99:       </article>
100:     </main>
101:   )
102: }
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

## File: src/features/auth/components/sign-out-button.tsx
```typescript
 1: "use client"
 2: 
 3: import { Loading03Icon, Logout01Icon } from "@hugeicons/core-free-icons"
 4: import { useRouter } from "next/navigation"
 5: import { useState } from "react"
 6: 
 7: import { clearAuthenticatedPwaCache } from "@/components/pwa-registrar"
 8: import { Icon } from "@/components/ui/icons"
 9: import { cn } from "@/lib/utils"
10: 
11: interface SignOutButtonProps {
12:   className?: string
13: }
14: 
15: export function SignOutButton({ className }: SignOutButtonProps) {
16:   const router = useRouter()
17:   const [isSigningOut, setIsSigningOut] = useState(false)
18:   const [errorMessage, setErrorMessage] = useState<string | null>(null)
19: 
20:   async function handleSignOut() {
21:     if (isSigningOut) {
22:       return
23:     }
24: 
25:     setIsSigningOut(true)
26:     setErrorMessage(null)
27: 
28:     try {
29:       clearAuthenticatedPwaCache()
30: 
31:       const response = await fetch("/api/auth/sign-out", {
32:         method: "POST",
33:         headers: { "Content-Type": "application/json" },
34:         body: "{}",
35:       })
36: 
37:       if (!response.ok) {
38:         setErrorMessage("Could not sign out. Try again.")
39:         setIsSigningOut(false)
40:         return
41:       }
42: 
43:       router.replace("/auth")
44:       router.refresh()
45:     } catch {
46:       setErrorMessage("Network error while signing out.")
47:       setIsSigningOut(false)
48:     }
49:   }
50: 
51:   return (
52:     <div className="space-y-1.5">
53:       <button
54:         type="button"
55:         disabled={isSigningOut}
56:         onClick={() => {
57:           void handleSignOut()
58:         }}
59:         className={cn(
60:           "flex w-full items-center justify-between border border-border bg-paper px-3 py-2 text-xs font-medium text-foreground outline-none transition-colors hover:border-foreground hover:bg-card focus-visible:border-foreground disabled:opacity-60",
61:           className
62:         )}
63:       >
64:         <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
65:         <Icon
66:           icon={isSigningOut ? Loading03Icon : Logout01Icon}
67:           size={14}
68:           strokeWidth={1.75}
69:           className={cn(
70:             "text-muted-foreground",
71:             isSigningOut && "animate-spin"
72:           )}
73:         />
74:       </button>
75: 
76:       {errorMessage ? (
77:         <output className="block text-[11px] font-medium text-destructive">
78:           {errorMessage}
79:         </output>
80:       ) : null}
81:     </div>
82:   )
83: }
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

## File: src/features/canvas/components/board-conflict-banner.tsx
```typescript
 1: "use client"
 2: 
 3: import { Alert02Icon, RefreshIcon } from "@hugeicons/core-free-icons"
 4: import { useStore } from "zustand"
 5: 
 6: import { Icon } from "@/components/ui/icons"
 7: import type { BoardEditorStore } from "@/features/canvas/store/board-editor-store"
 8: 
 9: interface BoardConflictBannerProps {
10:   editorStore: BoardEditorStore
11:   onKeepLocalDraft: () => void
12:   onLoadCloudVersion: () => void
13: }
14: 
15: export function BoardConflictBanner({
16:   editorStore,
17:   onKeepLocalDraft,
18:   onLoadCloudVersion,
19: }: BoardConflictBannerProps) {
20:   const conflictSnapshot = useStore(
21:     editorStore,
22:     (state) => state.conflictSnapshot
23:   )
24: 
25:   if (!conflictSnapshot) {
26:     return null
27:   }
28: 
29:   return (
30:     <div
31:       role="alert"
32:       className="absolute left-1/2 top-3 z-40 flex w-[calc(100%-6rem)] max-w-xl -translate-x-1/2 flex-wrap items-center justify-between gap-3 border border-primary/40 bg-card px-4 py-2.5 text-xs text-foreground shadow-lg"
33:     >
34:       <div className="flex items-center gap-2">
35:         <Icon
36:           icon={Alert02Icon}
37:           size={15}
38:           strokeWidth={1.75}
39:           className="shrink-0 text-primary"
40:         />
41:         <span>
42:           A newer cloud version (v{conflictSnapshot.version}) exists from
43:           another device. Choose which version to keep.
44:         </span>
45:       </div>
46: 
47:       <div className="flex items-center gap-2">
48:         <button
49:           type="button"
50:           onClick={onLoadCloudVersion}
51:           className="inline-flex items-center gap-1.5 border border-border bg-paper px-2.5 py-1 text-[11px] font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
52:         >
53:           <Icon icon={RefreshIcon} size={13} strokeWidth={1.75} />
54:           Load cloud version
55:         </button>
56:         <button
57:           type="button"
58:           onClick={onKeepLocalDraft}
59:           className="bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90"
60:         >
61:           Keep my local changes
62:         </button>
63:       </div>
64:     </div>
65:   )
66: }
```

## File: src/features/canvas/components/board-editor-shell.tsx
```typescript
 1: "use client"
 2: 
 3: import dynamic from "next/dynamic"
 4: 
 5: import type { AuthorizedWorkspaceBoard } from "@/features/workspace/lib/types"
 6: 
 7: function BoardEditorLoadingFallback() {
 8:   return (
 9:     <main className="flex h-dvh w-full items-center justify-center bg-paper text-foreground">
10:       <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
11:         Loading sketchboard...
12:       </span>
13:     </main>
14:   )
15: }
16: 
17: const DynamicBoardEditorClient = dynamic(
18:   () => import("@/features/canvas/components/board-editor-client"),
19:   {
20:     ssr: false,
21:     loading: () => <BoardEditorLoadingFallback />,
22:   }
23: )
24: 
25: export function BoardEditorShell({
26:   board,
27: }: {
28:   board: AuthorizedWorkspaceBoard
29: }) {
30:   return <DynamicBoardEditorClient board={board} />
31: }
```

## File: src/features/canvas/components/board-settings-menu.tsx
```typescript
  1: "use client"
  2: 
  3: import {
  4:   Alert02Icon,
  5:   ArrowLeft01Icon,
  6:   Cancel01Icon,
  7:   CloudUploadIcon,
  8:   Loading03Icon,
  9:   Menu01Icon,
 10:   Tick02Icon,
 11:   WifiOff01Icon,
 12: } from "@hugeicons/core-free-icons"
 13: import Link from "next/link"
 14: import {
 15:   type KeyboardEvent,
 16:   useCallback,
 17:   useEffect,
 18:   useId,
 19:   useRef,
 20:   useState,
 21: } from "react"
 22: import { useStore } from "zustand"
 23: 
 24: import { Icon } from "@/components/ui/icons"
 25: import type { BoardSyncStatus } from "@/features/canvas/lib/canvas-scene-types"
 26: import type { BoardEditorStore } from "@/features/canvas/store/board-editor-store"
 27: import {
 28:   BOARD_MODE_OPTIONS,
 29:   BOARD_NAME_MAX_LENGTH,
 30:   CANVAS_SURFACE_OPTIONS,
 31:   WORKSPACE_ROOT_PATH,
 32: } from "@/features/workspace/lib/constants"
 33: import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
 34: import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction"
 35: import { cn } from "@/lib/utils"
 36: 
 37: interface BoardSettingsMenuProps {
 38:   organizationName: string
 39:   editorStore: BoardEditorStore
 40:   onRenameBoard: (nextName: string) => void
 41:   onChangeCanvasTheme: (nextSurface: CanvasSurface) => void
 42:   onChangeBoardMode: (nextMode: BoardMode) => void
 43:   onTriggerManualSync: () => void
 44: }
 45: 
 46: function getSyncStatusPresentation(syncStatus: BoardSyncStatus) {
 47:   switch (syncStatus) {
 48:     case "hydrating":
 49:       return {
 50:         label: "Loading board...",
 51:         dotClass: "bg-neutral-400",
 52:         icon: Loading03Icon,
 53:         spin: true,
 54:       }
 55:     case "synced":
 56:       return {
 57:         label: "Synced to cloud",
 58:         dotClass: "bg-emerald-500",
 59:         icon: Tick02Icon,
 60:         spin: false,
 61:       }
 62:     case "saved-local":
 63:       return {
 64:         label: "Saved locally",
 65:         dotClass: "bg-amber-500",
 66:         icon: CloudUploadIcon,
 67:         spin: false,
 68:       }
 69:     case "syncing":
 70:       return {
 71:         label: "Syncing...",
 72:         dotClass: "bg-indigo-500",
 73:         icon: Loading03Icon,
 74:         spin: true,
 75:       }
 76:     case "offline":
 77:       return {
 78:         label: "Offline (local cache)",
 79:         dotClass: "bg-neutral-400",
 80:         icon: WifiOff01Icon,
 81:         spin: false,
 82:       }
 83:     case "conflict":
 84:       return {
 85:         label: "Sync conflict",
 86:         dotClass: "bg-rose-500",
 87:         icon: Alert02Icon,
 88:         spin: false,
 89:       }
 90:     case "error":
 91:       return {
 92:         label: "Sync failed",
 93:         dotClass: "bg-rose-500",
 94:         icon: Alert02Icon,
 95:         spin: false,
 96:       }
 97:   }
 98: }
 99: 
100: export function BoardSettingsMenu({
101:   organizationName,
102:   editorStore,
103:   onRenameBoard,
104:   onChangeCanvasTheme,
105:   onChangeBoardMode,
106:   onTriggerManualSync,
107: }: BoardSettingsMenuProps) {
108:   const boardName = useStore(editorStore, (state) => state.boardName)
109:   const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
110:   const boardMode = useStore(editorStore, (state) => state.boardMode)
111:   const syncStatus = useStore(editorStore, (state) => state.syncStatus)
112:   const isDirty = useStore(editorStore, (state) => state.isDirty)
113:   const syncErrorMessage = useStore(
114:     editorStore,
115:     (state) => state.syncErrorMessage
116:   )
117: 
118:   const [isMenuOpen, setIsMenuOpen] = useState(false)
119:   const [draftTitle, setDraftTitle] = useState(boardName)
120: 
121:   const containerRef = useRef<HTMLDivElement>(null)
122:   const menuPanelId = useId()
123:   const boardTitleInputId = useId()
124: 
125:   const closeMenu = useCallback(() => setIsMenuOpen(false), [])
126:   useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu)
127: 
128:   useEffect(() => {
129:     setDraftTitle(boardName)
130:   }, [boardName])
131: 
132:   const statusPresentation = getSyncStatusPresentation(syncStatus)
133:   const canManualSync =
134:     syncStatus !== "syncing" &&
135:     syncStatus !== "hydrating" &&
136:     syncStatus !== "conflict"
137: 
138:   function handleTitleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
139:     event.stopPropagation()
140:     if (event.key === "Enter") {
141:       event.currentTarget.blur()
142:     } else if (event.key === "Escape") {
143:       setDraftTitle(boardName)
144:       event.currentTarget.blur()
145:     }
146:   }
147: 
148:   return (
149:     <div ref={containerRef} className="relative">
150:       <button
151:         type="button"
152:         aria-label="Board settings"
153:         aria-expanded={isMenuOpen}
154:         aria-controls={menuPanelId}
155:         onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
156:         className="sketchspace-excalidraw-trigger"
157:       >
158:         <Icon
159:           icon={isMenuOpen ? Cancel01Icon : Menu01Icon}
160:           size={16}
161:           strokeWidth={1.75}
162:         />
163:         <span
164:           aria-hidden="true"
165:           className={cn(
166:             "absolute right-1.5 top-1.5 size-1.5 rounded-full",
167:             statusPresentation.dotClass
168:           )}
169:         />
170:       </button>
171: 
172:       {isMenuOpen ? (
173:         <div
174:           id={menuPanelId}
175:           role="dialog"
176:           aria-label="Board settings"
177:           className="sketchspace-excalidraw-popover"
178:         >
179:           <div className="space-y-3.5 p-3">
180:             <div>
181:               <label
182:                 htmlFor={boardTitleInputId}
183:                 className="sketchspace-excalidraw-label"
184:               >
185:                 Board Name
186:               </label>
187:               <input
188:                 id={boardTitleInputId}
189:                 type="text"
190:                 value={draftTitle}
191:                 maxLength={BOARD_NAME_MAX_LENGTH}
192:                 onChange={(event) => setDraftTitle(event.target.value)}
193:                 onBlur={() => onRenameBoard(draftTitle)}
194:                 onKeyDown={handleTitleKeyDown}
195:                 className="sketchspace-excalidraw-input"
196:               />
197:             </div>
198: 
199:             <fieldset>
200:               <legend className="sketchspace-excalidraw-label">Theme</legend>
201:               <div className="grid grid-cols-3 gap-1.5">
202:                 {BOARD_MODE_OPTIONS.map((option) => {
203:                   const isSelected = boardMode === option.value
204:                   return (
205:                     <button
206:                       key={option.value}
207:                       type="button"
208:                       aria-pressed={isSelected}
209:                       data-active={isSelected ? "true" : "false"}
210:                       onClick={() => onChangeBoardMode(option.value)}
211:                       className="sketchspace-excalidraw-option"
212:                     >
213:                       {option.label}
214:                     </button>
215:                   )
216:                 })}
217:               </div>
218:             </fieldset>
219: 
220:             <fieldset>
221:               <legend className="sketchspace-excalidraw-label">
222:                 Canvas Surface
223:               </legend>
224:               <div className="grid grid-cols-3 gap-1.5">
225:                 {CANVAS_SURFACE_OPTIONS.map((option) => {
226:                   const isSelected = canvasTheme === option.value
227:                   return (
228:                     <button
229:                       key={option.value}
230:                       type="button"
231:                       aria-pressed={isSelected}
232:                       data-active={isSelected ? "true" : "false"}
233:                       onClick={() => onChangeCanvasTheme(option.value)}
234:                       className="sketchspace-excalidraw-option"
235:                     >
236:                       {option.label}
237:                     </button>
238:                   )
239:                 })}
240:               </div>
241:             </fieldset>
242: 
243:             <div className="sketchspace-excalidraw-divider pt-3">
244:               <div className="flex items-center justify-between gap-2">
245:                 <div className="flex min-w-0 items-center gap-2 text-xs">
246:                   <span
247:                     className={cn(
248:                       "size-1.5 shrink-0 rounded-full",
249:                       statusPresentation.dotClass
250:                     )}
251:                   />
252:                   <Icon
253:                     icon={statusPresentation.icon}
254:                     size={13}
255:                     strokeWidth={1.75}
256:                     className={cn(
257:                       "shrink-0 opacity-70",
258:                       statusPresentation.spin && "animate-spin"
259:                     )}
260:                   />
261:                   <span className="truncate font-medium">
262:                     {statusPresentation.label}
263:                   </span>
264:                 </div>
265: 
266:                 <button
267:                   type="button"
268:                   disabled={!canManualSync}
269:                   onClick={onTriggerManualSync}
270:                   className="sketchspace-excalidraw-sync-btn"
271:                 >
272:                   {isDirty ? "Sync now" : "Synced"}
273:                 </button>
274:               </div>
275: 
276:               {syncErrorMessage ? (
277:                 <p className="mt-1.5 text-[11px] text-rose-500">
278:                   {syncErrorMessage}
279:                 </p>
280:               ) : null}
281:             </div>
282:           </div>
283: 
284:           <div className="sketchspace-excalidraw-footer">
285:             <Link
286:               href={WORKSPACE_ROOT_PATH}
287:               className="sketchspace-excalidraw-link"
288:             >
289:               <span className="inline-flex min-w-0 items-center gap-1.5">
290:                 <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={1.75} />
291:                 <span className="truncate">{organizationName}</span>
292:               </span>
293:               <span className="shrink-0 text-[10px] uppercase tracking-wider opacity-70">
294:                 All Boards
295:               </span>
296:             </Link>
297:           </div>
298:         </div>
299:       ) : null}
300:     </div>
301:   )
302: }
```

## File: src/features/canvas/hooks/use-canvas-shortcuts.ts
```typescript
 1: "use client"
 2: 
 3: import { useEffect } from "react"
 4: 
 5: import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
 6: 
 7: const BOARD_MODE_CYCLE: readonly BoardMode[] = ["LIGHT", "DARK", "GREEN"]
 8: const CANVAS_SURFACE_CYCLE: readonly CanvasSurface[] = ["DOT", "GRID", "PLAIN"]
 9: 
10: function isEditableKeyboardTarget(target: EventTarget | null): boolean {
11:   if (!(target instanceof HTMLElement)) {
12:     return false
13:   }
14: 
15:   return (
16:     target.tagName === "INPUT" ||
17:     target.tagName === "TEXTAREA" ||
18:     target.tagName === "SELECT" ||
19:     target.isContentEditable
20:   )
21: }
22: 
23: function getNextCycleValue<T>(values: readonly T[], current: T): T {
24:   const currentIndex = values.indexOf(current)
25:   const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % values.length
26:   return values[nextIndex] ?? current
27: }
28: 
29: export function useCanvasShortcuts(params: {
30:   boardMode: BoardMode
31:   canvasTheme: CanvasSurface
32:   onChangeBoardMode: (nextMode: BoardMode) => void
33:   onChangeCanvasTheme: (nextSurface: CanvasSurface) => void
34: }) {
35:   const { boardMode, canvasTheme, onChangeBoardMode, onChangeCanvasTheme } =
36:     params
37: 
38:   useEffect(() => {
39:     function handleKeyDown(event: KeyboardEvent) {
40:       if (!event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey) {
41:         return
42:       }
43:       if (isEditableKeyboardTarget(event.target)) {
44:         return
45:       }
46: 
47:       const key = event.key.toLowerCase()
48: 
49:       if (key === "t") {
50:         event.preventDefault()
51:         onChangeBoardMode(getNextCycleValue(BOARD_MODE_CYCLE, boardMode))
52:         return
53:       }
54: 
55:       if (key === "g") {
56:         event.preventDefault()
57:         onChangeCanvasTheme(
58:           getNextCycleValue(CANVAS_SURFACE_CYCLE, canvasTheme)
59:         )
60:       }
61:     }
62: 
63:     window.addEventListener("keydown", handleKeyDown)
64:     return () => window.removeEventListener("keydown", handleKeyDown)
65:   }, [boardMode, canvasTheme, onChangeBoardMode, onChangeCanvasTheme])
66: }
```

## File: src/features/canvas/hooks/use-guest-canvas-engine.ts
```typescript
  1: "use client"
  2: 
  3: import { CaptureUpdateAction, getSceneVersion } from "@excalidraw/excalidraw"
  4: import type {
  5:   AppState,
  6:   BinaryFiles,
  7:   ExcalidrawImperativeAPI,
  8:   ExcalidrawInitialDataState,
  9: } from "@excalidraw/excalidraw/types"
 10: import { useRouter } from "next/navigation"
 11: import { useCallback, useEffect, useRef, useState } from "react"
 12: 
 13: import {
 14:   buildBoardSceneFingerprint,
 15:   buildDefaultCanvasSceneSettings,
 16:   type CanvasSceneSettings,
 17:   extractReferencedImageFileIds,
 18:   LOCAL_SAVE_DEBOUNCE_MS,
 19:   type LocalBoardDraftRecord,
 20:   type PersistBoardSceneRequest,
 21:   type PersistBoardSceneResponse,
 22:   type PersistedCanvasElement,
 23: } from "@/features/canvas/lib/canvas-scene-types"
 24: import {
 25:   type ExcalidrawSceneElements,
 26:   type ExcalidrawSceneFiles,
 27:   extractPersistableSceneSettings,
 28:   restorePersistedElementsForExcalidraw,
 29:   serializeActiveElementsForStorage,
 30:   toCachedWorkspaceFile,
 31:   toExcalidrawBinaryFileData,
 32: } from "@/features/canvas/lib/excalidraw-serialization"
 33: import {
 34:   deleteLocalBoardDraft,
 35:   readLocalBoardDraft,
 36:   writeLocalBoardDraft,
 37: } from "@/features/canvas/lib/local-board-storage"
 38: import type { GuestEditorStore } from "@/features/canvas/store/guest-editor-store"
 39: import { uploadWorkspaceBoardFile } from "@/features/cloudinary/client/workspace-file-api"
 40: import {
 41:   type CachedWorkspaceFile,
 42:   convertDataUrlToBlob,
 43:   MAX_CONCURRENT_FILE_UPLOADS,
 44:   MAX_FILES_PER_WORKSPACE_BOARD,
 45:   MAX_WORKSPACE_FILE_BYTES,
 46: } from "@/features/cloudinary/lib/constants"
 47: import {
 48:   pruneStaleLocalBoardFiles,
 49:   readLocalBoardFile,
 50:   readMultipleLocalBoardFiles,
 51:   writeLocalBoardFile,
 52: } from "@/features/cloudinary/lib/local-file-cache"
 53: import { createWorkspaceBoardAction } from "@/features/workspace/actions/board-action"
 54: import {
 55:   BOARD_NAME_MAX_LENGTH,
 56:   buildWorkspaceBoardHref,
 57:   DEFAULT_BOARD_NAME,
 58:   WORKSPACE_ROOT_PATH,
 59: } from "@/features/workspace/lib/constants"
 60: import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
 61: 
 62: const GUEST_BOARD_ID = "guest-local"
 63: const GUEST_IMPORT_RETURN_URL = "/?importGuest=1"
 64: 
 65: interface MutableGuestSnapshot {
 66:   elements: PersistedCanvasElement[]
 67:   settings: CanvasSceneSettings
 68:   canvasTheme: CanvasSurface
 69:   boardMode: BoardMode
 70:   sceneVersion: number
 71:   fingerprint: string
 72: }
 73: 
 74: export function useGuestCanvasEngine(params: {
 75:   isAuthenticated: boolean
 76:   shouldPromptImport: boolean
 77:   editorStore: GuestEditorStore
 78: }) {
 79:   const { isAuthenticated, shouldPromptImport, editorStore } = params
 80:   const router = useRouter()
 81: 
 82:   const [hydratedInitialData, setHydratedInitialData] =
 83:     useState<ExcalidrawInitialDataState | null>(null)
 84: 
 85:   const excalidrawApiRef = useRef<ExcalidrawImperativeAPI | null>(null)
 86:   const latestSnapshotRef = useRef<MutableGuestSnapshot | null>(null)
 87:   const localSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
 88:   const isApplyingInternalResetRef = useRef<boolean>(false)
 89:   const cachedLocalFileIdsRef = useRef<Set<string>>(new Set())
 90:   const inMemoryFilesRef = useRef(new Map<string, CachedWorkspaceFile>())
 91: 
 92:   const clearScheduledLocalSave = useCallback(() => {
 93:     if (localSaveTimerRef.current !== null) {
 94:       clearTimeout(localSaveTimerRef.current)
 95:       localSaveTimerRef.current = null
 96:     }
 97:   }, [])
 98: 
 99:   const persistGuestSnapshot = useCallback(
100:     async (snapshot: MutableGuestSnapshot) => {
101:       const record: LocalBoardDraftRecord = {
102:         boardId: GUEST_BOARD_ID,
103:         boardName: DEFAULT_BOARD_NAME,
104:         canvasTheme: snapshot.canvasTheme,
105:         boardMode: snapshot.boardMode,
106:         elements: snapshot.elements,
107:         settings: snapshot.settings,
108:         baseVersion: 1,
109:         isDirty: snapshot.elements.length > 0,
110:         localUpdatedAt: new Date().toISOString(),
111:       }
112:       await writeLocalBoardDraft(record)
113:       editorStore
114:         .getState()
115:         .markLocalSaveCompleted(snapshot.elements.length > 0)
116:     },
117:     [editorStore]
118:   )
119: 
120:   const scheduleGuestLocalSave = useCallback(
121:     (nextSnapshot: MutableGuestSnapshot) => {
122:       latestSnapshotRef.current = nextSnapshot
123:       editorStore
124:         .getState()
125:         .markLocalSavePending(nextSnapshot.elements.length > 0)
126: 
127:       clearScheduledLocalSave()
128:       localSaveTimerRef.current = setTimeout(() => {
129:         localSaveTimerRef.current = null
130:         const current = latestSnapshotRef.current
131:         if (current) {
132:           void persistGuestSnapshot(current)
133:         }
134:       }, LOCAL_SAVE_DEBOUNCE_MS)
135:     },
136:     [clearScheduledLocalSave, editorStore, persistGuestSnapshot]
137:   )
138: 
139:   useEffect(() => {
140:     let isCancelled = false
141: 
142:     async function hydrateGuestCanvas() {
143:       const localDraft = await readLocalBoardDraft(GUEST_BOARD_ID)
144:       if (isCancelled) {
145:         return
146:       }
147: 
148:       const chosenSurface: CanvasSurface = localDraft?.canvasTheme ?? "DOT"
149:       const chosenMode: BoardMode = localDraft?.boardMode ?? "LIGHT"
150:       const chosenSettings =
151:         localDraft?.settings ??
152:         buildDefaultCanvasSceneSettings(chosenSurface, chosenMode)
153:       const chosenPersistedElements = localDraft?.elements ?? []
154:       const chosenElements = restorePersistedElementsForExcalidraw(
155:         chosenPersistedElements
156:       )
157: 
158:       const referencedFileIds = extractReferencedImageFileIds(
159:         chosenPersistedElements
160:       )
161:       const localCachedFiles = await readMultipleLocalBoardFiles(
162:         GUEST_BOARD_ID,
163:         referencedFileIds
164:       )
165: 
166:       if (isCancelled) {
167:         return
168:       }
169: 
170:       const initialFiles: BinaryFiles = {}
171:       for (const [fileId, cachedFile] of localCachedFiles) {
172:         cachedLocalFileIdsRef.current.add(fileId)
173:         inMemoryFilesRef.current.set(fileId, cachedFile)
174:         initialFiles[fileId] = toExcalidrawBinaryFileData(cachedFile)
175:       }
176: 
177:       void pruneStaleLocalBoardFiles(GUEST_BOARD_ID, new Set(referencedFileIds))
178: 
179:       const initialSceneVersion = getSceneVersion(chosenElements)
180:       const initialFingerprint = buildBoardSceneFingerprint({
181:         sceneVersion: initialSceneVersion,
182:         boardName: DEFAULT_BOARD_NAME,
183:         canvasTheme: chosenSurface,
184:         boardMode: chosenMode,
185:         settings: chosenSettings,
186:       })
187: 
188:       latestSnapshotRef.current = {
189:         elements: chosenPersistedElements,
190:         settings: chosenSettings,
191:         canvasTheme: chosenSurface,
192:         boardMode: chosenMode,
193:         sceneVersion: initialSceneVersion,
194:         fingerprint: initialFingerprint,
195:       }
196: 
197:       const hasElements = chosenPersistedElements.length > 0
198:       const shouldOpenPromptOnLoad =
199:         isAuthenticated && shouldPromptImport && hasElements
200: 
201:       if (shouldPromptImport && typeof window !== "undefined") {
202:         window.history.replaceState(null, "", "/")
203:       }
204: 
205:       editorStore.getState().hydrateGuestState({
206:         canvasTheme: chosenSurface,
207:         boardMode: chosenMode,
208:         hasElements,
209:         openSaveDialog: shouldOpenPromptOnLoad,
210:       })
211: 
212:       setHydratedInitialData({
213:         elements: chosenElements,
214:         files: initialFiles,
215:         appState: {
216:           viewBackgroundColor: chosenSettings.viewBackgroundColor,
217:           gridModeEnabled: chosenSettings.gridModeEnabled,
218:           zenModeEnabled: chosenSettings.zenModeEnabled,
219:           scrollX: chosenSettings.scrollX,
220:           scrollY: chosenSettings.scrollY,
221:         },
222:         scrollToContent:
223:           chosenElements.length > 0 &&
224:           chosenSettings.scrollX === 0 &&
225:           chosenSettings.scrollY === 0,
226:       })
227:     }
228: 
229:     void hydrateGuestCanvas()
230: 
231:     return () => {
232:       isCancelled = true
233:     }
234:   }, [editorStore, isAuthenticated, shouldPromptImport])
235: 
236:   useEffect(() => {
237:     function flushPendingGuestDraft() {
238:       const currentSnapshot = latestSnapshotRef.current
239:       if (!currentSnapshot || localSaveTimerRef.current === null) {
240:         return
241:       }
242: 
243:       clearScheduledLocalSave()
244:       void persistGuestSnapshot(currentSnapshot)
245:     }
246: 
247:     function handleVisibilityChange() {
248:       if (document.visibilityState === "hidden") {
249:         flushPendingGuestDraft()
250:       }
251:     }
252: 
253:     window.addEventListener("pagehide", flushPendingGuestDraft)
254:     document.addEventListener("visibilitychange", handleVisibilityChange)
255: 
256:     return () => {
257:       clearScheduledLocalSave()
258:       window.removeEventListener("pagehide", flushPendingGuestDraft)
259:       document.removeEventListener("visibilitychange", handleVisibilityChange)
260:     }
261:   }, [clearScheduledLocalSave, persistGuestSnapshot])
262: 
263:   const getExcalidrawApi = useCallback(() => excalidrawApiRef.current, [])
264: 
265:   const registerExcalidrawApi = useCallback((api: ExcalidrawImperativeAPI) => {
266:     excalidrawApiRef.current = api
267:   }, [])
268: 
269:   const handleExcalidrawSceneChange = useCallback(
270:     (
271:       elements: ExcalidrawSceneElements,
272:       appState: AppState,
273:       files: ExcalidrawSceneFiles
274:     ) => {
275:       if (isApplyingInternalResetRef.current) {
276:         return
277:       }
278: 
279:       for (const fileEntry of Object.values(files)) {
280:         const cachedFile = toCachedWorkspaceFile(fileEntry)
281:         if (!cachedFile) {
282:           continue
283:         }
284: 
285:         if (!cachedLocalFileIdsRef.current.has(cachedFile.id)) {
286:           cachedLocalFileIdsRef.current.add(cachedFile.id)
287:           inMemoryFilesRef.current.set(cachedFile.id, cachedFile)
288:           void writeLocalBoardFile(GUEST_BOARD_ID, cachedFile)
289:         }
290:       }
291: 
292:       const previousSnapshot = latestSnapshotRef.current
293:       const { canvasTheme, boardMode } = editorStore.getState()
294:       const nextSettings = extractPersistableSceneSettings(
295:         appState,
296:         canvasTheme,
297:         boardMode
298:       )
299:       const nextSceneVersion = getSceneVersion(elements)
300:       const nextFingerprint = buildBoardSceneFingerprint({
301:         sceneVersion: nextSceneVersion,
302:         boardName: DEFAULT_BOARD_NAME,
303:         canvasTheme,
304:         boardMode,
305:         settings: nextSettings,
306:       })
307: 
308:       if (
309:         previousSnapshot &&
310:         nextFingerprint === previousSnapshot.fingerprint
311:       ) {
312:         previousSnapshot.settings = nextSettings
313:         return
314:       }
315: 
316:       scheduleGuestLocalSave({
317:         elements: serializeActiveElementsForStorage(elements),
318:         settings: nextSettings,
319:         canvasTheme,
320:         boardMode,
321:         sceneVersion: nextSceneVersion,
322:         fingerprint: nextFingerprint,
323:       })
324:     },
325:     [editorStore, scheduleGuestLocalSave]
326:   )
327: 
328:   const changeGuestCanvasTheme = useCallback(
329:     (nextSurface: CanvasSurface) => {
330:       const currentSnapshot = latestSnapshotRef.current
331:       if (!currentSnapshot || currentSnapshot.canvasTheme === nextSurface) {
332:         return
333:       }
334: 
335:       editorStore.getState().setCanvasTheme(nextSurface)
336: 
337:       const nextSettings: CanvasSceneSettings = {
338:         ...currentSnapshot.settings,
339:         theme: nextSurface,
340:         viewBackgroundColor: "transparent",
341:       }
342: 
343:       excalidrawApiRef.current?.updateScene({
344:         appState: {
345:           viewBackgroundColor: "transparent",
346:         },
347:         captureUpdate: CaptureUpdateAction.NEVER,
348:       })
349: 
350:       scheduleGuestLocalSave({
351:         ...currentSnapshot,
352:         canvasTheme: nextSurface,
353:         settings: nextSettings,
354:         fingerprint: buildBoardSceneFingerprint({
355:           sceneVersion: currentSnapshot.sceneVersion,
356:           boardName: DEFAULT_BOARD_NAME,
357:           canvasTheme: nextSurface,
358:           boardMode: currentSnapshot.boardMode,
359:           settings: nextSettings,
360:         }),
361:       })
362:     },
363:     [editorStore, scheduleGuestLocalSave]
364:   )
365: 
366:   const changeGuestBoardMode = useCallback(
367:     (nextMode: BoardMode) => {
368:       const currentSnapshot = latestSnapshotRef.current
369:       if (!currentSnapshot || currentSnapshot.boardMode === nextMode) {
370:         return
371:       }
372: 
373:       editorStore.getState().setBoardMode(nextMode)
374: 
375:       const nextSettings: CanvasSceneSettings = {
376:         ...currentSnapshot.settings,
377:         boardMode: nextMode,
378:         viewBackgroundColor: "transparent",
379:       }
380: 
381:       excalidrawApiRef.current?.updateScene({
382:         appState: {
383:           viewBackgroundColor: "transparent",
384:         },
385:         captureUpdate: CaptureUpdateAction.NEVER,
386:       })
387: 
388:       scheduleGuestLocalSave({
389:         ...currentSnapshot,
390:         boardMode: nextMode,
391:         settings: nextSettings,
392:         fingerprint: buildBoardSceneFingerprint({
393:           sceneVersion: currentSnapshot.sceneVersion,
394:           boardName: DEFAULT_BOARD_NAME,
395:           canvasTheme: currentSnapshot.canvasTheme,
396:           boardMode: nextMode,
397:           settings: nextSettings,
398:         }),
399:       })
400:     },
401:     [editorStore, scheduleGuestLocalSave]
402:   )
403: 
404:   const clearGuestCanvas = useCallback(async () => {
405:     const currentSnapshot = latestSnapshotRef.current
406:     const { canvasTheme, boardMode } = editorStore.getState()
407: 
408:     clearScheduledLocalSave()
409:     isApplyingInternalResetRef.current = true
410: 
411:     try {
412:       const resetSettings = buildDefaultCanvasSceneSettings(
413:         canvasTheme,
414:         boardMode
415:       )
416: 
417:       excalidrawApiRef.current?.updateScene({
418:         elements: [],
419:         appState: {
420:           viewBackgroundColor: "transparent",
421:           gridModeEnabled: false,
422:           zenModeEnabled: false,
423:         },
424:         captureUpdate: CaptureUpdateAction.NEVER,
425:       })
426: 
427:       const resetFingerprint = buildBoardSceneFingerprint({
428:         sceneVersion: 0,
429:         boardName: DEFAULT_BOARD_NAME,
430:         canvasTheme,
431:         boardMode,
432:         settings: resetSettings,
433:       })
434: 
435:       const emptySnapshot: MutableGuestSnapshot = {
436:         elements: [],
437:         settings: resetSettings,
438:         canvasTheme,
439:         boardMode,
440:         sceneVersion: 0,
441:         fingerprint: resetFingerprint,
442:       }
443: 
444:       latestSnapshotRef.current = emptySnapshot
445:       cachedLocalFileIdsRef.current.clear()
446:       inMemoryFilesRef.current.clear()
447: 
448:       if (currentSnapshot && currentSnapshot.elements.length > 0) {
449:         await Promise.all([
450:           persistGuestSnapshot(emptySnapshot),
451:           pruneStaleLocalBoardFiles(GUEST_BOARD_ID, new Set()),
452:         ])
453:       } else {
454:         editorStore.getState().markLocalSaveCompleted(false)
455:       }
456:     } finally {
457:       isApplyingInternalResetRef.current = false
458:     }
459:   }, [clearScheduledLocalSave, editorStore, persistGuestSnapshot])
460: 
461:   const startSignInFlow = useCallback(async () => {
462:     const currentSnapshot = latestSnapshotRef.current
463:     if (currentSnapshot) {
464:       clearScheduledLocalSave()
465:       await persistGuestSnapshot(currentSnapshot)
466:     }
467: 
468:     const hasElements = (currentSnapshot?.elements.length ?? 0) > 0
469:     const callbackTarget = hasElements
470:       ? GUEST_IMPORT_RETURN_URL
471:       : WORKSPACE_ROOT_PATH
472:     router.push(`/auth?callbackURL=${encodeURIComponent(callbackTarget)}`)
473:   }, [clearScheduledLocalSave, persistGuestSnapshot, router])
474: 
475:   const promoteGuestBoardToWorkspace = useCallback(
476:     async (rawBoardName: string) => {
477:       const snapshot = latestSnapshotRef.current
478:       if (!snapshot || snapshot.elements.length === 0) {
479:         editorStore
480:           .getState()
481:           .markHandoffFailed("Draw something on the canvas before saving.")
482:         return
483:       }
484: 
485:       if (typeof navigator !== "undefined" && !navigator.onLine) {
486:         editorStore
487:           .getState()
488:           .markHandoffFailed(
489:             "You are offline. Reconnect to save this board to your workspace."
490:           )
491:         return
492:       }
493: 
494:       const normalizedBoardName =
495:         rawBoardName.trim().slice(0, BOARD_NAME_MAX_LENGTH) ||
496:         DEFAULT_BOARD_NAME
497: 
498:       editorStore.getState().markHandoffStarted()
499: 
500:       try {
501:         clearScheduledLocalSave()
502:         await persistGuestSnapshot(snapshot)
503: 
504:         const activeFileIds = extractReferencedImageFileIds(snapshot.elements)
505:         if (activeFileIds.length > MAX_FILES_PER_WORKSPACE_BOARD) {
506:           editorStore
507:             .getState()
508:             .markHandoffFailed(
509:               `Board exceeds the ${MAX_FILES_PER_WORKSPACE_BOARD}-image workspace limit.`
510:             )
511:           return
512:         }
513: 
514:         const filesToUpload: CachedWorkspaceFile[] = []
515:         for (const fileId of activeFileIds) {
516:           const cachedFile =
517:             inMemoryFilesRef.current.get(fileId) ??
518:             (await readLocalBoardFile(GUEST_BOARD_ID, fileId))
519: 
520:           if (!cachedFile) {
521:             continue
522:           }
523: 
524:           const blob = convertDataUrlToBlob(
525:             cachedFile.dataURL,
526:             cachedFile.mimeType
527:           )
528:           if (!blob || blob.size > MAX_WORKSPACE_FILE_BYTES) {
529:             editorStore
530:               .getState()
531:               .markHandoffFailed(
532:                 "One of your pasted images exceeds the 5 MB cloud upload limit."
533:               )
534:             return
535:           }
536: 
537:           filesToUpload.push(cachedFile)
538:         }
539: 
540:         const createResult = await createWorkspaceBoardAction({
541:           name: normalizedBoardName,
542:           canvasTheme: snapshot.canvasTheme,
543:           sketchPreset: "BLANK",
544:         })
545: 
546:         if (!createResult.ok) {
547:           editorStore.getState().markHandoffFailed(createResult.error)
548:           return
549:         }
550: 
551:         const createdBoard = createResult.data
552: 
553:         for (
554:           let offset = 0;
555:           offset < filesToUpload.length;
556:           offset += MAX_CONCURRENT_FILE_UPLOADS
557:         ) {
558:           const batch = filesToUpload.slice(
559:             offset,
560:             offset + MAX_CONCURRENT_FILE_UPLOADS
561:           )
562: 
563:           const uploadOutcomes = await Promise.all(
564:             batch.map((file) =>
565:               uploadWorkspaceBoardFile({
566:                 boardSlug: createdBoard.slug,
567:                 file,
568:               })
569:             )
570:           )
571: 
572:           const failedUpload = uploadOutcomes.find((outcome) => !outcome.ok)
573:           if (failedUpload && !failedUpload.ok) {
574:             editorStore.getState().markHandoffFailed(failedUpload.error)
575:             return
576:           }
577:         }
578: 
579:         const sceneRequest: PersistBoardSceneRequest = {
580:           elements: snapshot.elements,
581:           settings: snapshot.settings,
582:           canvasTheme: snapshot.canvasTheme,
583:           boardMode: snapshot.boardMode,
584:           boardName: normalizedBoardName,
585:           baseVersion: 1,
586:           forceOverwrite: false,
587:         }
588: 
589:         const sceneResponse = await fetch(
590:           `/api/workspace/${encodeURIComponent(createdBoard.slug)}/scene`,
591:           {
592:             method: "POST",
593:             headers: { "Content-Type": "application/json" },
594:             body: JSON.stringify(sceneRequest),
595:           }
596:         )
597: 
598:         if (sceneResponse.status === 401) {
599:           router.push(
600:             `/auth?callbackURL=${encodeURIComponent(GUEST_IMPORT_RETURN_URL)}`
601:           )
602:           return
603:         }
604: 
605:         const sceneResult =
606:           (await sceneResponse.json()) as PersistBoardSceneResponse
607: 
608:         if (!sceneResult.ok) {
609:           const errorMessage =
610:             sceneResult.code === "VERSION_CONFLICT"
611:               ? "Board version conflict while saving. Please retry."
612:               : sceneResult.error
613:           editorStore.getState().markHandoffFailed(errorMessage)
614:           return
615:         }
616: 
617:         await Promise.all([
618:           deleteLocalBoardDraft(GUEST_BOARD_ID),
619:           pruneStaleLocalBoardFiles(GUEST_BOARD_ID, new Set()),
620:         ])
621: 
622:         router.replace(buildWorkspaceBoardHref(createdBoard.slug))
623:       } catch {
624:         editorStore
625:           .getState()
626:           .markHandoffFailed(
627:             "Could not save your guest sketch to the cloud. Your local copy is still safe."
628:           )
629:       }
630:     },
631:     [clearScheduledLocalSave, editorStore, persistGuestSnapshot, router]
632:   )
633: 
634:   return {
635:     hydratedInitialData,
636:     registerExcalidrawApi,
637:     getExcalidrawApi,
638:     handleExcalidrawSceneChange,
639:     changeGuestCanvasTheme,
640:     changeGuestBoardMode,
641:     clearGuestCanvas,
642:     startSignInFlow,
643:     promoteGuestBoardToWorkspace,
644:   }
645: }
```

## File: src/features/canvas/lib/canvas-presets.ts
```typescript
  1: import type { convertToExcalidrawElements } from "@excalidraw/excalidraw"
  2: import type { CSSProperties } from "react"
  3: 
  4: import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
  5: import type { SketchPreset } from "@/generated/client"
  6: 
  7: export type ExcalidrawElementSkeletonList = Parameters<
  8:   typeof convertToExcalidrawElements
  9: >[0]
 10: 
 11: function getSurfacePalette(surface: CanvasSurface, boardMode: BoardMode) {
 12:   switch (boardMode) {
 13:     case "LIGHT":
 14:       return {
 15:         backgroundColor: surface === "DOT" ? "#FAF9F6" : "#FFFFFF",
 16:         patternColor: "#E5E5E5",
 17:       }
 18:     case "DARK":
 19:       return {
 20:         backgroundColor: "#121212",
 21:         patternColor: "rgba(255, 255, 255, 0.14)",
 22:       }
 23:     case "GREEN":
 24:       return {
 25:         backgroundColor: "#1F3A32",
 26:         patternColor: "rgba(230, 239, 234, 0.16)",
 27:       }
 28:   }
 29: }
 30: 
 31: export function getCanvasSurfaceStyle(
 32:   surface: CanvasSurface,
 33:   boardMode: BoardMode
 34: ): CSSProperties {
 35:   const { backgroundColor, patternColor } = getSurfacePalette(
 36:     surface,
 37:     boardMode
 38:   )
 39: 
 40:   switch (surface) {
 41:     case "DOT":
 42:       return {
 43:         backgroundColor,
 44:         backgroundImage: `radial-gradient(${patternColor} 1.25px, transparent 1.25px)`,
 45:         backgroundSize: "20px 20px",
 46:       }
 47:     case "GRID":
 48:       return {
 49:         backgroundColor,
 50:         backgroundImage: `linear-gradient(to right, ${patternColor} 1px, transparent 1px), linear-gradient(to bottom, ${patternColor} 1px, transparent 1px)`,
 51:         backgroundSize: "24px 24px",
 52:       }
 53:     case "PLAIN":
 54:       return { backgroundColor }
 55:   }
 56: }
 57: 
 58: export function getExcalidrawColorScheme(
 59:   boardMode: BoardMode
 60: ): "light" | "dark" {
 61:   return boardMode === "LIGHT" ? "light" : "dark"
 62: }
 63: 
 64: export function buildStarterPresetSkeletons(
 65:   preset: SketchPreset
 66: ): ExcalidrawElementSkeletonList {
 67:   const primaryStroke = "#171717"
 68:   const accentStroke = "#B84A39"
 69:   const cardFill = "#FFFFFF"
 70:   const accentFill = "#FDF3F1"
 71: 
 72:   switch (preset) {
 73:     case "BLANK":
 74:       return []
 75: 
 76:     case "ARCHITECTURE":
 77:       return [
 78:         {
 79:           type: "rectangle",
 80:           x: 80,
 81:           y: 180,
 82:           width: 170,
 83:           height: 80,
 84:           strokeColor: primaryStroke,
 85:           backgroundColor: cardFill,
 86:           fillStyle: "solid",
 87:           label: { text: "Client App" },
 88:         },
 89:         {
 90:           type: "rectangle",
 91:           x: 340,
 92:           y: 180,
 93:           width: 180,
 94:           height: 80,
 95:           strokeColor: accentStroke,
 96:           backgroundColor: accentFill,
 97:           fillStyle: "solid",
 98:           label: { text: "API Gateway" },
 99:         },
100:         {
101:           type: "rectangle",
102:           x: 610,
103:           y: 90,
104:           width: 180,
105:           height: 80,
106:           strokeColor: primaryStroke,
107:           backgroundColor: cardFill,
108:           fillStyle: "solid",
109:           label: { text: "Postgres DB" },
110:         },
111:         {
112:           type: "rectangle",
113:           x: 610,
114:           y: 270,
115:           width: 180,
116:           height: 80,
117:           strokeColor: primaryStroke,
118:           backgroundColor: cardFill,
119:           fillStyle: "solid",
120:           label: { text: "Worker Queue" },
121:         },
122:         {
123:           type: "arrow",
124:           x: 254,
125:           y: 220,
126:           width: 82,
127:           height: 0,
128:           strokeColor: primaryStroke,
129:         },
130:         {
131:           type: "arrow",
132:           x: 524,
133:           y: 205,
134:           width: 82,
135:           height: -65,
136:           strokeColor: primaryStroke,
137:         },
138:         {
139:           type: "arrow",
140:           x: 524,
141:           y: 235,
142:           width: 82,
143:           height: 65,
144:           strokeColor: primaryStroke,
145:         },
146:       ]
147: 
148:     case "WIREFRAME":
149:       return [
150:         {
151:           type: "rectangle",
152:           x: 120,
153:           y: 80,
154:           width: 480,
155:           height: 340,
156:           strokeColor: primaryStroke,
157:           backgroundColor: cardFill,
158:           fillStyle: "solid",
159:         },
160:         {
161:           type: "rectangle",
162:           x: 120,
163:           y: 80,
164:           width: 480,
165:           height: 48,
166:           strokeColor: primaryStroke,
167:           backgroundColor: accentFill,
168:           fillStyle: "solid",
169:           label: { text: "Navigation Bar" },
170:         },
171:         {
172:           type: "rectangle",
173:           x: 148,
174:           y: 152,
175:           width: 240,
176:           height: 150,
177:           strokeColor: primaryStroke,
178:           backgroundColor: cardFill,
179:           fillStyle: "solid",
180:           label: { text: "Primary Content" },
181:         },
182:         {
183:           type: "rectangle",
184:           x: 412,
185:           y: 152,
186:           width: 160,
187:           height: 150,
188:           strokeColor: accentStroke,
189:           backgroundColor: accentFill,
190:           fillStyle: "solid",
191:           label: { text: "Inspector" },
192:         },
193:         {
194:           type: "rectangle",
195:           x: 148,
196:           y: 332,
197:           width: 140,
198:           height: 44,
199:           strokeColor: accentStroke,
200:           backgroundColor: accentFill,
201:           fillStyle: "solid",
202:           label: { text: "Primary CTA" },
203:         },
204:       ]
205: 
206:     case "FLOWCHART":
207:       return [
208:         {
209:           type: "ellipse",
210:           x: 280,
211:           y: 60,
212:           width: 160,
213:           height: 64,
214:           strokeColor: primaryStroke,
215:           backgroundColor: cardFill,
216:           fillStyle: "solid",
217:           label: { text: "Start" },
218:         },
219:         {
220:           type: "diamond",
221:           x: 270,
222:           y: 185,
223:           width: 180,
224:           height: 110,
225:           strokeColor: accentStroke,
226:           backgroundColor: accentFill,
227:           fillStyle: "solid",
228:           label: { text: "Condition?" },
229:         },
230:         {
231:           type: "rectangle",
232:           x: 90,
233:           y: 350,
234:           width: 170,
235:           height: 70,
236:           strokeColor: primaryStroke,
237:           backgroundColor: cardFill,
238:           fillStyle: "solid",
239:           label: { text: "Branch A" },
240:         },
241:         {
242:           type: "rectangle",
243:           x: 460,
244:           y: 350,
245:           width: 170,
246:           height: 70,
247:           strokeColor: primaryStroke,
248:           backgroundColor: cardFill,
249:           fillStyle: "solid",
250:           label: { text: "Branch B" },
251:         },
252:         {
253:           type: "arrow",
254:           x: 360,
255:           y: 128,
256:           width: 0,
257:           height: 52,
258:           strokeColor: primaryStroke,
259:         },
260:         {
261:           type: "arrow",
262:           x: 266,
263:           y: 240,
264:           width: -90,
265:           height: 104,
266:           strokeColor: primaryStroke,
267:         },
268:         {
269:           type: "arrow",
270:           x: 454,
271:           y: 240,
272:           width: 90,
273:           height: 104,
274:           strokeColor: primaryStroke,
275:         },
276:       ]
277: 
278:     case "MINDMAP":
279:       return [
280:         {
281:           type: "rectangle",
282:           x: 310,
283:           y: 190,
284:           width: 190,
285:           height: 76,
286:           strokeColor: accentStroke,
287:           backgroundColor: accentFill,
288:           fillStyle: "solid",
289:           label: { text: "Central Idea" },
290:         },
291:         {
292:           type: "rectangle",
293:           x: 70,
294:           y: 90,
295:           width: 150,
296:           height: 60,
297:           strokeColor: primaryStroke,
298:           backgroundColor: cardFill,
299:           fillStyle: "solid",
300:           label: { text: "Topic 1" },
301:         },
302:         {
303:           type: "rectangle",
304:           x: 70,
305:           y: 310,
306:           width: 150,
307:           height: 60,
308:           strokeColor: primaryStroke,
309:           backgroundColor: cardFill,
310:           fillStyle: "solid",
311:           label: { text: "Topic 2" },
312:         },
313:         {
314:           type: "rectangle",
315:           x: 590,
316:           y: 90,
317:           width: 150,
318:           height: 60,
319:           strokeColor: primaryStroke,
320:           backgroundColor: cardFill,
321:           fillStyle: "solid",
322:           label: { text: "Topic 3" },
323:         },
324:         {
325:           type: "rectangle",
326:           x: 590,
327:           y: 310,
328:           width: 150,
329:           height: 60,
330:           strokeColor: primaryStroke,
331:           backgroundColor: cardFill,
332:           fillStyle: "solid",
333:           label: { text: "Topic 4" },
334:         },
335:         {
336:           type: "arrow",
337:           x: 306,
338:           y: 215,
339:           width: -82,
340:           height: -85,
341:           strokeColor: primaryStroke,
342:         },
343:         {
344:           type: "arrow",
345:           x: 306,
346:           y: 245,
347:           width: -82,
348:           height: 85,
349:           strokeColor: primaryStroke,
350:         },
351:         {
352:           type: "arrow",
353:           x: 504,
354:           y: 215,
355:           width: 82,
356:           height: -85,
357:           strokeColor: primaryStroke,
358:         },
359:         {
360:           type: "arrow",
361:           x: 504,
362:           y: 245,
363:           width: 82,
364:           height: 85,
365:           strokeColor: primaryStroke,
366:         },
367:       ]
368:   }
369: }
```

## File: src/features/canvas/lib/local-board-storage.ts
```typescript
  1: import { del, get, set } from "idb-keyval"
  2: import { z } from "zod"
  3: 
  4: import {
  5:   BOARD_MODE_SCHEMA,
  6:   inferBoardModeFromLegacyTheme,
  7:   type LocalBoardDraftRecord,
  8:   normalizeCanvasSurface,
  9:   parseCanvasSceneSettings,
 10:   parsePersistedCanvasElements,
 11: } from "@/features/canvas/lib/canvas-scene-types"
 12: 
 13: const LOCAL_BOARD_STORAGE_KEY_PREFIX = "sketchspace:board:v1:"
 14: 
 15: const LOCAL_BOARD_DRAFT_METADATA_SCHEMA = z.object({
 16:   boardId: z.string().min(1),
 17:   boardName: z.string().min(1),
 18:   canvasTheme: z.string().min(1),
 19:   boardMode: BOARD_MODE_SCHEMA.optional(),
 20:   elements: z.unknown(),
 21:   settings: z.unknown(),
 22:   baseVersion: z.number().int().min(1),
 23:   isDirty: z.boolean(),
 24:   localUpdatedAt: z.string().min(1),
 25: })
 26: 
 27: function buildLocalBoardKey(boardId: string): string {
 28:   return `${LOCAL_BOARD_STORAGE_KEY_PREFIX}${boardId}`
 29: }
 30: 
 31: export async function readLocalBoardDraft(
 32:   boardId: string
 33: ): Promise<LocalBoardDraftRecord | null> {
 34:   if (typeof window === "undefined") {
 35:     return null
 36:   }
 37: 
 38:   try {
 39:     const storedValue = await get<unknown>(buildLocalBoardKey(boardId))
 40:     const parsed = LOCAL_BOARD_DRAFT_METADATA_SCHEMA.safeParse(storedValue)
 41:     if (!parsed.success) {
 42:       return null
 43:     }
 44: 
 45:     const normalizedSurface = normalizeCanvasSurface(parsed.data.canvasTheme)
 46:     const resolvedMode =
 47:       parsed.data.boardMode ??
 48:       inferBoardModeFromLegacyTheme(parsed.data.canvasTheme)
 49:     const parsedSettings = parseCanvasSceneSettings(
 50:       parsed.data.settings,
 51:       parsed.data.canvasTheme === "CHALKBOARD"
 52:         ? "CHALKBOARD"
 53:         : normalizedSurface
 54:     )
 55: 
 56:     return {
 57:       boardId: parsed.data.boardId,
 58:       boardName: parsed.data.boardName,
 59:       canvasTheme: normalizedSurface,
 60:       boardMode: resolvedMode,
 61:       elements: parsePersistedCanvasElements(parsed.data.elements),
 62:       settings: {
 63:         ...parsedSettings,
 64:         theme: normalizedSurface,
 65:         boardMode: resolvedMode,
 66:       },
 67:       baseVersion: parsed.data.baseVersion,
 68:       isDirty: parsed.data.isDirty,
 69:       localUpdatedAt: parsed.data.localUpdatedAt,
 70:     }
 71:   } catch {
 72:     return null
 73:   }
 74: }
 75: 
 76: export async function writeLocalBoardDraft(
 77:   draft: LocalBoardDraftRecord
 78: ): Promise<boolean> {
 79:   if (typeof window === "undefined") {
 80:     return false
 81:   }
 82: 
 83:   try {
 84:     await set(buildLocalBoardKey(draft.boardId), draft)
 85:     return true
 86:   } catch {
 87:     return false
 88:   }
 89: }
 90: 
 91: export async function deleteLocalBoardDraft(boardId: string): Promise<void> {
 92:   if (typeof window === "undefined") {
 93:     return
 94:   }
 95: 
 96:   try {
 97:     await del(buildLocalBoardKey(boardId))
 98:   } catch {
 99:     // Ignore cleanup failures in restricted browser storage contexts.
100:   }
101: }
```

## File: src/features/canvas/store/board-editor-store.ts
```typescript
  1: import { createStore, type StoreApi } from "zustand/vanilla"
  2: 
  3: import {
  4:   type BoardSyncStatus,
  5:   type CloudConflictSnapshot,
  6:   parseCanvasSceneSettings,
  7: } from "@/features/canvas/lib/canvas-scene-types"
  8: import type {
  9:   AuthorizedWorkspaceBoard,
 10:   BoardMode,
 11:   CanvasSurface,
 12: } from "@/features/workspace/lib/types"
 13: 
 14: export interface BoardEditorUIState {
 15:   boardName: string
 16:   canvasTheme: CanvasSurface
 17:   boardMode: BoardMode
 18:   syncStatus: BoardSyncStatus
 19:   serverVersion: number
 20:   lastSyncedAt: string
 21:   isOnline: boolean
 22:   isDirty: boolean
 23:   syncErrorMessage: string | null
 24:   conflictSnapshot: CloudConflictSnapshot | null
 25:   setBoardName: (name: string) => void
 26:   setCanvasTheme: (surface: CanvasSurface) => void
 27:   setBoardMode: (mode: BoardMode) => void
 28:   setOnlineStatus: (isOnline: boolean) => void
 29:   markDirtyLocalDraft: () => void
 30:   markCloudSyncStarted: () => void
 31:   markCloudSyncSucceeded: (params: {
 32:     version: number
 33:     updatedAt: string
 34:     stillDirty: boolean
 35:   }) => void
 36:   markCloudSyncFailed: (message: string) => void
 37:   markVersionConflict: (serverScene: CloudConflictSnapshot) => void
 38:   clearConflictSnapshot: () => void
 39:   hydrateFromSyncCheck: (params: {
 40:     boardName: string
 41:     canvasTheme: CanvasSurface
 42:     boardMode: BoardMode
 43:     serverVersion: number
 44:     lastSyncedAt: string
 45:     isDirty: boolean
 46:     syncStatus: BoardSyncStatus
 47:     conflictSnapshot: CloudConflictSnapshot | null
 48:   }) => void
 49: }
 50: 
 51: export type BoardEditorStore = StoreApi<BoardEditorUIState>
 52: 
 53: export function createBoardEditorStore(
 54:   initialBoard: AuthorizedWorkspaceBoard
 55: ): BoardEditorStore {
 56:   const initialSettings = parseCanvasSceneSettings(
 57:     initialBoard.scene.settings,
 58:     initialBoard.canvasTheme
 59:   )
 60: 
 61:   return createStore<BoardEditorUIState>((set) => ({
 62:     boardName: initialBoard.name,
 63:     canvasTheme: initialSettings.theme,
 64:     boardMode: initialSettings.boardMode,
 65:     syncStatus: "hydrating",
 66:     serverVersion: initialBoard.scene.version,
 67:     lastSyncedAt: initialBoard.scene.updatedAt,
 68:     isOnline: true,
 69:     isDirty: false,
 70:     syncErrorMessage: null,
 71:     conflictSnapshot: null,
 72: 
 73:     setBoardName: (boardName) => set({ boardName }),
 74:     setCanvasTheme: (canvasTheme) => set({ canvasTheme }),
 75:     setBoardMode: (boardMode) => set({ boardMode }),
 76:     setOnlineStatus: (isOnline) =>
 77:       set((state) => ({
 78:         isOnline,
 79:         syncStatus:
 80:           !isOnline && state.syncStatus !== "conflict"
 81:             ? "offline"
 82:             : isOnline && state.syncStatus === "offline"
 83:               ? state.isDirty
 84:                 ? "saved-local"
 85:                 : "synced"
 86:               : state.syncStatus,
 87:       })),
 88: 
 89:     markDirtyLocalDraft: () =>
 90:       set((state) => ({
 91:         isDirty: true,
 92:         syncErrorMessage: null,
 93:         syncStatus:
 94:           state.conflictSnapshot !== null
 95:             ? "conflict"
 96:             : state.isOnline
 97:               ? "saved-local"
 98:               : "offline",
 99:       })),
100: 
101:     markCloudSyncStarted: () =>
102:       set({
103:         syncStatus: "syncing",
104:         syncErrorMessage: null,
105:       }),
106: 
107:     markCloudSyncSucceeded: ({ version, updatedAt, stillDirty }) =>
108:       set((state) => ({
109:         serverVersion: version,
110:         lastSyncedAt: updatedAt,
111:         isDirty: stillDirty,
112:         syncErrorMessage: null,
113:         conflictSnapshot: null,
114:         syncStatus: stillDirty
115:           ? state.isOnline
116:             ? "saved-local"
117:             : "offline"
118:           : "synced",
119:       })),
120: 
121:     markCloudSyncFailed: (message) =>
122:       set((state) => ({
123:         syncErrorMessage: message,
124:         syncStatus: state.isOnline ? "error" : "offline",
125:       })),
126: 
127:     markVersionConflict: (conflictSnapshot) =>
128:       set({
129:         conflictSnapshot,
130:         syncStatus: "conflict",
131:         syncErrorMessage: null,
132:       }),
133: 
134:     clearConflictSnapshot: () => set({ conflictSnapshot: null }),
135: 
136:     hydrateFromSyncCheck: (payload) =>
137:       set({
138:         ...payload,
139:         syncErrorMessage: null,
140:       }),
141:   }))
142: }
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

## File: README.md
```markdown
1: ## Getting Started SketchSpace
```

## File: src/app/(base)/layout.tsx
```typescript
1: import type { ReactNode } from "react"
2: 
3: export default function BaseLayout({ children }: { children: ReactNode }) {
4:   return children
5: }
```

## File: src/app/offline/page.tsx
```typescript
 1: import { ArrowLeft01Icon, WifiOff01Icon } from "@hugeicons/core-free-icons"
 2: import type { Metadata } from "next"
 3: import Link from "next/link"
 4: 
 5: import { Icon } from "@/components/ui/icons"
 6: import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants"
 7: 
 8: export const metadata: Metadata = {
 9:   title: "Offline | SketchSpace",
10:   robots: { index: false, follow: false },
11: }
12: 
13: export default function OfflineFallbackPage() {
14:   return (
15:     <main className="flex min-h-dvh items-center justify-center bg-background p-6 text-foreground">
16:       <section className="w-full max-w-sm border border-border bg-card p-6">
17:         <div className="mb-4 flex size-10 items-center justify-center border border-border bg-paper text-muted-foreground">
18:           <Icon icon={WifiOff01Icon} size={20} strokeWidth={1.75} />
19:         </div>
20: 
21:         <h1 className="text-sm font-semibold tracking-tight">
22:           You are offline
23:         </h1>
24:         <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
25:           This board has not been cached on this device yet. Boards you have
26:           already opened and your local scratchpad remain available offline.
27:         </p>
28: 
29:         <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
30:           <Link
31:             href="/"
32:             className="inline-flex items-center gap-1.5 bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:border-foreground"
33:           >
34:             <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
35:             Open Scratchpad
36:           </Link>
37:           <Link
38:             href={WORKSPACE_ROOT_PATH}
39:             className="inline-flex items-center border border-border bg-paper px-3.5 py-2 text-xs font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
40:           >
41:             Retry Workspace
42:           </Link>
43:         </div>
44:       </section>
45:     </main>
46:   )
47: }
```

## File: src/app/workspace/[slug]/loading.tsx
```typescript
1: export default function WorkspaceBoardLoading() {
2:   return (
3:     <div className="flex h-dvh w-full items-center justify-center bg-paper">
4:       <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
5:         Loading sketchboard...
6:       </span>
7:     </div>
8:   )
9: }
```

## File: src/app/workspace/loading.tsx
```typescript
 1: const BOARD_SKELETON_ROW_IDS = [
 2:   "board-skeleton-row-1",
 3:   "board-skeleton-row-2",
 4:   "board-skeleton-row-3",
 5:   "board-skeleton-row-4",
 6:   "board-skeleton-row-5",
 7:   "board-skeleton-row-6",
 8: ] as const
 9: 
10: export default function WorkspaceDashboardLoading() {
11:   return (
12:     <div className="flex h-dvh w-full overflow-hidden bg-background">
13:       <div className="hidden w-64 shrink-0 border-r border-border bg-sidebar lg:block" />
14:       <div className="flex-1 p-5 lg:p-8">
15:         <div className="mb-5 h-5 w-32 animate-pulse bg-card" />
16:         <div className="divide-y divide-border border border-border bg-card">
17:           {BOARD_SKELETON_ROW_IDS.map((skeletonId) => (
18:             <div key={skeletonId} className="h-16 animate-pulse bg-card" />
19:           ))}
20:         </div>
21:       </div>
22:     </div>
23:   )
24: }
```

## File: src/app/manifest.ts
```typescript
 1: import type { MetadataRoute } from "next"
 2: 
 3: export default function manifest(): MetadataRoute.Manifest {
 4:   return {
 5:     id: "/",
 6:     name: "SketchSpace",
 7:     short_name: "SketchSpace",
 8:     description:
 9:       "Local-first infinite whiteboard for diagrams and visual notes.",
10:     start_url: "/",
11:     scope: "/",
12:     display: "standalone",
13:     orientation: "any",
14:     background_color: "#FAF9F6",
15:     theme_color: "#FAF9F6",
16:     categories: ["productivity", "design", "utilities"],
17:     icons: [
18:       {
19:         src: "/icons/icon-192.png",
20:         sizes: "192x192",
21:         type: "image/png",
22:         purpose: "any",
23:       },
24:       {
25:         src: "/icons/icon-512.png",
26:         sizes: "512x512",
27:         type: "image/png",
28:         purpose: "any",
29:       },
30:       {
31:         src: "/icons/icon-512.png",
32:         sizes: "512x512",
33:         type: "image/png",
34:         purpose: "maskable",
35:       },
36:     ],
37:   }
38: }
```

## File: src/app/not-found.tsx
```typescript
 1: import Link from "next/link"
 2: 
 3: import { Button } from "@/components/ui/button"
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
33:   )
34: }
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

## File: src/features/canvas/components/guest-editor-client.tsx
```typescript
  1: "use client"
  2: 
  3: import { useCallback, useState } from "react"
  4: import { useStore } from "zustand"
  5: 
  6: import ExcalidrawStage from "@/features/canvas/components/excalidraw-stage"
  7: import { GuestSettingsMenu } from "@/features/canvas/components/guest-settings-menu"
  8: import { SaveGuestBoardDialog } from "@/features/canvas/components/save-guest-board-dialog"
  9: import { useCanvasShortcuts } from "@/features/canvas/hooks/use-canvas-shortcuts"
 10: import { useGuestCanvasEngine } from "@/features/canvas/hooks/use-guest-canvas-engine"
 11: import { createGuestEditorStore } from "@/features/canvas/store/guest-editor-store"
 12: import { HugeiconsLibraryMenu } from "@/features/icons/components/hugeicons-library-menu"
 13: 
 14: interface GuestEditorClientProps {
 15:   isAuthenticated: boolean
 16:   shouldPromptImport: boolean
 17: }
 18: 
 19: export default function GuestEditorClient({
 20:   isAuthenticated,
 21:   shouldPromptImport,
 22: }: GuestEditorClientProps) {
 23:   const [editorStore] = useState(() => createGuestEditorStore())
 24:   const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
 25:   const boardMode = useStore(editorStore, (state) => state.boardMode)
 26: 
 27:   const {
 28:     hydratedInitialData,
 29:     registerExcalidrawApi,
 30:     handleExcalidrawSceneChange,
 31:     changeGuestCanvasTheme,
 32:     getExcalidrawApi,
 33:     changeGuestBoardMode,
 34:     clearGuestCanvas,
 35:     startSignInFlow,
 36:     promoteGuestBoardToWorkspace,
 37:   } = useGuestCanvasEngine({
 38:     isAuthenticated,
 39:     shouldPromptImport,
 40:     editorStore,
 41:   })
 42: 
 43:   const renderTopRightMenu = useCallback(
 44:     () => (
 45:       <div className="flex items-center gap-2">
 46:         <HugeiconsLibraryMenu
 47:           boardMode={boardMode}
 48:           getExcalidrawApi={getExcalidrawApi}
 49:         />
 50:         <GuestSettingsMenu
 51:           isAuthenticated={isAuthenticated}
 52:           editorStore={editorStore}
 53:           onChangeCanvasTheme={changeGuestCanvasTheme}
 54:           onChangeBoardMode={changeGuestBoardMode}
 55:           onClearCanvas={() => {
 56:             void clearGuestCanvas()
 57:           }}
 58:           onStartSignInFlow={() => {
 59:             void startSignInFlow()
 60:           }}
 61:           onOpenSaveDialog={() => editorStore.getState().openSaveDialog()}
 62:         />
 63:       </div>
 64:     ),
 65:     [
 66:       boardMode,
 67:       changeGuestBoardMode,
 68:       changeGuestCanvasTheme,
 69:       clearGuestCanvas,
 70:       editorStore,
 71:       getExcalidrawApi,
 72:       isAuthenticated,
 73:       startSignInFlow,
 74:     ]
 75:   )
 76: 
 77:   useCanvasShortcuts({
 78:     boardMode,
 79:     canvasTheme,
 80:     onChangeBoardMode: changeGuestBoardMode,
 81:     onChangeCanvasTheme: changeGuestCanvasTheme,
 82:   })
 83: 
 84:   return (
 85:     <main className="relative h-dvh w-full overflow-hidden bg-background text-foreground">
 86:       <section
 87:         aria-label="Sketchboard guest canvas"
 88:         className="relative flex size-full"
 89:       >
 90:         {hydratedInitialData ? (
 91:           <ExcalidrawStage
 92:             canvasTheme={canvasTheme}
 93:             boardMode={boardMode}
 94:             initialData={hydratedInitialData}
 95:             onRegisterApi={registerExcalidrawApi}
 96:             onSceneChange={handleExcalidrawSceneChange}
 97:             renderTopRightUI={renderTopRightMenu}
 98:           />
 99:         ) : (
100:           <div className="flex size-full items-center justify-center bg-paper">
101:             <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
102:               Initializing canvas...
103:             </span>
104:           </div>
105:         )}
106:       </section>
107: 
108:       <SaveGuestBoardDialog
109:         editorStore={editorStore}
110:         onConfirmSave={(boardName) => {
111:           void promoteGuestBoardToWorkspace(boardName)
112:         }}
113:       />
114:     </main>
115:   )
116: }
```

## File: src/features/cloudinary/lib/local-file-cache.ts
```typescript
  1: import { delMany, get, keys, set } from "idb-keyval"
  2: import { z } from "zod"
  3: 
  4: import {
  5:   type CachedWorkspaceFile,
  6:   WORKSPACE_FILE_ID_SCHEMA,
  7:   WORKSPACE_FILE_MIME_SCHEMA,
  8: } from "@/features/cloudinary/lib/constants"
  9: 
 10: const LOCAL_FILE_KEY_PREFIX = "sketchspace:file:v1:"
 11: 
 12: type WorkspaceFileMap = Map<string, CachedWorkspaceFile>
 13: 
 14: const CACHED_WORKSPACE_FILE_SCHEMA = z.object({
 15:   id: WORKSPACE_FILE_ID_SCHEMA,
 16:   mimeType: WORKSPACE_FILE_MIME_SCHEMA,
 17:   dataURL: z.string().startsWith("data:"),
 18:   created: z.number().finite(),
 19: })
 20: 
 21: function buildLocalBoardFileKey(boardId: string, fileId: string): string {
 22:   return `${LOCAL_FILE_KEY_PREFIX}${boardId}:${fileId}`
 23: }
 24: 
 25: export async function readLocalBoardFile(
 26:   boardId: string,
 27:   fileId: string
 28: ): Promise<CachedWorkspaceFile | null> {
 29:   if (typeof window === "undefined") {
 30:     return null
 31:   }
 32: 
 33:   try {
 34:     const stored = await get<unknown>(buildLocalBoardFileKey(boardId, fileId))
 35:     const parsed = CACHED_WORKSPACE_FILE_SCHEMA.safeParse(stored)
 36:     return parsed.success ? parsed.data : null
 37:   } catch {
 38:     return null
 39:   }
 40: }
 41: 
 42: export async function writeLocalBoardFile(
 43:   boardId: string,
 44:   file: CachedWorkspaceFile
 45: ): Promise<boolean> {
 46:   if (typeof window === "undefined") {
 47:     return false
 48:   }
 49: 
 50:   try {
 51:     await set(buildLocalBoardFileKey(boardId, file.id), file)
 52:     return true
 53:   } catch {
 54:     return false
 55:   }
 56: }
 57: 
 58: export async function readMultipleLocalBoardFiles(
 59:   boardId: string,
 60:   fileIds: readonly string[]
 61: ): Promise<WorkspaceFileMap> {
 62:   const results: WorkspaceFileMap = new Map()
 63:   if (typeof window === "undefined" || fileIds.length === 0) {
 64:     return results
 65:   }
 66: 
 67:   const entries = await Promise.all(
 68:     fileIds.map(async (fileId) => ({
 69:       fileId,
 70:       file: await readLocalBoardFile(boardId, fileId),
 71:     }))
 72:   )
 73: 
 74:   for (const entry of entries) {
 75:     if (entry.file) {
 76:       results.set(entry.fileId, entry.file)
 77:     }
 78:   }
 79: 
 80:   return results
 81: }
 82: 
 83: export async function deleteLocalBoardFiles(
 84:   boardId: string,
 85:   fileIds: readonly string[]
 86: ): Promise<void> {
 87:   if (typeof window === "undefined" || fileIds.length === 0) {
 88:     return
 89:   }
 90: 
 91:   try {
 92:     const keys = fileIds.map((fileId) =>
 93:       buildLocalBoardFileKey(boardId, fileId)
 94:     )
 95:     await delMany(keys)
 96:   } catch {
 97:     // Ignore cleanup failures in restricted browser storage contexts.
 98:   }
 99: }
100: 
101: export async function pruneStaleLocalBoardFiles(
102:   boardId: string,
103:   activeFileIds: ReadonlySet<string>
104: ): Promise<void> {
105:   if (typeof window === "undefined") {
106:     return
107:   }
108: 
109:   const boardFileKeyPrefix = `${LOCAL_FILE_KEY_PREFIX}${boardId}:`
110: 
111:   try {
112:     const allKeys = await keys()
113:     const staleKeys: IDBValidKey[] = []
114: 
115:     for (const key of allKeys) {
116:       if (typeof key !== "string" || !key.startsWith(boardFileKeyPrefix)) {
117:         continue
118:       }
119: 
120:       const fileId = key.slice(boardFileKeyPrefix.length)
121:       if (!activeFileIds.has(fileId)) {
122:         staleKeys.push(key)
123:       }
124:     }
125: 
126:     if (staleKeys.length > 0) {
127:       await delMany(staleKeys)
128:     }
129:   } catch {
130:     // Ignore cleanup failures in restricted browser storage contexts.
131:   }
132: }
```

## File: src/features/cloudinary/server/workspace-asset-storage.ts
```typescript
  1: import "server-only"
  2: 
  3: import { env } from "@/env.config"
  4: import { getCloudinaryClient } from "@/features/cloudinary/server/cloudinary-client"
  5: 
  6: const CLOUDINARY_DELETE_BATCH_SIZE = 100
  7: const SIGNED_DOWNLOAD_TTL_SECONDS = 60
  8: 
  9: export function buildWorkspaceCloudinaryFolderPath(params: {
 10:   organizationId: string
 11:   workspaceId: string
 12: }): string {
 13:   const cleanRootFolder = env.CLOUDINARY_UPLOAD_FOLDER.replace(/^\/+|\/+$/g, "")
 14:   return `${cleanRootFolder}/${params.organizationId}/${params.workspaceId}`
 15: }
 16: 
 17: export function buildWorkspaceCloudinaryPublicId(params: {
 18:   organizationId: string
 19:   workspaceId: string
 20:   fileId: string
 21: }): string {
 22:   const folderPath = buildWorkspaceCloudinaryFolderPath(params)
 23:   return `${folderPath}/${params.fileId}`
 24: }
 25: 
 26: export async function uploadWorkspaceAssetToCloudinary(params: {
 27:   organizationId: string
 28:   workspaceId: string
 29:   fileId: string
 30:   buffer: Buffer
 31: }): Promise<void> {
 32:   const cloudinary = getCloudinaryClient()
 33:   const assetFolder = buildWorkspaceCloudinaryFolderPath(params)
 34:   const publicId = buildWorkspaceCloudinaryPublicId(params)
 35: 
 36:   await new Promise<void>((resolve, reject) => {
 37:     const uploadStream = cloudinary.uploader.upload_stream(
 38:       {
 39:         public_id: publicId,
 40:         asset_folder: assetFolder,
 41:         display_name: params.fileId,
 42:         resource_type: "raw",
 43:         type: "authenticated",
 44:         overwrite: true,
 45:         unique_filename: false,
 46:         use_filename: false,
 47:       },
 48:       (error, result) => {
 49:         if (error || !result) {
 50:           reject(
 51:             error ?? new Error("Cloudinary did not return an upload result.")
 52:           )
 53:           return
 54:         }
 55:         resolve()
 56:       }
 57:     )
 58: 
 59:     uploadStream.end(params.buffer)
 60:   })
 61: }
 62: 
 63: export async function downloadWorkspaceAssetFromCloudinary(params: {
 64:   organizationId: string
 65:   workspaceId: string
 66:   fileId: string
 67: }): Promise<ArrayBuffer | null> {
 68:   const cloudinary = getCloudinaryClient()
 69:   const publicId = buildWorkspaceCloudinaryPublicId(params)
 70:   const expiresAtUnixSeconds =
 71:     Math.floor(Date.now() / 1000) + SIGNED_DOWNLOAD_TTL_SECONDS
 72: 
 73:   const signedDownloadUrl = cloudinary.utils.private_download_url(
 74:     publicId,
 75:     "",
 76:     {
 77:       resource_type: "raw",
 78:       type: "authenticated",
 79:       expires_at: expiresAtUnixSeconds,
 80:     }
 81:   )
 82: 
 83:   const response = await fetch(signedDownloadUrl, { cache: "no-store" })
 84:   if (response.status === 404) {
 85:     return null
 86:   }
 87:   if (!response.ok) {
 88:     throw new Error(
 89:       `Cloudinary asset download failed with status ${response.status}.`
 90:     )
 91:   }
 92: 
 93:   return response.arrayBuffer()
 94: }
 95: 
 96: export async function deleteWorkspaceAssetsFromCloudinary(params: {
 97:   organizationId: string
 98:   workspaceId: string
 99:   fileIds: readonly string[]
100:   removeEmptyFolder?: boolean
101: }): Promise<void> {
102:   if (params.fileIds.length === 0) {
103:     return
104:   }
105: 
106:   const cloudinary = getCloudinaryClient()
107:   const publicIds = params.fileIds.map((fileId) =>
108:     buildWorkspaceCloudinaryPublicId({
109:       organizationId: params.organizationId,
110:       workspaceId: params.workspaceId,
111:       fileId,
112:     })
113:   )
114: 
115:   for (
116:     let offset = 0;
117:     offset < publicIds.length;
118:     offset += CLOUDINARY_DELETE_BATCH_SIZE
119:   ) {
120:     const batch = publicIds.slice(offset, offset + CLOUDINARY_DELETE_BATCH_SIZE)
121:     await cloudinary.api.delete_resources(batch, {
122:       resource_type: "raw",
123:       type: "authenticated",
124:     })
125:   }
126: 
127:   if (params.removeEmptyFolder) {
128:     const boardFolderPath = buildWorkspaceCloudinaryFolderPath(params)
129:     try {
130:       await cloudinary.api.delete_folder(boardFolderPath)
131:     } catch {
132:       // Ignore when folder is already absent or still contains assets.
133:     }
134:   }
135: }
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

## File: src/app/(base)/page.tsx
```typescript
 1: import { getServerSession } from "@/features/auth/server/get-server-session"
 2: import { GuestEditorShell } from "@/features/canvas/components/guest-editor-shell"
 3: 
 4: interface HomePageProps {
 5:   searchParams: Promise<{ importGuest?: string }>
 6: }
 7: 
 8: export default async function HomePage({ searchParams }: HomePageProps) {
 9:   const [session, resolvedSearchParams] = await Promise.all([
10:     getServerSession(),
11:     searchParams,
12:   ])
13: 
14:   return (
15:     <GuestEditorShell
16:       isAuthenticated={session !== null}
17:       shouldPromptImport={resolvedSearchParams.importGuest === "1"}
18:     />
19:   )
20: }
```

## File: src/app/api/auth/[...all]/route.ts
```typescript
1: import { toNextJsHandler } from "better-auth/next-js"
2: 
3: import { auth } from "@/features/auth/server/auth"
4: 
5: export const { GET, POST } = toNextJsHandler(auth)
```

## File: src/app/api/workspace/[slug]/scene/route.ts
```typescript
  1: import { revalidatePath } from "next/cache"
  2: import { after, NextResponse } from "next/server"
  3: import { z } from "zod"
  4: 
  5: import { getServerSession } from "@/features/auth/server/get-server-session"
  6: import {
  7:   countActiveCanvasElements,
  8:   extractReferencedImageFileIds,
  9:   MAX_SCENE_REQUEST_BYTES,
 10:   PERSIST_BOARD_SCENE_REQUEST_SCHEMA,
 11:   type PersistBoardSceneResponse,
 12:   parseCanvasSceneSettings,
 13:   parsePersistedCanvasElements,
 14:   sanitizePersistedElement,
 15: } from "@/features/canvas/lib/canvas-scene-types"
 16: import { deleteWorkspaceAssetsFromCloudinary } from "@/features/cloudinary/server/workspace-asset-storage"
 17: import {
 18:   BOARD_SLUG_MAX_LENGTH,
 19:   WORKSPACE_ROOT_PATH,
 20: } from "@/features/workspace/lib/constants"
 21: import { prisma } from "@/lib/prisma"
 22: 
 23: const ROUTE_SLUG_SCHEMA = z
 24:   .string()
 25:   .min(1)
 26:   .max(BOARD_SLUG_MAX_LENGTH)
 27:   .regex(/^[a-z0-9-]+$/)
 28: 
 29: function jsonResponse(
 30:   body: PersistBoardSceneResponse,
 31:   status: number
 32: ): NextResponse<PersistBoardSceneResponse> {
 33:   return NextResponse.json(body, { status })
 34: }
 35: 
 36: export async function POST(
 37:   request: Request,
 38:   context: { params: Promise<{ slug: string }> }
 39: ) {
 40:   const [session, { slug }] = await Promise.all([
 41:     getServerSession(),
 42:     context.params,
 43:   ])
 44: 
 45:   if (!session) {
 46:     return jsonResponse(
 47:       { ok: false, code: "UNAUTHORIZED", error: "Session expired." },
 48:       401
 49:     )
 50:   }
 51: 
 52:   const parsedSlug = ROUTE_SLUG_SCHEMA.safeParse(slug)
 53:   if (!parsedSlug.success) {
 54:     return jsonResponse(
 55:       { ok: false, code: "NOT_FOUND", error: "Workspace board not found." },
 56:       404
 57:     )
 58:   }
 59: 
 60:   const contentLengthHeader = request.headers.get("content-length")
 61:   if (
 62:     contentLengthHeader !== null &&
 63:     Number(contentLengthHeader) > MAX_SCENE_REQUEST_BYTES
 64:   ) {
 65:     return jsonResponse(
 66:       {
 67:         ok: false,
 68:         code: "INVALID_PAYLOAD",
 69:         error: "Scene payload exceeds maximum size.",
 70:       },
 71:       413
 72:     )
 73:   }
 74: 
 75:   let rawBodyText: string
 76:   try {
 77:     rawBodyText = await request.text()
 78:   } catch {
 79:     return jsonResponse(
 80:       { ok: false, code: "INVALID_PAYLOAD", error: "Could not read body." },
 81:       400
 82:     )
 83:   }
 84: 
 85:   if (Buffer.byteLength(rawBodyText, "utf8") > MAX_SCENE_REQUEST_BYTES) {
 86:     return jsonResponse(
 87:       {
 88:         ok: false,
 89:         code: "INVALID_PAYLOAD",
 90:         error: "Scene payload exceeds maximum size.",
 91:       },
 92:       413
 93:     )
 94:   }
 95: 
 96:   let rawJsonBody: unknown
 97:   try {
 98:     rawJsonBody = JSON.parse(rawBodyText)
 99:   } catch {
100:     return jsonResponse(
101:       { ok: false, code: "INVALID_PAYLOAD", error: "Malformed JSON payload." },
102:       400
103:     )
104:   }
105: 
106:   const parsedRequest =
107:     PERSIST_BOARD_SCENE_REQUEST_SCHEMA.safeParse(rawJsonBody)
108:   if (!parsedRequest.success) {
109:     return jsonResponse(
110:       { ok: false, code: "INVALID_PAYLOAD", error: "Invalid scene payload." },
111:       400
112:     )
113:   }
114: 
115:   const sanitizedElements = parsedRequest.data.elements.map(
116:     sanitizePersistedElement
117:   )
118:   const activeElementsCount = countActiveCanvasElements(sanitizedElements)
119:   const activeReferencedFileIds = new Set(
120:     extractReferencedImageFileIds(sanitizedElements)
121:   )
122: 
123:   try {
124:     const transactionOutcome = await prisma.$transaction(async (tx) => {
125:       const authorizedBoard = await tx.workspace.findFirst({
126:         where: {
127:           slug: parsedSlug.data,
128:           deletedAt: null,
129:           organization: {
130:             members: {
131:               some: { userId: session.user.id },
132:             },
133:           },
134:         },
135:         select: {
136:           id: true,
137:           organizationId: true,
138:           name: true,
139:           canvasTheme: true,
140:           workspaceFiles: {
141:             select: { fileId: true },
142:           },
143:           scene: {
144:             select: {
145:               elements: true,
146:               settings: true,
147:               version: true,
148:               updatedAt: true,
149:             },
150:           },
151:         },
152:       })
153: 
154:       if (!authorizedBoard) {
155:         return { kind: "not-found" as const }
156:       }
157: 
158:       const existingVersion = authorizedBoard.scene?.version ?? 1
159:       const hasVersionMismatch =
160:         !parsedRequest.data.forceOverwrite &&
161:         existingVersion !== parsedRequest.data.baseVersion
162: 
163:       if (hasVersionMismatch && authorizedBoard.scene) {
164:         const parsedServerSettings = parseCanvasSceneSettings(
165:           authorizedBoard.scene.settings,
166:           authorizedBoard.canvasTheme
167:         )
168: 
169:         return {
170:           kind: "conflict" as const,
171:           serverScene: {
172:             boardName: authorizedBoard.name,
173:             canvasTheme: parsedServerSettings.theme,
174:             boardMode: parsedServerSettings.boardMode,
175:             elements: parsePersistedCanvasElements(
176:               authorizedBoard.scene.elements
177:             ),
178:             settings: parsedServerSettings,
179:             version: authorizedBoard.scene.version,
180:             updatedAt: authorizedBoard.scene.updatedAt.toISOString(),
181:           },
182:         }
183:       }
184: 
185:       const nextVersion = existingVersion + 1
186: 
187:       const updatedScene = await tx.scene.upsert({
188:         where: { workspaceId: authorizedBoard.id },
189:         create: {
190:           workspaceId: authorizedBoard.id,
191:           elements: sanitizedElements,
192:           settings: parsedRequest.data.settings,
193:           version: nextVersion,
194:         },
195:         update: {
196:           elements: sanitizedElements,
197:           settings: parsedRequest.data.settings,
198:           version: nextVersion,
199:         },
200:         select: {
201:           version: true,
202:           updatedAt: true,
203:         },
204:       })
205: 
206:       await tx.workspace.update({
207:         where: { id: authorizedBoard.id },
208:         data: {
209:           elementsCount: activeElementsCount,
210:           canvasTheme: parsedRequest.data.canvasTheme,
211:           ...(parsedRequest.data.boardName
212:             ? { name: parsedRequest.data.boardName }
213:             : {}),
214:         },
215:       })
216: 
217:       const prunedFileIds = authorizedBoard.workspaceFiles
218:         .map((file) => file.fileId)
219:         .filter((fileId) => !activeReferencedFileIds.has(fileId))
220: 
221:       if (prunedFileIds.length > 0) {
222:         await tx.workspaceFile.deleteMany({
223:           where: {
224:             workspaceId: authorizedBoard.id,
225:             fileId: { in: prunedFileIds },
226:           },
227:         })
228:       }
229: 
230:       return {
231:         kind: "saved" as const,
232:         workspaceId: authorizedBoard.id,
233:         organizationId: authorizedBoard.organizationId,
234:         version: updatedScene.version,
235:         updatedAt: updatedScene.updatedAt.toISOString(),
236:         prunedFileIds,
237:       }
238:     })
239: 
240:     if (transactionOutcome.kind === "not-found") {
241:       return jsonResponse(
242:         { ok: false, code: "NOT_FOUND", error: "Workspace board not found." },
243:         404
244:       )
245:     }
246: 
247:     if (transactionOutcome.kind === "conflict") {
248:       return jsonResponse(
249:         {
250:           ok: false,
251:           code: "VERSION_CONFLICT",
252:           serverScene: transactionOutcome.serverScene,
253:         },
254:         409
255:       )
256:     }
257: 
258:     if (transactionOutcome.prunedFileIds.length > 0) {
259:       after(async () => {
260:         try {
261:           await deleteWorkspaceAssetsFromCloudinary({
262:             organizationId: transactionOutcome.organizationId,
263:             workspaceId: transactionOutcome.workspaceId,
264:             fileIds: transactionOutcome.prunedFileIds,
265:             removeEmptyFolder: false,
266:           })
267:         } catch (error: unknown) {
268:           console.error(
269:             "[cloudinary] failed to prune removed board assets",
270:             error
271:           )
272:         }
273:       })
274:     }
275: 
276:     revalidatePath(WORKSPACE_ROOT_PATH)
277: 
278:     return jsonResponse(
279:       {
280:         ok: true,
281:         version: transactionOutcome.version,
282:         updatedAt: transactionOutcome.updatedAt,
283:         elementsCount: activeElementsCount,
284:         prunedFileIds: transactionOutcome.prunedFileIds,
285:       },
286:       200
287:     )
288:   } catch (error: unknown) {
289:     console.error("[canvas] scene sync failed", error)
290:     return jsonResponse(
291:       {
292:         ok: false,
293:         code: "INTERNAL_ERROR",
294:         error: "Could not save board scene.",
295:       },
296:       500
297:     )
298:   }
299: }
```

## File: src/app/workspace/[slug]/page.tsx
```typescript
 1: import Link from "next/link"
 2: 
 3: import { BoardEditorShell } from "@/features/canvas/components/board-editor-shell"
 4: import {
 5:   KEYBOARD_FOCUS_OUTLINE,
 6:   WORKSPACE_ROOT_PATH,
 7: } from "@/features/workspace/lib/constants"
 8: import { getAuthorizedWorkspaceBoardBySlug } from "@/features/workspace/lib/queries"
 9: import { cn } from "@/lib/utils"
10: 
11: interface WorkspaceBoardPageProps {
12:   params: Promise<{ slug: string }>
13: }
14: 
15: export default async function WorkspaceBoardPage({
16:   params,
17: }: WorkspaceBoardPageProps) {
18:   const { slug } = await params
19:   const board = await getAuthorizedWorkspaceBoardBySlug(slug)
20: 
21:   if (board.deletedAt !== null) {
22:     return (
23:       <main className="flex min-h-dvh items-center justify-center bg-background p-6">
24:         <div className="w-full max-w-md border border-border bg-card p-6 text-center">
25:           <h1 className="text-base font-semibold tracking-tight">
26:             This board is in Trash
27:           </h1>
28:           <p className="mt-2 text-xs text-muted-foreground">
29:             Restore &ldquo;{board.name}&rdquo; from your workspace trash before
30:             editing its canvas.
31:           </p>
32:           <Link
33:             href={WORKSPACE_ROOT_PATH}
34:             className={cn(
35:               "mt-5 inline-flex items-center justify-center bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:opacity-90",
36:               KEYBOARD_FOCUS_OUTLINE
37:             )}
38:           >
39:             Back to Workspace
40:           </Link>
41:         </div>
42:       </main>
43:     )
44:   }
45: 
46:   return <BoardEditorShell board={board} />
47: }
```

## File: src/app/workspace/layout.tsx
```typescript
 1: import { redirect } from "next/navigation"
 2: 
 3: import { getServerSession } from "@/features/auth/server/get-server-session"
 4: 
 5: export default async function WorkspaceLayout({
 6:   children,
 7: }: Readonly<{
 8:   children: React.ReactNode
 9: }>) {
10:   const session = await getServerSession()
11: 
12:   if (!session) {
13:     redirect("/auth?callbackURL=%2Fworkspace")
14:   }
15: 
16:   return children
17: }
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

## File: src/components/logo.tsx
```typescript
 1: import { cva, type VariantProps } from "class-variance-authority"
 2: import Link from "next/link"
 3: import type { ComponentProps } from "react"
 4: 
 5: import { cn } from "@/lib/utils"
 6: 
 7: const logoVariants = cva("flex w-fit items-center gap-2.5 select-none", {
 8:   variants: {
 9:     size: {
10:       sm: "[&_svg]:size-4 text-sm",
11:       md: "[&_svg]:size-5 text-base",
12:       lg: "[&_svg]:size-7 text-lg",
13:     },
14:   },
15:   defaultVariants: {
16:     size: "md",
17:   },
18: })
19: 
20: const iconWrapperVariants = cva("flex shrink-0 items-center justify-center", {
21:   variants: {
22:     variant: {
23:       default: "text-foreground",
24:       boxed:
25:         "rounded-md border border-primary/20 bg-primary/10 p-1.5 text-primary",
26:     },
27:   },
28:   defaultVariants: {
29:     variant: "default",
30:   },
31: })
32: 
33: type LogoProps = ComponentProps<"div"> &
34:   VariantProps<typeof logoVariants> &
35:   VariantProps<typeof iconWrapperVariants> & {
36:     hideIcon?: boolean
37:     href?: string
38:   }
39: 
40: export function Logo({
41:   className,
42:   size,
43:   variant,
44:   hideIcon = false,
45:   href = "/",
46:   ...props
47: }: LogoProps) {
48:   return (
49:     <Link
50:       href={href}
51:       className="w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
52:     >
53:       <div className={cn(logoVariants({ size }), className)} {...props}>
54:         {hideIcon ? null : (
55:           <span className={cn(iconWrapperVariants({ variant }))}>
56:             <svg
57:               width="24"
58:               height="24"
59:               viewBox="0 0 24 24"
60:               xmlns="http://www.w3.org/2000/svg"
61:               fill="currentColor"
62:               aria-hidden="true"
63:             >
64:               <title>Sketchboard</title>
65:               <path d="M4.10785e-06 14.2908C4.10785e-06 19.3706 4.10785e-06 19.2674 4.10785e-06 19.2674L4.76299 23.9817L9.64112 23.9941L9.63893 19.2428L4.83829 19.2528L4.87266 14.2961L4.10785e-06 14.2908Z" />
66:               <path d="M0.10474 9.70496C0.10474 4.62521 0.10474 4.7284 0.10474 4.7284L4.86772 0.0140815L9.74586 0.00170898L9.74366 4.75303L4.94303 4.74297L4.97739 9.69966L0.104736 9.70496H0.10474Z" />
67:               <path d="M24 9.70325C24 4.62351 24 4.72669 24 4.72669L19.237 0.0123726L14.3589 0L14.3611 4.75132L19.1617 4.74126L19.1274 9.69795L24 9.70325Z" />
68:               <path d="M23.8965 14.2968C23.8965 19.3765 23.8965 19.2733 23.8965 19.2733L19.1335 23.9876L14.2554 24L14.2576 19.2487L19.0582 19.2587L19.0238 14.3021L23.8965 14.2968Z" />
69:               <path d="M6.72168 11.8789L12.0534 6.57391L17.3889 11.8825L12.0273 17.2412L6.72168 11.8789Z" />
70:             </svg>
71:           </span>
72:         )}
73: 
74:         <p className="flex flex-col leading-none">
75:           <span className="font-semibold tracking-tight">Sketch</span>
76:           <span className="text-[11px] text-muted-foreground">Board</span>
77:         </p>
78:       </div>
79:     </Link>
80:   )
81: }
```

## File: src/components/relative-time.tsx
```typescript
 1: export function formatElapsedRelativeTime(isoTimestamp: string): string {
 2:   const parsedTimestampMs = Date.parse(isoTimestamp)
 3:   if (Number.isNaN(parsedTimestampMs)) {
 4:     return "Recently"
 5:   }
 6: 
 7:   const elapsedSeconds = Math.max(
 8:     0,
 9:     Math.floor((Date.now() - parsedTimestampMs) / 1000)
10:   )
11:   if (elapsedSeconds < 60) {
12:     return "Just now"
13:   }
14: 
15:   const elapsedMinutes = Math.floor(elapsedSeconds / 60)
16:   if (elapsedMinutes < 60) {
17:     return `${elapsedMinutes}m ago`
18:   }
19: 
20:   const elapsedHours = Math.floor(elapsedMinutes / 60)
21:   if (elapsedHours < 24) {
22:     return `${elapsedHours}h ago`
23:   }
24: 
25:   const elapsedDays = Math.floor(elapsedHours / 24)
26:   return elapsedDays === 1 ? "Yesterday" : `${elapsedDays}d ago`
27: }
28: 
29: export function RelativeTime({ isoDate }: { isoDate: string }) {
30:   return (
31:     <time dateTime={isoDate} suppressHydrationWarning>
32:       {formatElapsedRelativeTime(isoDate)}
33:     </time>
34:   )
35: }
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

## File: src/features/auth/components/auth-container.tsx
```typescript
 1: import Image from "next/image"
 2: import type { ReactNode } from "react"
 3: 
 4: import { Logo } from "@/components/logo"
 5: 
 6: export function AuthContainer({ children }: { children: ReactNode }) {
 7:   return (
 8:     <main className="relative min-h-dvh w-full overflow-hidden">
 9:       <Image
10:         src="/assets/auth.avif"
11:         alt="Auth background"
12:         fill
13:         sizes="100vw"
14:         loading="eager"
15:         aria-hidden="true"
16:         className="pointer-events-none hidden select-none object-cover object-left lg:block"
17:       />
18: 
19:       <div
20:         aria-hidden="true"
21:         className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] bg-white/55 backdrop-blur-md mask-[linear-gradient(to_right,transparent_0%,black_30%)] lg:block"
22:       />
23: 
24:       <div className="relative z-10 grid min-h-dvh w-full grid-cols-1 lg:grid-cols-3">
25:         <section className="flex min-h-dvh flex-col justify-between px-8 py-9 sm:px-10 lg:col-start-3">
26:           <div className="self-end">
27:             <Logo variant="boxed" />
28:           </div>
29: 
30:           <div className="mx-auto my-auto w-full max-w-sm py-8">{children}</div>
31: 
32:           <footer className="flex items-center justify-between pt-5 text-sm text-muted-foreground">
33:             <Logo hideIcon size="md" />
34:             <p className="font-mono tracking-tight">@SketchBoard</p>
35:           </footer>
36:         </section>
37:       </div>
38:     </main>
39:   )
40: }
```

## File: src/features/auth/components/social-auth-buttons.tsx
```typescript
 1: import {
 2:   Github01Icon,
 3:   GoogleIcon,
 4:   ReturnRequestFreeIcons,
 5: } from "@hugeicons/core-free-icons"
 6: import Link from "next/link"
 7: 
 8: import { Icon, type IconType } from "@/components/ui/icons"
 9: import { signInWithSocialProvider } from "@/features/auth/actions/sign-in-with-social-provider"
10: import { SocialSubmitButton } from "@/features/auth/components/social-submit-button"
11: import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants"
12: 
13: const SOCIAL_PROVIDERS = [
14:   { id: "google", name: "Google", icon: GoogleIcon },
15:   { id: "github", name: "GitHub", icon: Github01Icon },
16: ] as const satisfies ReadonlyArray<{
17:   id: "google" | "github"
18:   name: string
19:   icon: IconType
20: }>
21: 
22: interface SocialAuthButtonsProps {
23:   callbackURL?: string
24:   hasError?: boolean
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
82:   )
83: }
```

## File: src/features/canvas/components/excalidraw-stage.tsx
```typescript
 1: "use client"
 2: 
 3: import "@excalidraw/excalidraw/index.css"
 4: import "@/styles/excalidraw-theme.css"
 5: 
 6: import { Excalidraw } from "@excalidraw/excalidraw"
 7: import type {
 8:   AppState,
 9:   ExcalidrawImperativeAPI,
10:   ExcalidrawInitialDataState,
11:   ExcalidrawProps,
12: } from "@excalidraw/excalidraw/types"
13: 
14: import {
15:   getCanvasSurfaceStyle,
16:   getExcalidrawColorScheme,
17: } from "@/features/canvas/lib/canvas-presets"
18: import type {
19:   ExcalidrawSceneElements,
20:   ExcalidrawSceneFiles,
21: } from "@/features/canvas/lib/excalidraw-serialization"
22: import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
23: 
24: declare global {
25:   interface Window {
26:     EXCALIDRAW_ASSET_PATH?: string
27:   }
28: }
29: 
30: if (typeof window !== "undefined") {
31:   window.EXCALIDRAW_ASSET_PATH = "/"
32: }
33: 
34: const EXCALIDRAW_UI_OPTIONS = {
35:   canvasActions: {
36:     saveToActiveFile: false,
37:     loadScene: true,
38:     export: { saveFileToDisk: true },
39:     toggleTheme: false,
40:   },
41: } as const
42: 
43: interface ExcalidrawStageProps {
44:   canvasTheme: CanvasSurface
45:   boardMode: BoardMode
46:   initialData: ExcalidrawInitialDataState
47:   onRegisterApi: (api: ExcalidrawImperativeAPI) => void
48:   onSceneChange: (
49:     elements: ExcalidrawSceneElements,
50:     appState: AppState,
51:     files: ExcalidrawSceneFiles
52:   ) => void
53:   renderTopRightUI: NonNullable<ExcalidrawProps["renderTopRightUI"]>
54: }
55: 
56: export default function ExcalidrawStage({
57:   canvasTheme,
58:   boardMode,
59:   initialData,
60:   onRegisterApi,
61:   onSceneChange,
62:   renderTopRightUI,
63: }: ExcalidrawStageProps) {
64:   return (
65:     <div
66:       data-board-mode={boardMode}
67:       style={getCanvasSurfaceStyle(canvasTheme, boardMode)}
68:       className="sketchspace-canvas relative size-full flex-1 overflow-hidden"
69:     >
70:       <Excalidraw
71:         excalidrawAPI={onRegisterApi}
72:         initialData={initialData}
73:         onChange={onSceneChange}
74:         theme={getExcalidrawColorScheme(boardMode)}
75:         UIOptions={EXCALIDRAW_UI_OPTIONS}
76:         renderTopRightUI={renderTopRightUI}
77:       />
78:     </div>
79:   )
80: }
```

## File: src/features/canvas/lib/canvas-scene-types.ts
```typescript
  1: import { z } from "zod"
  2: 
  3: import { WORKSPACE_FILE_ID_SCHEMA } from "@/features/cloudinary/lib/constants"
  4: import { BOARD_NAME_MAX_LENGTH } from "@/features/workspace/lib/constants"
  5: import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
  6: import type { CanvasTheme, Prisma } from "@/generated/client"
  7: 
  8: export const LOCAL_SAVE_DEBOUNCE_MS = 400
  9: export const CLOUD_IDLE_SYNC_DEBOUNCE_MS = 30_000
 10: export const MAX_SCENE_REQUEST_BYTES = 4 * 1024 * 1024
 11: export const KEEPALIVE_SAFE_PAYLOAD_BYTES = 60 * 1024
 12: 
 13: export type BoardSyncStatus =
 14:   | "hydrating"
 15:   | "synced"
 16:   | "saved-local"
 17:   | "syncing"
 18:   | "offline"
 19:   | "conflict"
 20:   | "error"
 21: 
 22: export type CanvasSceneSettings = {
 23:   theme: CanvasSurface
 24:   boardMode: BoardMode
 25:   viewBackgroundColor: string
 26:   gridModeEnabled: boolean
 27:   zenModeEnabled: boolean
 28:   scrollX: number
 29:   scrollY: number
 30:   zoomValue: number
 31: }
 32: 
 33: export type PersistedCanvasElement = Prisma.InputJsonObject
 34: 
 35: export interface LocalBoardDraftRecord {
 36:   boardId: string
 37:   boardName: string
 38:   canvasTheme: CanvasSurface
 39:   boardMode: BoardMode
 40:   elements: PersistedCanvasElement[]
 41:   settings: CanvasSceneSettings
 42:   baseVersion: number
 43:   isDirty: boolean
 44:   localUpdatedAt: string
 45: }
 46: 
 47: export interface CloudConflictSnapshot {
 48:   boardName: string
 49:   canvasTheme: CanvasSurface
 50:   boardMode: BoardMode
 51:   elements: PersistedCanvasElement[]
 52:   settings: CanvasSceneSettings
 53:   version: number
 54:   updatedAt: string
 55: }
 56: 
 57: type JsonInputMember = Prisma.InputJsonValue | null
 58: 
 59: const JSON_INPUT_MEMBER_SCHEMA: z.ZodType<JsonInputMember> = z.lazy(() =>
 60:   z.union([
 61:     z.string(),
 62:     z.number(),
 63:     z.boolean(),
 64:     z.null(),
 65:     z.array(JSON_INPUT_MEMBER_SCHEMA),
 66:     z.record(z.string(), JSON_INPUT_MEMBER_SCHEMA),
 67:   ])
 68: )
 69: 
 70: const PERSISTED_ELEMENT_SCHEMA: z.ZodType<PersistedCanvasElement> = z.record(
 71:   z.string(),
 72:   JSON_INPUT_MEMBER_SCHEMA
 73: )
 74: 
 75: const CANVAS_SURFACE_ENUM_MAP = {
 76:   DOT: "DOT",
 77:   GRID: "GRID",
 78:   PLAIN: "PLAIN",
 79: } as const satisfies Record<CanvasSurface, CanvasSurface>
 80: 
 81: const BOARD_MODE_ENUM_MAP = {
 82:   LIGHT: "LIGHT",
 83:   DARK: "DARK",
 84:   GREEN: "GREEN",
 85: } as const satisfies Record<BoardMode, BoardMode>
 86: 
 87: export const CANVAS_SURFACE_SCHEMA = z.enum(CANVAS_SURFACE_ENUM_MAP)
 88: export const BOARD_MODE_SCHEMA = z.enum(BOARD_MODE_ENUM_MAP)
 89: 
 90: export const CANVAS_SCENE_SETTINGS_SCHEMA = z.object({
 91:   theme: CANVAS_SURFACE_SCHEMA,
 92:   boardMode: BOARD_MODE_SCHEMA,
 93:   viewBackgroundColor: z.string().min(1).max(64).default("transparent"),
 94:   gridModeEnabled: z.boolean().default(false),
 95:   zenModeEnabled: z.boolean().default(false),
 96:   scrollX: z.number().finite().default(0),
 97:   scrollY: z.number().finite().default(0),
 98:   zoomValue: z.number().finite().min(0.1).max(30).default(1),
 99: })
100: 
101: export const PERSIST_BOARD_SCENE_REQUEST_SCHEMA = z.object({
102:   elements: z.array(PERSISTED_ELEMENT_SCHEMA).max(20_000),
103:   settings: CANVAS_SCENE_SETTINGS_SCHEMA,
104:   canvasTheme: CANVAS_SURFACE_SCHEMA,
105:   boardMode: BOARD_MODE_SCHEMA,
106:   boardName: z.string().trim().min(1).max(BOARD_NAME_MAX_LENGTH).optional(),
107:   baseVersion: z.number().int().min(1),
108:   forceOverwrite: z.boolean().default(false),
109: })
110: 
111: export type PersistBoardSceneRequest = z.infer<
112:   typeof PERSIST_BOARD_SCENE_REQUEST_SCHEMA
113: >
114: 
115: export type PersistBoardSceneResponse =
116:   | {
117:       ok: true
118:       version: number
119:       updatedAt: string
120:       elementsCount: number
121:       prunedFileIds: string[]
122:     }
123:   | {
124:       ok: false
125:       code: "VERSION_CONFLICT"
126:       serverScene: CloudConflictSnapshot
127:     }
128:   | {
129:       ok: false
130:       code: "UNAUTHORIZED" | "NOT_FOUND" | "INVALID_PAYLOAD" | "INTERNAL_ERROR"
131:       error: string
132:     }
133: 
134: export function normalizeCanvasSurface(
135:   rawTheme: CanvasTheme | string
136: ): CanvasSurface {
137:   if (rawTheme === "GRID" || rawTheme === "PLAIN" || rawTheme === "DOT") {
138:     return rawTheme
139:   }
140:   return "DOT"
141: }
142: 
143: export function inferBoardModeFromLegacyTheme(
144:   rawTheme: CanvasTheme | string
145: ): BoardMode {
146:   return rawTheme === "CHALKBOARD" ? "GREEN" : "LIGHT"
147: }
148: 
149: export function buildDefaultCanvasSceneSettings(
150:   surface: CanvasSurface,
151:   boardMode: BoardMode
152: ): CanvasSceneSettings {
153:   return {
154:     theme: surface,
155:     boardMode,
156:     viewBackgroundColor: "transparent",
157:     gridModeEnabled: false,
158:     zenModeEnabled: false,
159:     scrollX: 0,
160:     scrollY: 0,
161:     zoomValue: 1,
162:   }
163: }
164: 
165: export function parseCanvasSceneSettings(
166:   rawSettings: unknown,
167:   fallbackTheme: CanvasTheme
168: ): CanvasSceneSettings {
169:   const defaultSurface = normalizeCanvasSurface(fallbackTheme)
170:   const defaultMode = inferBoardModeFromLegacyTheme(fallbackTheme)
171:   const defaults = buildDefaultCanvasSceneSettings(defaultSurface, defaultMode)
172: 
173:   if (typeof rawSettings !== "object" || rawSettings === null) {
174:     return defaults
175:   }
176: 
177:   const record = rawSettings as Record<string, unknown>
178:   const rawSurface =
179:     typeof record.theme === "string" ? record.theme : fallbackTheme
180:   const normalizedSurface = normalizeCanvasSurface(rawSurface)
181:   const normalizedBoardMode = BOARD_MODE_SCHEMA.safeParse(record.boardMode)
182:     .success
183:     ? (record.boardMode as BoardMode)
184:     : inferBoardModeFromLegacyTheme(rawSurface)
185: 
186:   const parsed = CANVAS_SCENE_SETTINGS_SCHEMA.safeParse({
187:     ...defaults,
188:     ...record,
189:     theme: normalizedSurface,
190:     boardMode: normalizedBoardMode,
191:   })
192: 
193:   return parsed.success ? parsed.data : defaults
194: }
195: 
196: export function sanitizePersistedElement(
197:   element: PersistedCanvasElement
198: ): PersistedCanvasElement {
199:   if (element.type !== "iframe") {
200:     return element
201:   }
202: 
203:   const rawCustomData = element.customData
204:   if (
205:     typeof rawCustomData !== "object" ||
206:     rawCustomData === null ||
207:     Array.isArray(rawCustomData) ||
208:     !("generationData" in rawCustomData)
209:   ) {
210:     return element
211:   }
212: 
213:   const { generationData: _discardedGenerationData, ...safeCustomData } =
214:     rawCustomData
215:   return {
216:     ...element,
217:     customData: safeCustomData,
218:   }
219: }
220: 
221: export function parsePersistedCanvasElements(
222:   rawElements: unknown
223: ): PersistedCanvasElement[] {
224:   const parsed = z.array(PERSISTED_ELEMENT_SCHEMA).safeParse(rawElements)
225:   if (!parsed.success) {
226:     return []
227:   }
228:   return parsed.data.map(sanitizePersistedElement)
229: }
230: 
231: export function countActiveCanvasElements(
232:   elements: readonly PersistedCanvasElement[]
233: ): number {
234:   let activeCount = 0
235:   for (const element of elements) {
236:     if (element.isDeleted !== true) {
237:       activeCount += 1
238:     }
239:   }
240:   return activeCount
241: }
242: 
243: export function buildBoardSceneFingerprint(params: {
244:   sceneVersion: number
245:   boardName: string
246:   canvasTheme: CanvasSurface
247:   boardMode: BoardMode
248:   settings: CanvasSceneSettings
249: }): string {
250:   return [
251:     params.sceneVersion,
252:     params.boardName,
253:     params.canvasTheme,
254:     params.boardMode,
255:     params.settings.viewBackgroundColor,
256:     params.settings.gridModeEnabled ? "1" : "0",
257:     params.settings.zenModeEnabled ? "1" : "0",
258:   ].join("|")
259: }
260: 
261: export function extractReferencedImageFileIds(
262:   elements: readonly PersistedCanvasElement[]
263: ): string[] {
264:   const referencedFileIds = new Set<string>()
265: 
266:   for (const element of elements) {
267:     if (
268:       element.type === "image" &&
269:       element.isDeleted !== true &&
270:       typeof element.fileId === "string" &&
271:       WORKSPACE_FILE_ID_SCHEMA.safeParse(element.fileId).success
272:     ) {
273:       referencedFileIds.add(element.fileId)
274:     }
275:   }
276: 
277:   return Array.from(referencedFileIds)
278: }
```

## File: src/features/workspace/context/workspace-provider.tsx
```typescript
  1: "use client"
  2: 
  3: import { useRouter } from "next/navigation"
  4: import {
  5:   createContext,
  6:   type ReactNode,
  7:   useCallback,
  8:   useContext,
  9:   useDeferredValue,
 10:   useMemo,
 11:   useState,
 12:   useTransition,
 13: } from "react"
 14: import { useStore } from "zustand"
 15: 
 16: import { authClient } from "@/features/auth/client/auth-client"
 17: import {
 18:   createWorkspaceBoardAction,
 19:   moveBoardToTrashOrRestoreAction,
 20:   permanentlyDeleteTrashedBoardAction,
 21: } from "@/features/workspace/actions/board-action"
 22: import {
 23:   countBoardsBySection,
 24:   filterAndSortWorkspaceBoards,
 25: } from "@/features/workspace/lib/board-selectors"
 26: import {
 27:   ACTIVE_BOARD_LIMIT,
 28:   buildWorkspaceBoardHref,
 29: } from "@/features/workspace/lib/constants"
 30: import type {
 31:   CreateBoardInput,
 32:   NavSection,
 33:   ServerActionResult,
 34:   WorkspaceBoardSummary,
 35:   WorkspaceDashboardData,
 36:   WorkspaceOrganizationSummary,
 37:   WorkspaceUserSummary,
 38: } from "@/features/workspace/lib/types"
 39: import {
 40:   createWorkspaceUIStore,
 41:   type WorkspaceUIState,
 42:   type WorkspaceUIStore,
 43: } from "@/features/workspace/store/workspace-ui-store"
 44: 
 45: const NETWORK_ERROR_MESSAGE = "Network error. Check your connection and retry."
 46: 
 47: interface WorkspaceServerSnapshot {
 48:   user: WorkspaceUserSummary
 49:   activeOrganization: WorkspaceOrganizationSummary
 50:   organizations: readonly WorkspaceOrganizationSummary[]
 51:   boards: readonly WorkspaceBoardSummary[]
 52:   boardCounts: Partial<Record<NavSection, number>>
 53:   canCreateBoard: boolean
 54: }
 55: 
 56: interface WorkspaceMutationActions {
 57:   createBoard: (input?: CreateBoardInput) => void
 58:   toggleBoardTrash: (board: WorkspaceBoardSummary) => void
 59:   deleteBoardPermanently: (board: WorkspaceBoardSummary) => void
 60:   switchOrganization: (organizationId: string) => void
 61: }
 62: 
 63: const WorkspaceUIStoreContext = createContext<WorkspaceUIStore | null>(null)
 64: const WorkspaceDataContext = createContext<WorkspaceServerSnapshot | null>(null)
 65: const WorkspaceActionsContext = createContext<WorkspaceMutationActions | null>(
 66:   null
 67: )
 68: const WorkspaceMutationPendingContext = createContext<boolean | null>(null)
 69: 
 70: function assertContextPresent<T>(value: T | null, hookName: string): T {
 71:   if (value === null) {
 72:     throw new Error(`${hookName} must be used within WorkspaceProvider.`)
 73:   }
 74:   return value
 75: }
 76: 
 77: export function WorkspaceProvider({
 78:   data,
 79:   children,
 80: }: {
 81:   data: WorkspaceDashboardData
 82:   children: ReactNode
 83: }) {
 84:   const router = useRouter()
 85:   const [uiStore] = useState(createWorkspaceUIStore)
 86:   const [isMutationPending, startMutationTransition] = useTransition()
 87: 
 88:   const activeOrganization = useMemo(
 89:     () =>
 90:       data.organizations.find(
 91:         (organization) => organization.id === data.activeOrganizationId
 92:       ) ?? data.organizations[0],
 93:     [data.organizations, data.activeOrganizationId]
 94:   )
 95: 
 96:   const serverSnapshot = useMemo<WorkspaceServerSnapshot | null>(() => {
 97:     if (!activeOrganization) {
 98:       return null
 99:     }
100: 
101:     const boardCounts = countBoardsBySection(data.boards)
102: 
103:     return {
104:       user: data.user,
105:       activeOrganization,
106:       organizations: data.organizations,
107:       boards: data.boards,
108:       boardCounts,
109:       canCreateBoard: (boardCounts.all ?? 0) < ACTIVE_BOARD_LIMIT,
110:     }
111:   }, [activeOrganization, data.boards, data.organizations, data.user])
112: 
113:   const executeServerBoardMutation = useCallback(
114:     <T,>(
115:       serverAction: () => Promise<ServerActionResult<T>>,
116:       onSuccess: (payload: T) => void
117:     ) => {
118:       startMutationTransition(async () => {
119:         try {
120:           const result = await serverAction()
121:           if (result.ok) {
122:             onSuccess(result.data)
123:           } else {
124:             uiStore.getState().showToast(result.error)
125:           }
126:         } catch {
127:           uiStore.getState().showToast(NETWORK_ERROR_MESSAGE)
128:         }
129:       })
130:     },
131:     [uiStore]
132:   )
133: 
134:   const mutationActions = useMemo<WorkspaceMutationActions>(
135:     () => ({
136:       createBoard: (input) => {
137:         executeServerBoardMutation(
138:           () => createWorkspaceBoardAction(input),
139:           (createdBoard) => {
140:             const { closeCreateBoardPrompt, showToast } = uiStore.getState()
141:             closeCreateBoardPrompt()
142:             showToast(`Created "${createdBoard.name}"`)
143:             router.push(buildWorkspaceBoardHref(createdBoard.slug))
144:           }
145:         )
146:       },
147:       toggleBoardTrash: (board) => {
148:         executeServerBoardMutation(
149:           () => moveBoardToTrashOrRestoreAction(board.id),
150:           ({ isTrashed }) => {
151:             uiStore
152:               .getState()
153:               .showToast(
154:                 isTrashed
155:                   ? `Moved "${board.name}" to trash`
156:                   : `Restored "${board.name}"`
157:               )
158:           }
159:         )
160:       },
161: 
162:       deleteBoardPermanently: (board) => {
163:         executeServerBoardMutation(
164:           () => permanentlyDeleteTrashedBoardAction(board.id),
165:           () => {
166:             uiStore.getState().showToast(`Permanently deleted "${board.name}"`)
167:           }
168:         )
169:       },
170: 
171:       switchOrganization: (organizationId) => {
172:         startMutationTransition(async () => {
173:           try {
174:             const { error } = await authClient.organization.setActive({
175:               organizationId,
176:             })
177:             if (error) {
178:               uiStore
179:                 .getState()
180:                 .showToast("Could not switch workspace. Please try again.")
181:               return
182:             }
183:             router.refresh()
184:           } catch {
185:             uiStore.getState().showToast(NETWORK_ERROR_MESSAGE)
186:           }
187:         })
188:       },
189:     }),
190:     [executeServerBoardMutation, router, uiStore]
191:   )
192: 
193:   if (!serverSnapshot) {
194:     return null
195:   }
196: 
197:   return (
198:     <WorkspaceUIStoreContext.Provider value={uiStore}>
199:       <WorkspaceDataContext.Provider value={serverSnapshot}>
200:         <WorkspaceActionsContext.Provider value={mutationActions}>
201:           <WorkspaceMutationPendingContext.Provider value={isMutationPending}>
202:             {children}
203:           </WorkspaceMutationPendingContext.Provider>
204:         </WorkspaceActionsContext.Provider>
205:       </WorkspaceDataContext.Provider>
206:     </WorkspaceUIStoreContext.Provider>
207:   )
208: }
209: 
210: export function useWorkspaceUIStore<Selected>(
211:   selector: (state: WorkspaceUIState) => Selected
212: ): Selected {
213:   const store = assertContextPresent(
214:     useContext(WorkspaceUIStoreContext),
215:     "useWorkspaceUIStore"
216:   )
217:   return useStore(store, selector)
218: }
219: 
220: export function useWorkspaceData(): WorkspaceServerSnapshot {
221:   return assertContextPresent(
222:     useContext(WorkspaceDataContext),
223:     "useWorkspaceData"
224:   )
225: }
226: 
227: export function useWorkspaceActions(): WorkspaceMutationActions {
228:   return assertContextPresent(
229:     useContext(WorkspaceActionsContext),
230:     "useWorkspaceActions"
231:   )
232: }
233: 
234: export function useIsWorkspaceMutationPending(): boolean {
235:   return assertContextPresent(
236:     useContext(WorkspaceMutationPendingContext),
237:     "useIsWorkspaceMutationPending"
238:   )
239: }
240: 
241: export function useFilteredWorkspaceBoards(): WorkspaceBoardSummary[] {
242:   const { boards } = useWorkspaceData()
243:   const activeSection = useWorkspaceUIStore((state) => state.activeSection)
244:   const searchQuery = useWorkspaceUIStore((state) => state.searchQuery)
245:   const sortBy = useWorkspaceUIStore((state) => state.sortBy)
246:   const deferredSearchQuery = useDeferredValue(searchQuery)
247: 
248:   return useMemo(
249:     () =>
250:       filterAndSortWorkspaceBoards(boards, {
251:         section: activeSection,
252:         searchQuery: deferredSearchQuery,
253:         sortBy,
254:       }),
255:     [boards, activeSection, deferredSearchQuery, sortBy]
256:   )
257: }
```

## File: src/features/workspace/lib/board-selectors.ts
```typescript
 1: import { RECENT_BOARDS_LIMIT } from "@/features/workspace/lib/constants"
 2: import type {
 3:   NavSection,
 4:   SortOption,
 5:   WorkspaceBoardSummary,
 6: } from "@/features/workspace/lib/types"
 7: 
 8: const BOARD_NAME_COLLATOR = new Intl.Collator(undefined, {
 9:   sensitivity: "base",
10: })
11: 
12: export function countBoardsBySection(
13:   boards: readonly WorkspaceBoardSummary[]
14: ): Partial<Record<NavSection, number>> {
15:   let activeBoardCount = 0
16: 
17:   for (const board of boards) {
18:     if (board.deletedAt === null) {
19:       activeBoardCount += 1
20:     }
21:   }
22: 
23:   return {
24:     all: activeBoardCount,
25:     recent: Math.min(RECENT_BOARDS_LIMIT, activeBoardCount),
26:     trash: boards.length - activeBoardCount,
27:   }
28: }
29: 
30: interface BoardFilterCriteria {
31:   section: NavSection
32:   searchQuery: string
33:   sortBy: SortOption
34: }
35: 
36: export function filterAndSortWorkspaceBoards(
37:   boardsOrderedByUpdatedAt: readonly WorkspaceBoardSummary[],
38:   { section, searchQuery, sortBy }: BoardFilterCriteria
39: ): WorkspaceBoardSummary[] {
40:   if (section === "shared" || section === "starred") {
41:     return []
42:   }
43: 
44:   const shouldShowTrashedBoards = section === "trash"
45:   const normalizedNeedle = searchQuery.trim().toLowerCase()
46: 
47:   let matchingBoards = boardsOrderedByUpdatedAt.filter((board) => {
48:     const isTrashed = board.deletedAt !== null
49:     if (isTrashed !== shouldShowTrashedBoards) {
50:       return false
51:     }
52:     return (
53:       normalizedNeedle === "" ||
54:       board.name.toLowerCase().includes(normalizedNeedle)
55:     )
56:   })
57: 
58:   if (section === "recent" && normalizedNeedle === "") {
59:     matchingBoards = matchingBoards.slice(0, RECENT_BOARDS_LIMIT)
60:   }
61: 
62:   if (sortBy === "name") {
63:     return matchingBoards.toSorted((leftBoard, rightBoard) =>
64:       BOARD_NAME_COLLATOR.compare(leftBoard.name, rightBoard.name)
65:     )
66:   }
67: 
68:   return matchingBoards
69: }
```

## File: src/features/workspace/lib/constants.ts
```typescript
 1: import type {
 2:   BoardMode,
 3:   CanvasSurface,
 4:   NavSection,
 5:   SortOption,
 6: } from "@/features/workspace/lib/types"
 7: import type { SketchPreset } from "@/generated/client"
 8: 
 9: export const WORKSPACE_ROOT_PATH = "/workspace"
10: 
11: export function buildWorkspaceBoardHref(boardSlug: string): string {
12:   return `${WORKSPACE_ROOT_PATH}/${encodeURIComponent(boardSlug)}`
13: }
14: 
15: export const ACTIVE_BOARD_LIMIT = 10
16: export const RECENT_BOARDS_LIMIT = 4
17: export const BOARD_NAME_MAX_LENGTH = 80
18: export const BOARD_SLUG_MAX_LENGTH = 96
19: export const DEFAULT_BOARD_NAME = "Untitled Sketchboard"
20: 
21: export const KEYBOARD_FOCUS_OUTLINE =
22:   "outline-none focus-visible:border-foreground"
23: 
24: export const SECTION_LABELS: Record<NavSection, string> = {
25:   all: "All Boards",
26:   recent: "Recent Boards",
27:   trash: "Trash",
28:   shared: "Shared",
29:   starred: "Starred",
30: }
31: 
32: export const SORT_OPTIONS: readonly { value: SortOption; label: string }[] = [
33:   { value: "updated", label: "Last edited" },
34:   { value: "name", label: "Alphabetical" },
35: ]
36: 
37: export const CANVAS_SURFACE_OPTIONS: readonly {
38:   value: CanvasSurface
39:   label: string
40: }[] = [
41:   { value: "DOT", label: "Dot Grid" },
42:   { value: "GRID", label: "Square" },
43:   { value: "PLAIN", label: "Plain" },
44: ]
45: 
46: export const BOARD_MODE_OPTIONS: readonly {
47:   value: BoardMode
48:   label: string
49: }[] = [
50:   { value: "LIGHT", label: "Light" },
51:   { value: "DARK", label: "Dark" },
52:   { value: "GREEN", label: "Green" },
53: ]
54: 
55: export const STARTER_LAYOUT_OPTIONS: readonly {
56:   value: Exclude<SketchPreset, "BLANK">
57:   label: string
58:   subtitle: string
59: }[] = [
60:   {
61:     value: "ARCHITECTURE",
62:     label: "System Architecture",
63:     subtitle: "Services, DB & queue",
64:   },
65:   {
66:     value: "WIREFRAME",
67:     label: "UI Wireframe",
68:     subtitle: "App layout & panels",
69:   },
70:   {
71:     value: "FLOWCHART",
72:     label: "Flowchart",
73:     subtitle: "Decision branches",
74:   },
75:   {
76:     value: "MINDMAP",
77:     label: "Mindmap",
78:     subtitle: "Central topic & nodes",
79:   },
80: ]
```

## File: src/features/workspace/store/workspace-ui-store.ts
```typescript
 1: import { createStore, type StoreApi } from "zustand/vanilla"
 2: 
 3: import type {
 4:   NavSection,
 5:   SortOption,
 6:   ViewMode,
 7: } from "@/features/workspace/lib/types"
 8: import type { SketchPreset } from "@/generated/client"
 9: 
10: export interface WorkspaceToastNotification {
11:   id: number
12:   message: string
13: }
14: 
15: export interface WorkspaceUIState {
16:   activeSection: NavSection
17:   searchQuery: string
18:   viewMode: ViewMode
19:   sortBy: SortOption
20:   isMobileNavOpen: boolean
21:   pendingCreateBoardPreset: SketchPreset | null
22:   toastNotification: WorkspaceToastNotification | null
23:   selectSection: (section: NavSection) => void
24:   setSearchQuery: (query: string) => void
25:   setViewMode: (mode: ViewMode) => void
26:   setSortBy: (sortBy: SortOption) => void
27:   openMobileNav: () => void
28:   closeMobileNav: () => void
29:   openCreateBoardPrompt: (preset?: SketchPreset) => void
30:   closeCreateBoardPrompt: () => void
31:   showToast: (message: string) => void
32:   clearToast: () => void
33: }
34: 
35: export type WorkspaceUIStore = StoreApi<WorkspaceUIState>
36: 
37: export function createWorkspaceUIStore(): WorkspaceUIStore {
38:   let nextToastId = 0
39: 
40:   return createStore<WorkspaceUIState>((set) => ({
41:     activeSection: "all",
42:     searchQuery: "",
43:     viewMode: "list",
44:     sortBy: "updated",
45:     isMobileNavOpen: false,
46:     pendingCreateBoardPreset: null,
47:     toastNotification: null,
48: 
49:     selectSection: (activeSection) =>
50:       set({ activeSection, isMobileNavOpen: false }),
51:     setSearchQuery: (searchQuery) => set({ searchQuery }),
52:     setViewMode: (viewMode) => set({ viewMode }),
53:     setSortBy: (sortBy) => set({ sortBy }),
54:     openMobileNav: () => set({ isMobileNavOpen: true }),
55:     closeMobileNav: () => set({ isMobileNavOpen: false }),
56:     openCreateBoardPrompt: (preset = "BLANK") =>
57:       set({ pendingCreateBoardPreset: preset, isMobileNavOpen: false }),
58:     closeCreateBoardPrompt: () => set({ pendingCreateBoardPreset: null }),
59:     showToast: (message) => {
60:       nextToastId += 1
61:       set({ toastNotification: { id: nextToastId, message } })
62:     },
63:     clearToast: () => set({ toastNotification: null }),
64:   }))
65: }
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

## File: repomix.config.json
```json
 1: {
 2:   "$schema": "https://repomix.com/schemas/latest/schema.json",
 3:   "output": {
 4:     "filePath": ".context/sketch-space.md",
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

## File: src/components/ui/button.tsx
```typescript
 1: import { Button as ButtonPrimitive } from "@base-ui/react/button"
 2: import { cva, type VariantProps } from "class-variance-authority"
 3: 
 4: import { cn } from "@/lib/utils"
 5: 
 6: const buttonVariants = cva(
 7:   "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
 8:   {
 9:     variants: {
10:       variant: {
11:         default: "bg-primary text-primary-foreground hover:bg-primary/80",
12:         outline:
13:           "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
14:         secondary:
15:           "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
16:         ghost:
17:           "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
18:         destructive:
19:           "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
20:         link: "text-primary underline-offset-4 hover:underline",
21:       },
22:       size: {
23:         default:
24:           "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
25:         xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
26:         sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
27:         lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
28:         icon: "size-8",
29:         "icon-xs":
30:           "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
31:         "icon-sm":
32:           "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
33:         "icon-lg": "size-9",
34:       },
35:     },
36:     defaultVariants: {
37:       variant: "default",
38:       size: "default",
39:     },
40:   }
41: )
42: 
43: function Button({
44:   className,
45:   variant = "default",
46:   size = "default",
47:   ...props
48: }: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
49:   return (
50:     <ButtonPrimitive
51:       data-slot="button"
52:       className={cn(buttonVariants({ variant, size, className }))}
53:       {...props}
54:     />
55:   )
56: }
57: 
58: export { Button, buttonVariants }
```

## File: src/features/auth/actions/sign-in-with-social-provider.ts
```typescript
 1: "use server"
 2: 
 3: import { headers } from "next/headers"
 4: import { redirect } from "next/navigation"
 5: import { z } from "zod"
 6: 
 7: import { sanitizeRelativeRedirectPath } from "@/features/auth/lib/redirect-path"
 8: import { auth } from "@/features/auth/server/auth"
 9: import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants"
10: 
11: const OAUTH_ERROR_REDIRECT_PATH = "/auth?error=oauth"
12: const SUPPORTED_PROVIDER_SCHEMA = z.enum(["google", "github"])
13: 
14: export async function signInWithSocialProvider(formData: FormData) {
15:   const parsedProvider = SUPPORTED_PROVIDER_SCHEMA.safeParse(
16:     formData.get("provider")
17:   )
18:   if (!parsedProvider.success) {
19:     redirect(OAUTH_ERROR_REDIRECT_PATH)
20:   }
21: 
22:   const callbackURL = sanitizeRelativeRedirectPath(
23:     formData.get("callbackURL"),
24:     WORKSPACE_ROOT_PATH
25:   )
26: 
27:   let authorizationUrl: string | undefined
28: 
29:   try {
30:     const response = await auth.api.signInSocial({
31:       body: {
32:         provider: parsedProvider.data,
33:         callbackURL,
34:         errorCallbackURL: OAUTH_ERROR_REDIRECT_PATH,
35:       },
36:       headers: await headers(),
37:     })
38:     authorizationUrl = response.url
39:   } catch (error: unknown) {
40:     console.error("[auth] social sign-in failed", error)
41:   }
42: 
43:   redirect(authorizationUrl ?? OAUTH_ERROR_REDIRECT_PATH)
44: }
```

## File: src/features/auth/components/social-submit-button.tsx
```typescript
 1: "use client"
 2: 
 3: import { ArrowRight01Icon, Loading03Icon } from "@hugeicons/core-free-icons"
 4: import type { ReactNode } from "react"
 5: import { useFormStatus } from "react-dom"
 6: 
 7: import { Icon } from "@/components/ui/icons"
 8: 
 9: interface SocialSubmitButtonProps {
10:   provider: "google" | "github"
11:   label: string
12:   icon: ReactNode
13: }
14: 
15: export function SocialSubmitButton({
16:   provider,
17:   label,
18:   icon,
19: }: SocialSubmitButtonProps) {
20:   const { pending, data } = useFormStatus()
21:   const isSubmittingThisProvider = pending && data?.get("provider") === provider
22: 
23:   return (
24:     <button
25:       type="submit"
26:       name="provider"
27:       value={provider}
28:       disabled={pending}
29:       aria-busy={isSubmittingThisProvider}
30:       className="group relative flex h-11 w-full cursor-pointer items-center justify-center border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-foreground/30 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-55"
31:     >
32:       <span className="flex items-center gap-1.5">
33:         <span className="flex size-5 items-center justify-center">
34:           {isSubmittingThisProvider ? (
35:             <Icon icon={Loading03Icon} className="size-4 animate-spin" />
36:           ) : (
37:             icon
38:           )}
39:         </span>
40:         <span>{isSubmittingThisProvider ? "Redirecting..." : label}</span>
41:         <Icon
42:           icon={ArrowRight01Icon}
43:           strokeWidth={2.5}
44:           className="size-4 -translate-x-1 text-muted-foreground opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
45:         />
46:       </span>
47:     </button>
48:   )
49: }
```

## File: src/features/canvas/components/board-editor-client.tsx
```typescript
  1: "use client"
  2: 
  3: import { useCallback, useState } from "react"
  4: import { useStore } from "zustand"
  5: 
  6: import { BoardConflictBanner } from "@/features/canvas/components/board-conflict-banner"
  7: import { BoardSettingsMenu } from "@/features/canvas/components/board-settings-menu"
  8: import ExcalidrawStage from "@/features/canvas/components/excalidraw-stage"
  9: import { useBoardSyncEngine } from "@/features/canvas/hooks/use-board-sync-engine"
 10: import { useCanvasShortcuts } from "@/features/canvas/hooks/use-canvas-shortcuts"
 11: import { createBoardEditorStore } from "@/features/canvas/store/board-editor-store"
 12: import { HugeiconsLibraryMenu } from "@/features/icons/components/hugeicons-library-menu"
 13: import type { AuthorizedWorkspaceBoard } from "@/features/workspace/lib/types"
 14: 
 15: export default function BoardEditorClient({
 16:   board,
 17: }: {
 18:   board: AuthorizedWorkspaceBoard
 19: }) {
 20:   const [editorStore] = useState(() => createBoardEditorStore(board))
 21:   const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
 22:   const boardMode = useStore(editorStore, (state) => state.boardMode)
 23: 
 24:   const {
 25:     hydratedInitialData,
 26:     registerExcalidrawApi,
 27:     handleExcalidrawSceneChange,
 28:     changeBoardCanvasTheme,
 29:     changeBoardMode,
 30:     commitBoardRename,
 31:     getExcalidrawApi,
 32:     triggerManualCloudSync,
 33:     resolveConflictWithLocalDraft,
 34:     resolveConflictWithCloudScene,
 35:   } = useBoardSyncEngine(board, editorStore)
 36: 
 37:   const renderTopRightSettingsMenu = useCallback(
 38:     () => (
 39:       <div className="flex items-center gap-2">
 40:         <HugeiconsLibraryMenu
 41:           boardMode={boardMode}
 42:           getExcalidrawApi={getExcalidrawApi}
 43:         />
 44:         <BoardSettingsMenu
 45:           organizationName={board.organizationName}
 46:           editorStore={editorStore}
 47:           onRenameBoard={commitBoardRename}
 48:           onChangeCanvasTheme={changeBoardCanvasTheme}
 49:           onChangeBoardMode={changeBoardMode}
 50:           onTriggerManualSync={triggerManualCloudSync}
 51:         />
 52:       </div>
 53:     ),
 54:     [
 55:       board.organizationName,
 56:       changeBoardCanvasTheme,
 57:       changeBoardMode,
 58:       getExcalidrawApi,
 59:       boardMode,
 60:       commitBoardRename,
 61:       editorStore,
 62:       triggerManualCloudSync,
 63:     ]
 64:   )
 65: 
 66:   useCanvasShortcuts({
 67:     boardMode,
 68:     canvasTheme,
 69:     onChangeBoardMode: changeBoardMode,
 70:     onChangeCanvasTheme: changeBoardCanvasTheme,
 71:   })
 72: 
 73:   return (
 74:     <main className="relative h-dvh w-full overflow-hidden bg-background text-foreground">
 75:       <section
 76:         aria-label="Sketchboard infinite canvas"
 77:         className="relative flex size-full"
 78:       >
 79:         {hydratedInitialData ? (
 80:           <ExcalidrawStage
 81:             canvasTheme={canvasTheme}
 82:             boardMode={boardMode}
 83:             initialData={hydratedInitialData}
 84:             onRegisterApi={registerExcalidrawApi}
 85:             onSceneChange={handleExcalidrawSceneChange}
 86:             renderTopRightUI={renderTopRightSettingsMenu}
 87:           />
 88:         ) : (
 89:           <div className="flex size-full items-center justify-center bg-paper">
 90:             <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
 91:               Initializing canvas...
 92:             </span>
 93:           </div>
 94:         )}
 95:       </section>
 96: 
 97:       <BoardConflictBanner
 98:         editorStore={editorStore}
 99:         onKeepLocalDraft={resolveConflictWithLocalDraft}
100:         onLoadCloudVersion={() => {
101:           void resolveConflictWithCloudScene()
102:         }}
103:       />
104:     </main>
105:   )
106: }
```

## File: src/features/workspace/components/board-actions-menu.tsx
```typescript
  1: "use client"
  2: 
  3: import {
  4:   Delete02Icon,
  5:   MoreHorizontalIcon,
  6:   RefreshIcon,
  7: } from "@hugeicons/core-free-icons"
  8: import { type ReactNode, useCallback, useRef, useState } from "react"
  9: 
 10: import { Icon, type IconType } from "@/components/ui/icons"
 11: import {
 12:   useIsWorkspaceMutationPending,
 13:   useWorkspaceActions,
 14: } from "@/features/workspace/context/workspace-provider"
 15: import { KEYBOARD_FOCUS_OUTLINE } from "@/features/workspace/lib/constants"
 16: import type { WorkspaceBoardSummary } from "@/features/workspace/lib/types"
 17: import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction"
 18: import { cn } from "@/lib/utils"
 19: 
 20: const MENU_ITEM_TONE_CLASSES = {
 21:   success: "text-emerald-700",
 22:   danger: "text-destructive",
 23: } as const
 24: 
 25: function ActionMenuItem({
 26:   icon,
 27:   tone,
 28:   onClick,
 29:   children,
 30: }: {
 31:   icon: IconType
 32:   tone: keyof typeof MENU_ITEM_TONE_CLASSES
 33:   onClick: () => void
 34:   children: ReactNode
 35: }) {
 36:   return (
 37:     <button
 38:       type="button"
 39:       role="menuitem"
 40:       onClick={onClick}
 41:       className={cn(
 42:         "flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs hover:bg-accent",
 43:         MENU_ITEM_TONE_CLASSES[tone],
 44:         KEYBOARD_FOCUS_OUTLINE
 45:       )}
 46:     >
 47:       <Icon icon={icon} size={14} strokeWidth={1.75} />
 48:       {children}
 49:     </button>
 50:   )
 51: }
 52: 
 53: export function BoardActionsMenu({ board }: { board: WorkspaceBoardSummary }) {
 54:   const { toggleBoardTrash, deleteBoardPermanently } = useWorkspaceActions()
 55:   const isMutationPending = useIsWorkspaceMutationPending()
 56: 
 57:   const [isMenuOpen, setIsMenuOpen] = useState(false)
 58:   const containerRef = useRef<HTMLDivElement>(null)
 59:   const closeMenu = useCallback(() => setIsMenuOpen(false), [])
 60: 
 61:   useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu)
 62: 
 63:   const isTrashed = board.deletedAt !== null
 64: 
 65:   return (
 66:     <div ref={containerRef} className="relative z-10">
 67:       <button
 68:         type="button"
 69:         aria-label={`Actions for ${board.name}`}
 70:         aria-expanded={isMenuOpen}
 71:         aria-haspopup="menu"
 72:         disabled={isMutationPending}
 73:         onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
 74:         className={cn(
 75:           "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-50",
 76:           KEYBOARD_FOCUS_OUTLINE
 77:         )}
 78:       >
 79:         <Icon icon={MoreHorizontalIcon} size={16} strokeWidth={1.75} />
 80:       </button>
 81: 
 82:       {isMenuOpen ? (
 83:         <div
 84:           role="menu"
 85:           className="absolute right-0 top-8 z-30 w-44 border border-border bg-popover py-1 shadow-lg"
 86:         >
 87:           <ActionMenuItem
 88:             icon={isTrashed ? RefreshIcon : Delete02Icon}
 89:             tone={isTrashed ? "success" : "danger"}
 90:             onClick={() => {
 91:               closeMenu()
 92:               toggleBoardTrash(board)
 93:             }}
 94:           >
 95:             {isTrashed ? "Restore board" : "Move to trash"}
 96:           </ActionMenuItem>
 97:           {isTrashed ? (
 98:             <ActionMenuItem
 99:               icon={Delete02Icon}
100:               tone="danger"
101:               onClick={() => {
102:                 closeMenu()
103:                 deleteBoardPermanently(board)
104:               }}
105:             >
106:               Delete permanently
107:             </ActionMenuItem>
108:           ) : null}
109:         </div>
110:       ) : null}
111:     </div>
112:   )
113: }
```

## File: src/lib/slugify.ts
```typescript
 1: import { randomInt } from "node:crypto"
 2: 
 3: const MIN_TEN_DIGIT_BOARD_SLUG = 1_000_000_000
 4: const MAX_TEN_DIGIT_BOARD_SLUG_EXCLUSIVE = 10_000_000_000
 5: 
 6: function normalizeSlugSegment(rawValue: string, maxLength: number): string {
 7:   return rawValue
 8:     .toLowerCase()
 9:     .replace(/[^a-z0-9]+/g, "-")
10:     .replace(/^-|-$/g, "")
11:     .slice(0, maxLength)
12: }
13: 
14: export function generateNumericBoardSlug(): string {
15:   return randomInt(
16:     MIN_TEN_DIGIT_BOARD_SLUG,
17:     MAX_TEN_DIGIT_BOARD_SLUG_EXCLUSIVE
18:   ).toString()
19: }
20: 
21: export function generateOrganizationSlug(ownerName: string): string {
22:   return normalizeSlugSegment(ownerName, 32) || "workspace"
23: }
24: 
25: export function extractNameInitials(displayName: string): string {
26:   const words = displayName.trim().split(/\s+/).filter(Boolean)
27:   const firstWord = words[0] ?? ""
28:   const secondWord = words[1] ?? ""
29: 
30:   if (secondWord) {
31:     return `${firstWord.charAt(0)}${secondWord.charAt(0)}`.toUpperCase()
32:   }
33: 
34:   return firstWord.slice(0, 2).toUpperCase() || "SB"
35: }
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
18:     CLOUDINARY_CLOUD_NAME: z.string().min(1),
19:     CLOUDINARY_API_KEY: z.string().min(1),
20:     CLOUDINARY_API_SECRET: z.string().min(1),
21:     CLOUDINARY_UPLOAD_FOLDER: z
22:       .string()
23:       .trim()
24:       .min(1)
25:       .max(64)
26:       .regex(/^[a-zA-Z0-9/_-]+$/)
27:       .default("sketchspace"),
28:   },
29: 
30:   client: {
31:     NEXT_PUBLIC_APP_URL: z.url().optional(),
32:   },
33: 
34:   shared: {
35:     NODE_ENV: z
36:       .enum(["development", "test", "production"])
37:       .default("development"),
38:   },
39: 
40:   experimental__runtimeEnv: {
41:     NODE_ENV: process.env.NODE_ENV,
42:     NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
43:   },
44: 
45:   emptyStringAsUndefined: true,
46: 
47:   skipValidation:
48:     process.env.SKIP_ENV_VALIDATION === "true" ||
49:     process.env.SKIP_ENV_VALIDATION === "1",
50: })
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
44: dump
45: docs
46: todo.md
47: generated
48: public/fonts
```

## File: src/features/workspace/lib/queries.ts
```typescript
  1: import "server-only"
  2: 
  3: import { notFound, redirect } from "next/navigation"
  4: import { cache } from "react"
  5: import { z } from "zod"
  6: 
  7: import { createPersonalOrganization } from "@/features/auth/server/create-personal-organization"
  8: import { getServerSession } from "@/features/auth/server/get-server-session"
  9: import {
 10:   BOARD_SLUG_MAX_LENGTH,
 11:   buildWorkspaceBoardHref,
 12: } from "@/features/workspace/lib/constants"
 13: import type {
 14:   AuthorizedWorkspaceBoard,
 15:   WorkspaceBoardSummary,
 16:   WorkspaceDashboardData,
 17: } from "@/features/workspace/lib/types"
 18: import { prisma } from "@/lib/prisma"
 19: import { extractNameInitials } from "@/lib/slugify"
 20: 
 21: const WORKSPACE_BOARD_SUMMARY_SELECT = {
 22:   id: true,
 23:   slug: true,
 24:   name: true,
 25:   canvasTheme: true,
 26:   sketchPreset: true,
 27:   elementsCount: true,
 28:   deletedAt: true,
 29:   updatedAt: true,
 30: } as const
 31: 
 32: const BOARD_SLUG_SCHEMA = z
 33:   .string()
 34:   .min(1)
 35:   .max(BOARD_SLUG_MAX_LENGTH)
 36:   .regex(/^[a-z0-9-]+$/)
 37: 
 38: export function resolveActiveOrganizationMembership<
 39:   T extends { organizationId: string },
 40: >(
 41:   memberships: readonly T[],
 42:   preferredOrganizationId: string | null | undefined
 43: ): T | undefined {
 44:   return (
 45:     memberships.find(
 46:       (membership) => membership.organizationId === preferredOrganizationId
 47:     ) ?? memberships[0]
 48:   )
 49: }
 50: 
 51: const getUserOrganizationMemberships = cache(async (userId: string) =>
 52:   prisma.member.findMany({
 53:     where: { userId },
 54:     orderBy: { createdAt: "asc" },
 55:     select: {
 56:       organizationId: true,
 57:       role: true,
 58:       organization: {
 59:         select: {
 60:           id: true,
 61:           name: true,
 62:           _count: { select: { members: true } },
 63:         },
 64:       },
 65:     },
 66:   })
 67: )
 68: 
 69: async function ensureUserHasDefaultOrganization(user: {
 70:   id: string
 71:   name: string
 72: }) {
 73:   await createPersonalOrganization(user)
 74: 
 75:   return prisma.member.findMany({
 76:     where: { userId: user.id },
 77:     orderBy: { createdAt: "asc" },
 78:     select: {
 79:       organizationId: true,
 80:       role: true,
 81:       organization: {
 82:         select: {
 83:           id: true,
 84:           name: true,
 85:           _count: { select: { members: true } },
 86:         },
 87:       },
 88:     },
 89:   })
 90: }
 91: 
 92: async function fetchOrganizationBoards(
 93:   organizationId: string
 94: ): Promise<WorkspaceBoardSummary[]> {
 95:   const boards = await prisma.workspace.findMany({
 96:     where: { organizationId },
 97:     orderBy: { updatedAt: "desc" },
 98:     select: WORKSPACE_BOARD_SUMMARY_SELECT,
 99:   })
100: 
101:   return boards.map((board) => ({
102:     ...board,
103:     deletedAt: board.deletedAt?.toISOString() ?? null,
104:     updatedAt: board.updatedAt.toISOString(),
105:   }))
106: }
107: 
108: export async function getWorkspaceDashboardData(): Promise<WorkspaceDashboardData> {
109:   const session = await getServerSession()
110:   if (!session) {
111:     redirect("/auth?callbackURL=%2Fworkspace")
112:   }
113: 
114:   const preferredOrganizationId = session.session.activeOrganizationId
115: 
116:   const [initialMemberships, speculativeBoards] = await Promise.all([
117:     getUserOrganizationMemberships(session.user.id),
118:     preferredOrganizationId
119:       ? fetchOrganizationBoards(preferredOrganizationId)
120:       : Promise.resolve<WorkspaceBoardSummary[] | null>(null),
121:   ])
122: 
123:   const memberships =
124:     initialMemberships.length > 0
125:       ? initialMemberships
126:       : await ensureUserHasDefaultOrganization(session.user)
127: 
128:   const activeMembership = resolveActiveOrganizationMembership(
129:     memberships,
130:     preferredOrganizationId
131:   )
132:   if (!activeMembership) {
133:     notFound()
134:   }
135: 
136:   const canReuseSpeculativeBoards =
137:     speculativeBoards !== null &&
138:     activeMembership.organizationId === preferredOrganizationId
139: 
140:   const boards = canReuseSpeculativeBoards
141:     ? speculativeBoards
142:     : await fetchOrganizationBoards(activeMembership.organizationId)
143: 
144:   return {
145:     user: {
146:       name: session.user.name,
147:       initials: extractNameInitials(session.user.name),
148:       roleLabel:
149:         activeMembership.role === "owner" ? "Workspace Owner" : "Member",
150:     },
151:     activeOrganizationId: activeMembership.organizationId,
152:     organizations: memberships.map(({ organization }) => ({
153:       id: organization.id,
154:       name: organization.name,
155:       initials: extractNameInitials(organization.name),
156:       memberCount: organization._count.members,
157:     })),
158:     boards,
159:   }
160: }
161: 
162: export const getAuthorizedWorkspaceBoardBySlug = cache(
163:   async (rawBoardSlug: string): Promise<AuthorizedWorkspaceBoard> => {
164:     const parsedSlug = BOARD_SLUG_SCHEMA.safeParse(rawBoardSlug)
165:     if (!parsedSlug.success) {
166:       notFound()
167:     }
168: 
169:     const session = await getServerSession()
170:     if (!session) {
171:       const returnPath = encodeURIComponent(
172:         buildWorkspaceBoardHref(parsedSlug.data)
173:       )
174:       redirect(`/auth?callbackURL=${returnPath}`)
175:     }
176: 
177:     const authorizedBoard = await prisma.workspace.findFirst({
178:       where: {
179:         slug: parsedSlug.data,
180:         organization: {
181:           members: {
182:             some: { userId: session.user.id },
183:           },
184:         },
185:       },
186:       select: {
187:         id: true,
188:         slug: true,
189:         name: true,
190:         organizationId: true,
191:         canvasTheme: true,
192:         sketchPreset: true,
193:         elementsCount: true,
194:         deletedAt: true,
195:         updatedAt: true,
196:         organization: {
197:           select: {
198:             name: true,
199:           },
200:         },
201:         workspaceFiles: {
202:           select: {
203:             fileId: true,
204:           },
205:         },
206:         scene: {
207:           select: {
208:             elements: true,
209:             settings: true,
210:             version: true,
211:             updatedAt: true,
212:           },
213:         },
214:       },
215:     })
216: 
217:     if (!authorizedBoard) {
218:       notFound()
219:     }
220: 
221:     const boardUpdatedAtIso = authorizedBoard.updatedAt.toISOString()
222: 
223:     return {
224:       id: authorizedBoard.id,
225:       slug: authorizedBoard.slug,
226:       name: authorizedBoard.name,
227:       organizationId: authorizedBoard.organizationId,
228:       organizationName: authorizedBoard.organization.name,
229:       canvasTheme: authorizedBoard.canvasTheme,
230:       sketchPreset: authorizedBoard.sketchPreset,
231:       elementsCount: authorizedBoard.elementsCount,
232:       deletedAt: authorizedBoard.deletedAt?.toISOString() ?? null,
233:       updatedAt: boardUpdatedAtIso,
234:       cloudFileIds: authorizedBoard.workspaceFiles.map((file) => file.fileId),
235:       scene: authorizedBoard.scene
236:         ? {
237:             elements: authorizedBoard.scene.elements,
238:             settings: authorizedBoard.scene.settings,
239:             version: authorizedBoard.scene.version,
240:             updatedAt: authorizedBoard.scene.updatedAt.toISOString(),
241:           }
242:         : {
243:             elements: [],
244:             settings: { theme: authorizedBoard.canvasTheme },
245:             version: 1,
246:             updatedAt: boardUpdatedAtIso,
247:           },
248:     }
249:   }
250: )
```

## File: src/features/workspace/lib/types.ts
```typescript
 1: import type { CanvasTheme, Prisma, SketchPreset } from "@/generated/client"
 2: 
 3: export type NavSection = "all" | "recent" | "trash" | "shared" | "starred"
 4: export type ViewMode = "list" | "grid"
 5: export type SortOption = "updated" | "name"
 6: export type CanvasSurface = "DOT" | "GRID" | "PLAIN"
 7: export type BoardMode = "LIGHT" | "DARK" | "GREEN"
 8: 
 9: export interface WorkspaceBoardSummary {
10:   id: string
11:   slug: string
12:   name: string
13:   canvasTheme: CanvasTheme
14:   sketchPreset: SketchPreset
15:   elementsCount: number
16:   deletedAt: string | null
17:   updatedAt: string
18: }
19: 
20: export interface WorkspaceOrganizationSummary {
21:   id: string
22:   name: string
23:   initials: string
24:   memberCount: number
25: }
26: 
27: export interface WorkspaceUserSummary {
28:   name: string
29:   initials: string
30:   roleLabel: string
31: }
32: 
33: export interface WorkspaceDashboardData {
34:   user: WorkspaceUserSummary
35:   activeOrganizationId: string
36:   organizations: WorkspaceOrganizationSummary[]
37:   boards: WorkspaceBoardSummary[]
38: }
39: 
40: export interface AuthorizedWorkspaceBoard {
41:   id: string
42:   slug: string
43:   name: string
44:   organizationId: string
45:   organizationName: string
46:   canvasTheme: CanvasTheme
47:   sketchPreset: SketchPreset
48:   elementsCount: number
49:   deletedAt: string | null
50:   updatedAt: string
51:   cloudFileIds: string[]
52:   scene: {
53:     elements: Prisma.JsonValue
54:     settings: Prisma.JsonValue
55:     version: number
56:     updatedAt: string
57:   }
58: }
59: 
60: export interface CreateBoardInput {
61:   name?: string
62:   canvasTheme?: CanvasSurface
63:   sketchPreset?: SketchPreset
64: }
65: 
66: export interface BoardReference {
67:   id: string
68:   slug: string
69:   name: string
70: }
71: 
72: export type ServerActionResult<T = undefined> =
73:   | { ok: true; data: T }
74:   | { ok: false; error: string }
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

## File: src/features/canvas/hooks/use-board-sync-engine.ts
```typescript
   1: "use client"
   2: 
   3: import {
   4:   CaptureUpdateAction,
   5:   convertToExcalidrawElements,
   6:   getSceneVersion,
   7: } from "@excalidraw/excalidraw"
   8: import type {
   9:   AppState,
  10:   BinaryFileData,
  11:   BinaryFiles,
  12:   ExcalidrawImperativeAPI,
  13:   ExcalidrawInitialDataState,
  14: } from "@excalidraw/excalidraw/types"
  15: import { useRouter } from "next/navigation"
  16: import { useCallback, useEffect, useRef, useState } from "react"
  17: 
  18: import { buildStarterPresetSkeletons } from "@/features/canvas/lib/canvas-presets"
  19: import {
  20:   buildBoardSceneFingerprint,
  21:   type CanvasSceneSettings,
  22:   CLOUD_IDLE_SYNC_DEBOUNCE_MS,
  23:   type CloudConflictSnapshot,
  24:   extractReferencedImageFileIds,
  25:   KEEPALIVE_SAFE_PAYLOAD_BYTES,
  26:   LOCAL_SAVE_DEBOUNCE_MS,
  27:   type LocalBoardDraftRecord,
  28:   type PersistBoardSceneRequest,
  29:   type PersistBoardSceneResponse,
  30:   type PersistedCanvasElement,
  31:   parseCanvasSceneSettings,
  32:   parsePersistedCanvasElements,
  33: } from "@/features/canvas/lib/canvas-scene-types"
  34: import {
  35:   readLocalBoardDraft,
  36:   writeLocalBoardDraft,
  37: } from "@/features/canvas/lib/local-board-storage"
  38: import type { BoardEditorStore } from "@/features/canvas/store/board-editor-store"
  39: import {
  40:   downloadWorkspaceBoardFile,
  41:   uploadWorkspaceBoardFile,
  42: } from "@/features/cloudinary/client/workspace-file-api"
  43: import {
  44:   type CachedWorkspaceFile,
  45:   MAX_CONCURRENT_FILE_UPLOADS,
  46: } from "@/features/cloudinary/lib/constants"
  47: import {
  48:   pruneStaleLocalBoardFiles,
  49:   readLocalBoardFile,
  50:   readMultipleLocalBoardFiles,
  51:   writeLocalBoardFile,
  52: } from "@/features/cloudinary/lib/local-file-cache"
  53: import {
  54:   BOARD_NAME_MAX_LENGTH,
  55:   buildWorkspaceBoardHref,
  56:   DEFAULT_BOARD_NAME,
  57: } from "@/features/workspace/lib/constants"
  58: import type {
  59:   AuthorizedWorkspaceBoard,
  60:   BoardMode,
  61:   CanvasSurface,
  62: } from "@/features/workspace/lib/types"
  63: 
  64: interface MutableSceneSnapshot {
  65:   elements: PersistedCanvasElement[]
  66:   settings: CanvasSceneSettings
  67:   boardName: string
  68:   canvasTheme: CanvasSurface
  69:   boardMode: BoardMode
  70:   sceneVersion: number
  71:   fingerprint: string
  72: }
  73: 
  74: import {
  75:   collectActiveExcalidrawImageFileIds,
  76:   type ExcalidrawSceneElements,
  77:   type ExcalidrawSceneFiles,
  78:   extractPersistableSceneSettings,
  79:   restorePersistedElementsForExcalidraw,
  80:   serializeActiveElementsForStorage,
  81:   toCachedWorkspaceFile,
  82:   toExcalidrawBinaryFileData,
  83: } from "@/features/canvas/lib/excalidraw-serialization"
  84: 
  85: export function useBoardSyncEngine(
  86:   board: AuthorizedWorkspaceBoard,
  87:   editorStore: BoardEditorStore
  88: ) {
  89:   const router = useRouter()
  90:   const [hydratedInitialData, setHydratedInitialData] =
  91:     useState<ExcalidrawInitialDataState | null>(null)
  92: 
  93:   const excalidrawApiRef = useRef<ExcalidrawImperativeAPI | null>(null)
  94:   const latestSnapshotRef = useRef<MutableSceneSnapshot | null>(null)
  95:   const lastCloudSyncedFingerprintRef = useRef<string>("")
  96:   const serverVersionRef = useRef<number>(board.scene.version)
  97:   const isDirtyRef = useRef<boolean>(false)
  98:   const isCloudSyncInFlightRef = useRef<boolean>(false)
  99:   const resyncQueuedAfterInFlightRef = useRef<boolean>(false)
 100:   const localSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
 101:   const cloudIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
 102:   const isApplyingExternalSceneRef = useRef<boolean>(false)
 103: 
 104:   const cloudFileIdsRef = useRef<Set<string>>(new Set(board.cloudFileIds))
 105:   const cachedLocalFileIdsRef = useRef<Set<string>>(new Set())
 106:   const pendingUploadFileIdsRef = useRef<Set<string>>(new Set())
 107:   const inMemoryFilesRef = useRef(new Map<string, CachedWorkspaceFile>())
 108:   const pendingApiFilesRef = useRef<BinaryFileData[]>([])
 109: 
 110:   const clearScheduledTimers = useCallback(() => {
 111:     if (localSaveTimerRef.current !== null) {
 112:       clearTimeout(localSaveTimerRef.current)
 113:       localSaveTimerRef.current = null
 114:     }
 115:     if (cloudIdleTimerRef.current !== null) {
 116:       clearTimeout(cloudIdleTimerRef.current)
 117:       cloudIdleTimerRef.current = null
 118:     }
 119:   }, [])
 120: 
 121:   const persistSnapshotToIndexedDB = useCallback(
 122:     async (
 123:       snapshot: MutableSceneSnapshot,
 124:       isDirty: boolean,
 125:       baseVersion: number
 126:     ) => {
 127:       const record: LocalBoardDraftRecord = {
 128:         boardId: board.id,
 129:         boardName: snapshot.boardName,
 130:         canvasTheme: snapshot.canvasTheme,
 131:         boardMode: snapshot.boardMode,
 132:         elements: snapshot.elements,
 133:         settings: snapshot.settings,
 134:         baseVersion,
 135:         isDirty,
 136:         localUpdatedAt: new Date().toISOString(),
 137:       }
 138:       await writeLocalBoardDraft(record)
 139:     },
 140:     [board.id]
 141:   )
 142: 
 143:   const flushFilesToExcalidrawApi = useCallback(
 144:     (files: readonly BinaryFileData[]) => {
 145:       if (files.length === 0) {
 146:         return
 147:       }
 148: 
 149:       if (excalidrawApiRef.current) {
 150:         excalidrawApiRef.current.addFiles([...files])
 151:       } else {
 152:         pendingApiFilesRef.current.push(...files)
 153:       }
 154:     },
 155:     []
 156:   )
 157: 
 158:   const hydrateMissingCloudFiles = useCallback(
 159:     async (fileIds: readonly string[], isCancelledCheck: () => boolean) => {
 160:       const missingCloudIds = fileIds.filter(
 161:         (fileId) =>
 162:           !cachedLocalFileIdsRef.current.has(fileId) &&
 163:           cloudFileIdsRef.current.has(fileId)
 164:       )
 165: 
 166:       if (missingCloudIds.length === 0) {
 167:         return
 168:       }
 169: 
 170:       for (
 171:         let offset = 0;
 172:         offset < missingCloudIds.length;
 173:         offset += MAX_CONCURRENT_FILE_UPLOADS
 174:       ) {
 175:         if (isCancelledCheck()) {
 176:           return
 177:         }
 178: 
 179:         const batch = missingCloudIds.slice(
 180:           offset,
 181:           offset + MAX_CONCURRENT_FILE_UPLOADS
 182:         )
 183: 
 184:         const downloadedFiles = await Promise.all(
 185:           batch.map((fileId) =>
 186:             downloadWorkspaceBoardFile({ boardSlug: board.slug, fileId })
 187:           )
 188:         )
 189: 
 190:         if (isCancelledCheck()) {
 191:           return
 192:         }
 193: 
 194:         const readyForCanvas: BinaryFileData[] = []
 195: 
 196:         for (const file of downloadedFiles) {
 197:           if (!file) {
 198:             continue
 199:           }
 200:           cachedLocalFileIdsRef.current.add(file.id)
 201:           inMemoryFilesRef.current.set(file.id, file)
 202:           readyForCanvas.push(toExcalidrawBinaryFileData(file))
 203:           void writeLocalBoardFile(board.id, file)
 204:         }
 205: 
 206:         flushFilesToExcalidrawApi(readyForCanvas)
 207:       }
 208:     },
 209:     [board.id, board.slug, flushFilesToExcalidrawApi]
 210:   )
 211: 
 212:   const uploadPendingBoardFilesToCloud = useCallback(
 213:     async (
 214:       activeElements: readonly PersistedCanvasElement[]
 215:     ): Promise<string | null> => {
 216:       const activeFileIds = new Set(
 217:         extractReferencedImageFileIds(activeElements)
 218:       )
 219: 
 220:       for (const pendingId of Array.from(pendingUploadFileIdsRef.current)) {
 221:         if (
 222:           !activeFileIds.has(pendingId) ||
 223:           cloudFileIdsRef.current.has(pendingId)
 224:         ) {
 225:           pendingUploadFileIdsRef.current.delete(pendingId)
 226:         }
 227:       }
 228: 
 229:       const fileIdsToUpload = Array.from(pendingUploadFileIdsRef.current)
 230:       if (fileIdsToUpload.length === 0) {
 231:         return null
 232:       }
 233: 
 234:       let firstUploadError: string | null = null
 235: 
 236:       for (
 237:         let offset = 0;
 238:         offset < fileIdsToUpload.length;
 239:         offset += MAX_CONCURRENT_FILE_UPLOADS
 240:       ) {
 241:         const batch = fileIdsToUpload.slice(
 242:           offset,
 243:           offset + MAX_CONCURRENT_FILE_UPLOADS
 244:         )
 245: 
 246:         const outcomes = await Promise.all(
 247:           batch.map(async (fileId) => {
 248:             const cachedFile =
 249:               inMemoryFilesRef.current.get(fileId) ??
 250:               (await readLocalBoardFile(board.id, fileId))
 251: 
 252:             if (!cachedFile) {
 253:               pendingUploadFileIdsRef.current.delete(fileId)
 254:               return null
 255:             }
 256: 
 257:             inMemoryFilesRef.current.set(fileId, cachedFile)
 258:             const result = await uploadWorkspaceBoardFile({
 259:               boardSlug: board.slug,
 260:               file: cachedFile,
 261:             })
 262: 
 263:             if (result.ok) {
 264:               cloudFileIdsRef.current.add(fileId)
 265:               pendingUploadFileIdsRef.current.delete(fileId)
 266:               return null
 267:             }
 268: 
 269:             if (
 270:               result.code === "INVALID_FILE" ||
 271:               result.code === "QUOTA_EXCEEDED"
 272:             ) {
 273:               pendingUploadFileIdsRef.current.delete(fileId)
 274:             }
 275: 
 276:             return result.error
 277:           })
 278:         )
 279: 
 280:         for (const errorMessage of outcomes) {
 281:           if (errorMessage && !firstUploadError) {
 282:             firstUploadError = errorMessage
 283:           }
 284:         }
 285:       }
 286: 
 287:       return firstUploadError
 288:     },
 289:     [board.id, board.slug]
 290:   )
 291: 
 292:   const pushDirtySceneToCloud = useCallback(
 293:     async (options?: { forceOverwrite?: boolean; keepalive?: boolean }) => {
 294:       const snapshot = latestSnapshotRef.current
 295:       if (!snapshot) {
 296:         return
 297:       }
 298: 
 299:       const forceOverwrite = options?.forceOverwrite ?? false
 300:       const keepalive = options?.keepalive ?? false
 301:       const hasPendingFileUploads = pendingUploadFileIdsRef.current.size > 0
 302: 
 303:       if (!forceOverwrite && !isDirtyRef.current && !hasPendingFileUploads) {
 304:         return
 305:       }
 306: 
 307:       if (typeof navigator !== "undefined" && !navigator.onLine) {
 308:         editorStore.getState().setOnlineStatus(false)
 309:         return
 310:       }
 311: 
 312:       if (!forceOverwrite && editorStore.getState().conflictSnapshot !== null) {
 313:         return
 314:       }
 315: 
 316:       if (isCloudSyncInFlightRef.current) {
 317:         resyncQueuedAfterInFlightRef.current = true
 318:         return
 319:       }
 320: 
 321:       if (cloudIdleTimerRef.current !== null) {
 322:         clearTimeout(cloudIdleTimerRef.current)
 323:         cloudIdleTimerRef.current = null
 324:       }
 325: 
 326:       isCloudSyncInFlightRef.current = true
 327:       const fingerprintAtRequestStart = snapshot.fingerprint
 328: 
 329:       if (!keepalive) {
 330:         editorStore.getState().markCloudSyncStarted()
 331:       }
 332: 
 333:       try {
 334:         let fileUploadError: string | null = null
 335:         if (!keepalive && pendingUploadFileIdsRef.current.size > 0) {
 336:           fileUploadError = await uploadPendingBoardFilesToCloud(
 337:             snapshot.elements
 338:           )
 339:         }
 340: 
 341:         const requestPayload: PersistBoardSceneRequest = {
 342:           elements: snapshot.elements,
 343:           settings: snapshot.settings,
 344:           canvasTheme: snapshot.canvasTheme,
 345:           boardMode: snapshot.boardMode,
 346:           boardName: snapshot.boardName,
 347:           baseVersion: serverVersionRef.current,
 348:           forceOverwrite,
 349:         }
 350: 
 351:         const serializedBody = JSON.stringify(requestPayload)
 352:         const canUseKeepalive =
 353:           keepalive &&
 354:           new TextEncoder().encode(serializedBody).byteLength <=
 355:             KEEPALIVE_SAFE_PAYLOAD_BYTES
 356: 
 357:         const response = await fetch(
 358:           `/api/workspace/${encodeURIComponent(board.slug)}/scene`,
 359:           {
 360:             method: "POST",
 361:             headers: { "Content-Type": "application/json" },
 362:             body: serializedBody,
 363:             keepalive: canUseKeepalive,
 364:           }
 365:         )
 366: 
 367:         if (response.status === 401) {
 368:           const returnUrl = encodeURIComponent(
 369:             buildWorkspaceBoardHref(board.slug)
 370:           )
 371:           router.push(`/auth?callbackURL=${returnUrl}`)
 372:           return
 373:         }
 374: 
 375:         const result = (await response.json()) as PersistBoardSceneResponse
 376: 
 377:         if (result.ok) {
 378:           serverVersionRef.current = result.version
 379:           const latestNow = latestSnapshotRef.current
 380:           const latestActiveFileIds = latestNow
 381:             ? new Set(extractReferencedImageFileIds(latestNow.elements))
 382:             : new Set<string>()
 383: 
 384:           for (const prunedFileId of result.prunedFileIds) {
 385:             cloudFileIdsRef.current.delete(prunedFileId)
 386:             if (latestActiveFileIds.has(prunedFileId)) {
 387:               pendingUploadFileIdsRef.current.add(prunedFileId)
 388:             }
 389:           }
 390: 
 391:           const hasNewerLocalEdits =
 392:             (latestNow !== null &&
 393:               latestNow.fingerprint !== fingerprintAtRequestStart) ||
 394:             pendingUploadFileIdsRef.current.size > 0
 395: 
 396:           if (!hasNewerLocalEdits) {
 397:             isDirtyRef.current = false
 398:             lastCloudSyncedFingerprintRef.current = fingerprintAtRequestStart
 399:           }
 400: 
 401:           if (fileUploadError) {
 402:             editorStore.getState().markCloudSyncFailed(fileUploadError)
 403:           } else {
 404:             editorStore.getState().markCloudSyncSucceeded({
 405:               version: result.version,
 406:               updatedAt: result.updatedAt,
 407:               stillDirty: hasNewerLocalEdits,
 408:             })
 409:           }
 410: 
 411:           if (latestNow) {
 412:             await persistSnapshotToIndexedDB(
 413:               latestNow,
 414:               hasNewerLocalEdits,
 415:               result.version
 416:             )
 417:           }
 418:           return
 419:         }
 420: 
 421:         if (result.code === "VERSION_CONFLICT") {
 422:           editorStore.getState().markVersionConflict(result.serverScene)
 423:           return
 424:         }
 425: 
 426:         editorStore.getState().markCloudSyncFailed(result.error)
 427:       } catch {
 428:         editorStore
 429:           .getState()
 430:           .markCloudSyncFailed(
 431:             "Could not reach server. Changes are safe locally."
 432:           )
 433:       } finally {
 434:         isCloudSyncInFlightRef.current = false
 435:         if (resyncQueuedAfterInFlightRef.current) {
 436:           resyncQueuedAfterInFlightRef.current = false
 437:           if (
 438:             (isDirtyRef.current || pendingUploadFileIdsRef.current.size > 0) &&
 439:             editorStore.getState().conflictSnapshot === null
 440:           ) {
 441:             void pushDirtySceneToCloud()
 442:           }
 443:         }
 444:       }
 445:     },
 446:     [
 447:       board.slug,
 448:       editorStore,
 449:       persistSnapshotToIndexedDB,
 450:       router,
 451:       uploadPendingBoardFilesToCloud,
 452:     ]
 453:   )
 454: 
 455:   const scheduleLocalAndIdleCloudPersistence = useCallback(
 456:     (nextSnapshot: MutableSceneSnapshot) => {
 457:       latestSnapshotRef.current = nextSnapshot
 458:       isDirtyRef.current = true
 459:       editorStore.getState().markDirtyLocalDraft()
 460: 
 461:       if (localSaveTimerRef.current !== null) {
 462:         clearTimeout(localSaveTimerRef.current)
 463:       }
 464:       localSaveTimerRef.current = setTimeout(() => {
 465:         localSaveTimerRef.current = null
 466:         const current = latestSnapshotRef.current
 467:         if (current) {
 468:           void persistSnapshotToIndexedDB(
 469:             current,
 470:             true,
 471:             serverVersionRef.current
 472:           )
 473:         }
 474:       }, LOCAL_SAVE_DEBOUNCE_MS)
 475: 
 476:       if (cloudIdleTimerRef.current !== null) {
 477:         clearTimeout(cloudIdleTimerRef.current)
 478:       }
 479:       cloudIdleTimerRef.current = setTimeout(() => {
 480:         cloudIdleTimerRef.current = null
 481:         void pushDirtySceneToCloud()
 482:       }, CLOUD_IDLE_SYNC_DEBOUNCE_MS)
 483:     },
 484:     [editorStore, persistSnapshotToIndexedDB, pushDirtySceneToCloud]
 485:   )
 486: 
 487:   useEffect(() => {
 488:     let isCancelled = false
 489: 
 490:     async function hydrateInitialBoardScene() {
 491:       const onlineNow =
 492:         typeof navigator === "undefined" ? true : navigator.onLine
 493:       editorStore.getState().setOnlineStatus(onlineNow)
 494: 
 495:       const serverElements = parsePersistedCanvasElements(board.scene.elements)
 496:       const serverSettings = parseCanvasSceneSettings(
 497:         board.scene.settings,
 498:         board.canvasTheme
 499:       )
 500:       const localDraft = await readLocalBoardDraft(board.id)
 501: 
 502:       if (isCancelled) {
 503:         return
 504:       }
 505: 
 506:       const dirtyLocalDraft = localDraft?.isDirty ? localDraft : null
 507:       const hasCloudConflict =
 508:         dirtyLocalDraft !== null &&
 509:         board.scene.version > dirtyLocalDraft.baseVersion
 510: 
 511:       let chosenElements: ExcalidrawSceneElements
 512:       let chosenPersistedElements: PersistedCanvasElement[]
 513:       let chosenSettings: CanvasSceneSettings
 514:       let chosenBoardName: string
 515:       let chosenCanvasTheme: CanvasSurface
 516:       let chosenBoardMode: BoardMode
 517:       let shouldSyncCatchUpImmediately = false
 518:       let conflictSnapshot: CloudConflictSnapshot | null = null
 519: 
 520:       if (dirtyLocalDraft !== null) {
 521:         chosenPersistedElements = dirtyLocalDraft.elements
 522:         chosenElements = restorePersistedElementsForExcalidraw(
 523:           dirtyLocalDraft.elements
 524:         )
 525:         chosenSettings = dirtyLocalDraft.settings
 526:         chosenBoardName = dirtyLocalDraft.boardName
 527:         chosenCanvasTheme = dirtyLocalDraft.canvasTheme
 528:         chosenBoardMode = dirtyLocalDraft.boardMode
 529:         serverVersionRef.current = dirtyLocalDraft.baseVersion
 530:         isDirtyRef.current = true
 531: 
 532:         if (hasCloudConflict) {
 533:           conflictSnapshot = {
 534:             boardName: board.name,
 535:             canvasTheme: serverSettings.theme,
 536:             boardMode: serverSettings.boardMode,
 537:             elements: serverElements,
 538:             settings: serverSettings,
 539:             version: board.scene.version,
 540:             updatedAt: board.scene.updatedAt,
 541:           }
 542:         } else {
 543:           shouldSyncCatchUpImmediately = onlineNow
 544:         }
 545:       } else {
 546:         const shouldSeedStarterPreset =
 547:           serverElements.length === 0 &&
 548:           board.scene.version === 1 &&
 549:           board.sketchPreset !== "BLANK"
 550: 
 551:         if (shouldSeedStarterPreset) {
 552:           const starterSkeletons = buildStarterPresetSkeletons(
 553:             board.sketchPreset
 554:           )
 555:           chosenElements = convertToExcalidrawElements(starterSkeletons)
 556:           chosenPersistedElements =
 557:             serializeActiveElementsForStorage(chosenElements)
 558:         } else {
 559:           chosenPersistedElements = serverElements
 560:           chosenElements = restorePersistedElementsForExcalidraw(serverElements)
 561:         }
 562: 
 563:         chosenSettings = serverSettings
 564:         chosenBoardName = board.name
 565:         chosenCanvasTheme = serverSettings.theme
 566:         chosenBoardMode = serverSettings.boardMode
 567:         serverVersionRef.current = board.scene.version
 568:         isDirtyRef.current = shouldSeedStarterPreset
 569:       }
 570: 
 571:       const referencedFileIds = extractReferencedImageFileIds(
 572:         chosenPersistedElements
 573:       )
 574:       const localCachedFiles = await readMultipleLocalBoardFiles(
 575:         board.id,
 576:         referencedFileIds
 577:       )
 578: 
 579:       if (isCancelled) {
 580:         return
 581:       }
 582: 
 583:       const initialFiles: BinaryFiles = {}
 584:       for (const [fileId, cachedFile] of localCachedFiles) {
 585:         cachedLocalFileIdsRef.current.add(fileId)
 586:         inMemoryFilesRef.current.set(fileId, cachedFile)
 587:         initialFiles[fileId] = toExcalidrawBinaryFileData(cachedFile)
 588: 
 589:         if (!cloudFileIdsRef.current.has(fileId)) {
 590:           pendingUploadFileIdsRef.current.add(fileId)
 591:           if (!hasCloudConflict && onlineNow) {
 592:             shouldSyncCatchUpImmediately = true
 593:           }
 594:         }
 595:       }
 596: 
 597:       const initialSceneVersion = getSceneVersion(chosenElements)
 598:       const initialFingerprint = buildBoardSceneFingerprint({
 599:         sceneVersion: initialSceneVersion,
 600:         boardName: chosenBoardName,
 601:         canvasTheme: chosenCanvasTheme,
 602:         boardMode: chosenBoardMode,
 603:         settings: chosenSettings,
 604:       })
 605: 
 606:       latestSnapshotRef.current = {
 607:         elements: chosenPersistedElements,
 608:         settings: chosenSettings,
 609:         boardName: chosenBoardName,
 610:         canvasTheme: chosenCanvasTheme,
 611:         boardMode: chosenBoardMode,
 612:         sceneVersion: initialSceneVersion,
 613:         fingerprint: initialFingerprint,
 614:       }
 615: 
 616:       if (!isDirtyRef.current && pendingUploadFileIdsRef.current.size === 0) {
 617:         lastCloudSyncedFingerprintRef.current = initialFingerprint
 618:       }
 619: 
 620:       const hasPendingLocalWork =
 621:         isDirtyRef.current || pendingUploadFileIdsRef.current.size > 0
 622: 
 623:       editorStore.getState().hydrateFromSyncCheck({
 624:         boardName: chosenBoardName,
 625:         canvasTheme: chosenCanvasTheme,
 626:         boardMode: chosenBoardMode,
 627:         serverVersion: board.scene.version,
 628:         lastSyncedAt: board.scene.updatedAt,
 629:         isDirty: hasPendingLocalWork,
 630:         syncStatus: conflictSnapshot
 631:           ? "conflict"
 632:           : hasPendingLocalWork
 633:             ? onlineNow
 634:               ? "saved-local"
 635:               : "offline"
 636:             : onlineNow
 637:               ? "synced"
 638:               : "offline",
 639:         conflictSnapshot,
 640:       })
 641: 
 642:       await persistSnapshotToIndexedDB(
 643:         latestSnapshotRef.current,
 644:         isDirtyRef.current,
 645:         serverVersionRef.current
 646:       )
 647: 
 648:       if (!hasPendingLocalWork && !hasCloudConflict) {
 649:         void pruneStaleLocalBoardFiles(board.id, new Set(referencedFileIds))
 650:       }
 651: 
 652:       setHydratedInitialData({
 653:         elements: chosenElements,
 654:         files: initialFiles,
 655:         appState: {
 656:           viewBackgroundColor: chosenSettings.viewBackgroundColor,
 657:           gridModeEnabled: chosenSettings.gridModeEnabled,
 658:           zenModeEnabled: chosenSettings.zenModeEnabled,
 659:           scrollX: chosenSettings.scrollX,
 660:           scrollY: chosenSettings.scrollY,
 661:         },
 662:         scrollToContent:
 663:           chosenElements.length > 0 &&
 664:           chosenSettings.scrollX === 0 &&
 665:           chosenSettings.scrollY === 0,
 666:       })
 667: 
 668:       if (onlineNow) {
 669:         void hydrateMissingCloudFiles(referencedFileIds, () => isCancelled)
 670:       }
 671: 
 672:       if (shouldSyncCatchUpImmediately) {
 673:         void pushDirtySceneToCloud()
 674:       }
 675:     }
 676: 
 677:     void hydrateInitialBoardScene()
 678: 
 679:     return () => {
 680:       isCancelled = true
 681:     }
 682:   }, [
 683:     board.canvasTheme,
 684:     board.id,
 685:     board.name,
 686:     board.scene.elements,
 687:     board.scene.settings,
 688:     board.scene.updatedAt,
 689:     board.scene.version,
 690:     board.sketchPreset,
 691:     editorStore,
 692:     hydrateMissingCloudFiles,
 693:     persistSnapshotToIndexedDB,
 694:     pushDirtySceneToCloud,
 695:   ])
 696: 
 697:   useEffect(() => {
 698:     function handleOnline() {
 699:       editorStore.getState().setOnlineStatus(true)
 700:       if (
 701:         (isDirtyRef.current || pendingUploadFileIdsRef.current.size > 0) &&
 702:         editorStore.getState().conflictSnapshot === null
 703:       ) {
 704:         void pushDirtySceneToCloud()
 705:       }
 706:     }
 707: 
 708:     function handleOffline() {
 709:       editorStore.getState().setOnlineStatus(false)
 710:     }
 711: 
 712:     function flushDirtyStateBeforeLeave() {
 713:       const currentSnapshot = latestSnapshotRef.current
 714:       if (!currentSnapshot || !isDirtyRef.current) {
 715:         return
 716:       }
 717: 
 718:       void persistSnapshotToIndexedDB(
 719:         currentSnapshot,
 720:         true,
 721:         serverVersionRef.current
 722:       )
 723:       void pushDirtySceneToCloud({ keepalive: true })
 724:     }
 725: 
 726:     function handleVisibilityChange() {
 727:       if (document.visibilityState === "hidden") {
 728:         flushDirtyStateBeforeLeave()
 729:       }
 730:     }
 731: 
 732:     function handleSaveShortcut(event: KeyboardEvent) {
 733:       if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
 734:         event.preventDefault()
 735:         const currentSnapshot = latestSnapshotRef.current
 736:         if (currentSnapshot && isDirtyRef.current) {
 737:           void persistSnapshotToIndexedDB(
 738:             currentSnapshot,
 739:             true,
 740:             serverVersionRef.current
 741:           )
 742:         }
 743:         void pushDirtySceneToCloud()
 744:       }
 745:     }
 746: 
 747:     window.addEventListener("online", handleOnline)
 748:     window.addEventListener("offline", handleOffline)
 749:     window.addEventListener("pagehide", flushDirtyStateBeforeLeave)
 750:     document.addEventListener("visibilitychange", handleVisibilityChange)
 751:     window.addEventListener("keydown", handleSaveShortcut)
 752: 
 753:     return () => {
 754:       clearScheduledTimers()
 755:       window.removeEventListener("online", handleOnline)
 756:       window.removeEventListener("offline", handleOffline)
 757:       window.removeEventListener("pagehide", flushDirtyStateBeforeLeave)
 758:       document.removeEventListener("visibilitychange", handleVisibilityChange)
 759:       window.removeEventListener("keydown", handleSaveShortcut)
 760:     }
 761:   }, [
 762:     clearScheduledTimers,
 763:     editorStore,
 764:     persistSnapshotToIndexedDB,
 765:     pushDirtySceneToCloud,
 766:   ])
 767: 
 768:   const getExcalidrawApi = useCallback(() => excalidrawApiRef.current, [])
 769:   const registerExcalidrawApi = useCallback((api: ExcalidrawImperativeAPI) => {
 770:     excalidrawApiRef.current = api
 771:     if (pendingApiFilesRef.current.length > 0) {
 772:       api.addFiles(pendingApiFilesRef.current)
 773:       pendingApiFilesRef.current = []
 774:     }
 775:   }, [])
 776: 
 777:   const handleExcalidrawSceneChange = useCallback(
 778:     (
 779:       elements: ExcalidrawSceneElements,
 780:       appState: AppState,
 781:       files: ExcalidrawSceneFiles
 782:     ) => {
 783:       if (isApplyingExternalSceneRef.current) {
 784:         return
 785:       }
 786: 
 787:       const activeFileIds = collectActiveExcalidrawImageFileIds(elements)
 788:       let hasFileUploadQueueChange = false
 789: 
 790:       for (const fileEntry of Object.values(files)) {
 791:         const cachedFile = toCachedWorkspaceFile(fileEntry)
 792:         if (!cachedFile) {
 793:           continue
 794:         }
 795: 
 796:         if (!cachedLocalFileIdsRef.current.has(cachedFile.id)) {
 797:           cachedLocalFileIdsRef.current.add(cachedFile.id)
 798:           inMemoryFilesRef.current.set(cachedFile.id, cachedFile)
 799:           void writeLocalBoardFile(board.id, cachedFile)
 800:         }
 801:       }
 802: 
 803:       for (const activeFileId of activeFileIds) {
 804:         if (
 805:           !cloudFileIdsRef.current.has(activeFileId) &&
 806:           !pendingUploadFileIdsRef.current.has(activeFileId)
 807:         ) {
 808:           pendingUploadFileIdsRef.current.add(activeFileId)
 809:           hasFileUploadQueueChange = true
 810:         }
 811:       }
 812: 
 813:       for (const pendingId of Array.from(pendingUploadFileIdsRef.current)) {
 814:         if (!activeFileIds.has(pendingId)) {
 815:           pendingUploadFileIdsRef.current.delete(pendingId)
 816:         }
 817:       }
 818: 
 819:       const previousSnapshot = latestSnapshotRef.current
 820:       const { boardName, canvasTheme, boardMode } = editorStore.getState()
 821:       const nextSettings = extractPersistableSceneSettings(
 822:         appState,
 823:         canvasTheme,
 824:         boardMode
 825:       )
 826:       const nextSceneVersion = getSceneVersion(elements)
 827:       const nextFingerprint = buildBoardSceneFingerprint({
 828:         sceneVersion: nextSceneVersion,
 829:         boardName,
 830:         canvasTheme,
 831:         boardMode,
 832:         settings: nextSettings,
 833:       })
 834: 
 835:       if (
 836:         !hasFileUploadQueueChange &&
 837:         previousSnapshot &&
 838:         nextFingerprint === previousSnapshot.fingerprint
 839:       ) {
 840:         previousSnapshot.settings = nextSettings
 841:         return
 842:       }
 843: 
 844:       if (
 845:         !hasFileUploadQueueChange &&
 846:         !isDirtyRef.current &&
 847:         nextFingerprint === lastCloudSyncedFingerprintRef.current
 848:       ) {
 849:         return
 850:       }
 851: 
 852:       scheduleLocalAndIdleCloudPersistence({
 853:         elements: serializeActiveElementsForStorage(elements),
 854:         settings: nextSettings,
 855:         boardName,
 856:         canvasTheme,
 857:         boardMode,
 858:         sceneVersion: nextSceneVersion,
 859:         fingerprint: nextFingerprint,
 860:       })
 861:     },
 862:     [board.id, editorStore, scheduleLocalAndIdleCloudPersistence]
 863:   )
 864: 
 865:   const changeBoardCanvasTheme = useCallback(
 866:     (nextSurface: CanvasSurface) => {
 867:       const currentSnapshot = latestSnapshotRef.current
 868:       if (!currentSnapshot || currentSnapshot.canvasTheme === nextSurface) {
 869:         return
 870:       }
 871: 
 872:       editorStore.getState().setCanvasTheme(nextSurface)
 873: 
 874:       const nextSettings: CanvasSceneSettings = {
 875:         ...currentSnapshot.settings,
 876:         theme: nextSurface,
 877:         viewBackgroundColor: "transparent",
 878:       }
 879: 
 880:       excalidrawApiRef.current?.updateScene({
 881:         appState: {
 882:           viewBackgroundColor: "transparent",
 883:         },
 884:         captureUpdate: CaptureUpdateAction.NEVER,
 885:       })
 886: 
 887:       scheduleLocalAndIdleCloudPersistence({
 888:         ...currentSnapshot,
 889:         canvasTheme: nextSurface,
 890:         settings: nextSettings,
 891:         fingerprint: buildBoardSceneFingerprint({
 892:           sceneVersion: currentSnapshot.sceneVersion,
 893:           boardName: currentSnapshot.boardName,
 894:           canvasTheme: nextSurface,
 895:           boardMode: currentSnapshot.boardMode,
 896:           settings: nextSettings,
 897:         }),
 898:       })
 899:     },
 900:     [editorStore, scheduleLocalAndIdleCloudPersistence]
 901:   )
 902: 
 903:   const changeBoardMode = useCallback(
 904:     (nextMode: BoardMode) => {
 905:       const currentSnapshot = latestSnapshotRef.current
 906:       if (!currentSnapshot || currentSnapshot.boardMode === nextMode) {
 907:         return
 908:       }
 909: 
 910:       editorStore.getState().setBoardMode(nextMode)
 911: 
 912:       const nextSettings: CanvasSceneSettings = {
 913:         ...currentSnapshot.settings,
 914:         boardMode: nextMode,
 915:         viewBackgroundColor: "transparent",
 916:       }
 917: 
 918:       excalidrawApiRef.current?.updateScene({
 919:         appState: {
 920:           viewBackgroundColor: "transparent",
 921:         },
 922:         captureUpdate: CaptureUpdateAction.NEVER,
 923:       })
 924: 
 925:       scheduleLocalAndIdleCloudPersistence({
 926:         ...currentSnapshot,
 927:         boardMode: nextMode,
 928:         settings: nextSettings,
 929:         fingerprint: buildBoardSceneFingerprint({
 930:           sceneVersion: currentSnapshot.sceneVersion,
 931:           boardName: currentSnapshot.boardName,
 932:           canvasTheme: currentSnapshot.canvasTheme,
 933:           boardMode: nextMode,
 934:           settings: nextSettings,
 935:         }),
 936:       })
 937:     },
 938:     [editorStore, scheduleLocalAndIdleCloudPersistence]
 939:   )
 940: 
 941:   const commitBoardRename = useCallback(
 942:     (rawTitle: string) => {
 943:       const normalizedTitle =
 944:         rawTitle.trim().slice(0, BOARD_NAME_MAX_LENGTH) || DEFAULT_BOARD_NAME
 945:       const currentSnapshot = latestSnapshotRef.current
 946: 
 947:       editorStore.getState().setBoardName(normalizedTitle)
 948: 
 949:       if (!currentSnapshot || currentSnapshot.boardName === normalizedTitle) {
 950:         return
 951:       }
 952: 
 953:       scheduleLocalAndIdleCloudPersistence({
 954:         ...currentSnapshot,
 955:         boardName: normalizedTitle,
 956:         fingerprint: buildBoardSceneFingerprint({
 957:           sceneVersion: currentSnapshot.sceneVersion,
 958:           boardName: normalizedTitle,
 959:           canvasTheme: currentSnapshot.canvasTheme,
 960:           boardMode: currentSnapshot.boardMode,
 961:           settings: currentSnapshot.settings,
 962:         }),
 963:       })
 964:     },
 965:     [editorStore, scheduleLocalAndIdleCloudPersistence]
 966:   )
 967: 
 968:   const triggerManualCloudSync = useCallback(() => {
 969:     const currentSnapshot = latestSnapshotRef.current
 970:     if (currentSnapshot && isDirtyRef.current) {
 971:       void persistSnapshotToIndexedDB(
 972:         currentSnapshot,
 973:         true,
 974:         serverVersionRef.current
 975:       )
 976:     }
 977:     void pushDirtySceneToCloud()
 978:   }, [persistSnapshotToIndexedDB, pushDirtySceneToCloud])
 979: 
 980:   const resolveConflictWithLocalDraft = useCallback(() => {
 981:     const conflict = editorStore.getState().conflictSnapshot
 982:     if (conflict) {
 983:       serverVersionRef.current = conflict.version
 984:     }
 985:     editorStore.getState().clearConflictSnapshot()
 986:     void pushDirtySceneToCloud({ forceOverwrite: true })
 987:   }, [editorStore, pushDirtySceneToCloud])
 988: 
 989:   const resolveConflictWithCloudScene = useCallback(async () => {
 990:     const conflict = editorStore.getState().conflictSnapshot
 991:     if (!conflict) {
 992:       return
 993:     }
 994: 
 995:     clearScheduledTimers()
 996:     isApplyingExternalSceneRef.current = true
 997: 
 998:     try {
 999:       const restoredElements = restorePersistedElementsForExcalidraw(
1000:         conflict.elements
1001:       )
1002: 
1003:       excalidrawApiRef.current?.updateScene({
1004:         elements: restoredElements,
1005:         appState: {
1006:           viewBackgroundColor: conflict.settings.viewBackgroundColor,
1007:           gridModeEnabled: conflict.settings.gridModeEnabled,
1008:           zenModeEnabled: conflict.settings.zenModeEnabled,
1009:         },
1010:         captureUpdate: CaptureUpdateAction.NEVER,
1011:       })
1012: 
1013:       const restoredSceneVersion = getSceneVersion(restoredElements)
1014:       const restoredFingerprint = buildBoardSceneFingerprint({
1015:         sceneVersion: restoredSceneVersion,
1016:         boardName: conflict.boardName,
1017:         canvasTheme: conflict.canvasTheme,
1018:         boardMode: conflict.boardMode,
1019:         settings: conflict.settings,
1020:       })
1021: 
1022:       serverVersionRef.current = conflict.version
1023:       isDirtyRef.current = false
1024:       lastCloudSyncedFingerprintRef.current = restoredFingerprint
1025: 
1026:       latestSnapshotRef.current = {
1027:         elements: conflict.elements,
1028:         settings: conflict.settings,
1029:         boardName: conflict.boardName,
1030:         canvasTheme: conflict.canvasTheme,
1031:         boardMode: conflict.boardMode,
1032:         sceneVersion: restoredSceneVersion,
1033:         fingerprint: restoredFingerprint,
1034:       }
1035: 
1036:       editorStore.getState().hydrateFromSyncCheck({
1037:         boardName: conflict.boardName,
1038:         canvasTheme: conflict.canvasTheme,
1039:         boardMode: conflict.boardMode,
1040:         serverVersion: conflict.version,
1041:         lastSyncedAt: conflict.updatedAt,
1042:         isDirty: false,
1043:         syncStatus: editorStore.getState().isOnline ? "synced" : "offline",
1044:         conflictSnapshot: null,
1045:       })
1046: 
1047:       await persistSnapshotToIndexedDB(
1048:         latestSnapshotRef.current,
1049:         false,
1050:         conflict.version
1051:       )
1052: 
1053:       const referencedIds = extractReferencedImageFileIds(conflict.elements)
1054:       void hydrateMissingCloudFiles(referencedIds, () => false)
1055:     } finally {
1056:       isApplyingExternalSceneRef.current = false
1057:     }
1058:   }, [
1059:     clearScheduledTimers,
1060:     editorStore,
1061:     hydrateMissingCloudFiles,
1062:     persistSnapshotToIndexedDB,
1063:   ])
1064: 
1065:   return {
1066:     hydratedInitialData,
1067:     registerExcalidrawApi,
1068:     getExcalidrawApi,
1069:     handleExcalidrawSceneChange,
1070:     changeBoardCanvasTheme,
1071:     changeBoardMode,
1072:     commitBoardRename,
1073:     triggerManualCloudSync,
1074:     resolveConflictWithLocalDraft,
1075:     resolveConflictWithCloudScene,
1076:   }
1077: }
```

## File: src/features/workspace/components/board-views.tsx
```typescript
  1: "use client"
  2: 
  3: import {
  4:   ArrowUpRight01Icon,
  5:   Delete02Icon,
  6:   Folder01Icon,
  7:   Menu01Icon,
  8:   RefreshIcon,
  9: } from "@hugeicons/core-free-icons"
 10: import Link from "next/link"
 11: import { memo } from "react"
 12: 
 13: import { RelativeTime } from "@/components/relative-time"
 14: import { Icon } from "@/components/ui/icons"
 15: import { BoardActionsMenu } from "@/features/workspace/components/board-actions-menu"
 16: import { BoardThumbnail } from "@/features/workspace/components/board-thumbnail"
 17: import {
 18:   useFilteredWorkspaceBoards,
 19:   useIsWorkspaceMutationPending,
 20:   useWorkspaceActions,
 21:   useWorkspaceData,
 22:   useWorkspaceUIStore,
 23: } from "@/features/workspace/context/workspace-provider"
 24: import {
 25:   buildWorkspaceBoardHref,
 26:   KEYBOARD_FOCUS_OUTLINE,
 27:   SECTION_LABELS,
 28: } from "@/features/workspace/lib/constants"
 29: import type {
 30:   NavSection,
 31:   WorkspaceBoardSummary,
 32: } from "@/features/workspace/lib/types"
 33: import { cn } from "@/lib/utils"
 34: 
 35: const BoardGridCard = memo(function BoardGridCard({
 36:   board,
 37: }: {
 38:   board: WorkspaceBoardSummary
 39: }) {
 40:   const isTrashed = board.deletedAt !== null
 41: 
 42:   return (
 43:     <article className="group relative flex flex-col border border-border bg-card transition-colors hover:border-foreground">
 44:       <div className="border-b border-border">
 45:         <BoardThumbnail theme={board.canvasTheme} preset={board.sketchPreset} />
 46:       </div>
 47: 
 48:       <div className="flex flex-1 flex-col justify-between p-2.5">
 49:         <div className="flex items-start justify-between gap-1.5">
 50:           <div className="min-w-0">
 51:             <h3 className="truncate text-xs font-semibold">
 52:               {isTrashed ? (
 53:                 <span className="block max-w-full truncate text-muted-foreground">
 54:                   {board.name}
 55:                 </span>
 56:               ) : (
 57:                 <Link
 58:                   href={buildWorkspaceBoardHref(board.slug)}
 59:                   className={cn(
 60:                     "block max-w-full truncate transition-colors after:absolute after:inset-0 group-hover:text-primary",
 61:                     KEYBOARD_FOCUS_OUTLINE
 62:                   )}
 63:                 >
 64:                   {board.name}
 65:                 </Link>
 66:               )}
 67:             </h3>
 68:             <p className="mt-1 truncate text-[11px] text-muted-foreground">
 69:               <RelativeTime isoDate={board.updatedAt} /> · {board.elementsCount}
 70:             </p>
 71:           </div>
 72: 
 73:           <BoardActionsMenu board={board} />
 74:         </div>
 75: 
 76:         <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2 text-[10px] text-muted-foreground">
 77:           <span className="uppercase tracking-wider">{board.canvasTheme}</span>
 78:           <span className="inline-flex items-center gap-0.5 font-medium transition-colors group-hover:text-foreground">
 79:             {isTrashed ? "Trash" : "Open"}
 80:             {isTrashed ? null : (
 81:               <Icon icon={ArrowUpRight01Icon} size={11} strokeWidth={2} />
 82:             )}
 83:           </span>
 84:         </div>
 85:       </div>
 86:     </article>
 87:   )
 88: })
 89: 
 90: function BoardGrid({ boards }: { boards: readonly WorkspaceBoardSummary[] }) {
 91:   return (
 92:     <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
 93:       {boards.map((board) => (
 94:         <BoardGridCard key={board.id} board={board} />
 95:       ))}
 96:     </div>
 97:   )
 98: }
 99: 
100: function BoardList({ boards }: { boards: readonly WorkspaceBoardSummary[] }) {
101:   const { toggleBoardTrash, deleteBoardPermanently } = useWorkspaceActions()
102:   const isMutationPending = useIsWorkspaceMutationPending()
103: 
104:   return (
105:     <div className="overflow-x-auto border border-border bg-card">
106:       <table className="w-full border-collapse text-left text-xs">
107:         <thead>
108:           <tr className="border-b border-border bg-paper text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
109:             <th scope="col" className="px-4 py-2.5">
110:               Board
111:             </th>
112:             <th scope="col" className="hidden px-4 py-2.5 sm:table-cell">
113:               Surface
114:             </th>
115:             <th scope="col" className="px-4 py-2.5">
116:               Updated
117:             </th>
118:             <th scope="col" className="px-4 py-2.5 text-right">
119:               Actions
120:             </th>
121:           </tr>
122:         </thead>
123:         <tbody className="divide-y divide-border">
124:           {boards.map((board) => {
125:             const isTrashed = board.deletedAt !== null
126: 
127:             return (
128:               <tr key={board.id} className="transition-colors hover:bg-paper">
129:                 <td className="px-4 py-3">
130:                   <div className="flex items-center gap-3">
131:                     <BoardThumbnail
132:                       theme={board.canvasTheme}
133:                       preset={board.sketchPreset}
134:                       compact
135:                     />
136:                     <div className="min-w-0">
137:                       {isTrashed ? (
138:                         <span className="block truncate font-semibold text-muted-foreground">
139:                           {board.name}
140:                         </span>
141:                       ) : (
142:                         <Link
143:                           href={buildWorkspaceBoardHref(board.slug)}
144:                           className={cn(
145:                             "block truncate font-semibold transition-colors hover:text-primary",
146:                             KEYBOARD_FOCUS_OUTLINE
147:                           )}
148:                         >
149:                           {board.name}
150:                         </Link>
151:                       )}
152:                       <p className="text-[11px] text-muted-foreground">
153:                         {board.elementsCount} elements
154:                       </p>
155:                     </div>
156:                   </div>
157:                 </td>
158:                 <td className="hidden px-4 py-3 uppercase tracking-wider text-muted-foreground sm:table-cell">
159:                   {board.canvasTheme}
160:                 </td>
161:                 <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
162:                   <RelativeTime isoDate={board.updatedAt} />
163:                 </td>
164:                 <td className="px-4 py-3 text-right">
165:                   <div className="inline-flex items-center justify-end gap-1">
166:                     <button
167:                       type="button"
168:                       disabled={isMutationPending}
169:                       onClick={() => toggleBoardTrash(board)}
170:                       aria-label={
171:                         isTrashed
172:                           ? `Restore ${board.name}`
173:                           : `Move ${board.name} to trash`
174:                       }
175:                       className={cn(
176:                         "inline-flex size-7 items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50",
177:                         KEYBOARD_FOCUS_OUTLINE
178:                       )}
179:                     >
180:                       <Icon
181:                         icon={isTrashed ? RefreshIcon : Delete02Icon}
182:                         size={14}
183:                         strokeWidth={1.75}
184:                       />
185:                     </button>
186:                     {isTrashed ? (
187:                       <button
188:                         type="button"
189:                         disabled={isMutationPending}
190:                         onClick={() => deleteBoardPermanently(board)}
191:                         aria-label={`Delete ${board.name} permanently`}
192:                         className={cn(
193:                           "inline-flex size-7 items-center justify-center text-destructive hover:bg-destructive/10 disabled:opacity-50",
194:                           KEYBOARD_FOCUS_OUTLINE
195:                         )}
196:                       >
197:                         <Icon
198:                           icon={Delete02Icon}
199:                           size={14}
200:                           strokeWidth={1.75}
201:                         />
202:                       </button>
203:                     ) : null}
204:                   </div>
205:                 </td>
206:               </tr>
207:             )
208:           })}
209:         </tbody>
210:       </table>
211:     </div>
212:   )
213: }
214: 
215: const EMPTY_STATE_MESSAGE_BY_SECTION: Record<NavSection, string> = {
216:   all: "Create a sketchboard to start mapping diagrams and ideas.",
217:   recent: "Create a sketchboard to start mapping diagrams and ideas.",
218:   trash: "Your trash is empty.",
219:   shared: "Shared boards are in beta and still under development.",
220:   starred: "Starred boards are in beta and still under development.",
221: }
222: 
223: function BoardEmptyState() {
224:   const { canCreateBoard } = useWorkspaceData()
225:   const isMutationPending = useIsWorkspaceMutationPending()
226:   const activeSection = useWorkspaceUIStore((state) => state.activeSection)
227:   const openCreateBoardPrompt = useWorkspaceUIStore(
228:     (state) => state.openCreateBoardPrompt
229:   )
230:   const shouldShowCreateButton =
231:     activeSection === "all" || activeSection === "recent"
232: 
233:   return (
234:     <div className="flex flex-col items-center justify-center border border-dashed border-input bg-card px-6 py-16 text-center">
235:       <div className="mb-3 flex size-10 items-center justify-center border border-border bg-paper text-muted-foreground">
236:         <Icon icon={Folder01Icon} size={20} strokeWidth={1.75} />
237:       </div>
238:       <p className="text-sm font-semibold">No boards found</p>
239:       <p className="mt-1 max-w-xs text-xs text-muted-foreground">
240:         {EMPTY_STATE_MESSAGE_BY_SECTION[activeSection]}
241:       </p>
242:       {shouldShowCreateButton ? (
243:         <button
244:           type="button"
245:           disabled={!canCreateBoard || isMutationPending}
246:           onClick={() => openCreateBoardPrompt("BLANK")}
247:           className={cn(
248:             "mt-4 bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:opacity-90 disabled:opacity-50",
249:             KEYBOARD_FOCUS_OUTLINE
250:           )}
251:         >
252:           Create first board
253:         </button>
254:       ) : null}
255:     </div>
256:   )
257: }
258: 
259: export function WorkspaceBoardCollection() {
260:   const activeSection = useWorkspaceUIStore((state) => state.activeSection)
261:   const viewMode = useWorkspaceUIStore((state) => state.viewMode)
262:   const openMobileNav = useWorkspaceUIStore((state) => state.openMobileNav)
263:   const visibleBoards = useFilteredWorkspaceBoards()
264: 
265:   return (
266:     <>
267:       <div className="mb-5 flex items-center gap-2.5">
268:         <button
269:           type="button"
270:           onClick={openMobileNav}
271:           aria-label="Open navigation menu"
272:           className={cn(
273:             "flex size-8 items-center justify-center border border-border bg-card text-foreground lg:hidden",
274:             KEYBOARD_FOCUS_OUTLINE
275:           )}
276:         >
277:           <Icon icon={Menu01Icon} size={16} strokeWidth={1.75} />
278:         </button>
279:         <h1 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
280:           {SECTION_LABELS[activeSection]}
281:         </h1>
282:         <span className="border border-border bg-card px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
283:           {visibleBoards.length}
284:         </span>
285:       </div>
286: 
287:       {visibleBoards.length === 0 ? (
288:         <BoardEmptyState />
289:       ) : viewMode === "list" ? (
290:         <BoardList boards={visibleBoards} />
291:       ) : (
292:         <BoardGrid boards={visibleBoards} />
293:       )}
294:     </>
295:   )
296: }
```

## File: src/features/workspace/components/workspace-shell.tsx
```typescript
 1: "use client"
 2: 
 3: import { useEffect } from "react"
 4: 
 5: import { WorkspaceBoardCollection } from "@/features/workspace/components/board-views"
 6: import { CreateBoardPromptDialog } from "@/features/workspace/components/create-board-prompt-dialog"
 7: import { WorkspaceSidebar } from "@/features/workspace/components/workspace-sidebar"
 8: import {
 9:   useIsWorkspaceMutationPending,
10:   useWorkspaceUIStore,
11:   WorkspaceProvider,
12: } from "@/features/workspace/context/workspace-provider"
13: import type { WorkspaceDashboardData } from "@/features/workspace/lib/types"
14: 
15: const TOAST_DISMISS_DELAY_MS = 2400
16: 
17: function WorkspaceMainContent() {
18:   const isMutationPending = useIsWorkspaceMutationPending()
19: 
20:   return (
21:     <main
22:       aria-busy={isMutationPending}
23:       className="flex-1 overflow-y-auto px-4 py-5 lg:px-8 lg:py-6"
24:     >
25:       <WorkspaceBoardCollection />
26:     </main>
27:   )
28: }
29: 
30: function WorkspaceToastBanner() {
31:   const toastNotification = useWorkspaceUIStore(
32:     (state) => state.toastNotification
33:   )
34:   const clearToast = useWorkspaceUIStore((state) => state.clearToast)
35: 
36:   useEffect(() => {
37:     if (!toastNotification) {
38:       return
39:     }
40: 
41:     const timer = setTimeout(clearToast, TOAST_DISMISS_DELAY_MS)
42:     return () => clearTimeout(timer)
43:   }, [toastNotification, clearToast])
44: 
45:   if (!toastNotification) {
46:     return null
47:   }
48: 
49:   return (
50:     <output className="fixed bottom-5 right-5 z-50 flex items-center gap-2 border border-foreground bg-foreground px-3.5 py-2.5 text-xs font-medium text-background shadow-lg">
51:       <span className="size-1.5 bg-primary" />
52:       {toastNotification.message}
53:     </output>
54:   )
55: }
56: 
57: export function WorkspaceShell({ data }: { data: WorkspaceDashboardData }) {
58:   return (
59:     <WorkspaceProvider data={data}>
60:       <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
61:         <WorkspaceSidebar />
62:         <div className="flex min-w-0 flex-1 flex-col">
63:           <WorkspaceMainContent />
64:         </div>
65:         <CreateBoardPromptDialog />
66:         <WorkspaceToastBanner />
67:       </div>
68:     </WorkspaceProvider>
69:   )
70: }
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

## File: src/features/auth/server/auth.ts
```typescript
 1: import "server-only"
 2: 
 3: import { betterAuth } from "better-auth"
 4: import { prismaAdapter } from "better-auth/adapters/prisma"
 5: import { nextCookies } from "better-auth/next-js"
 6: import { organization } from "better-auth/plugins"
 7: 
 8: import { env } from "@/env.config"
 9: import { createPersonalOrganization } from "@/features/auth/server/create-personal-organization"
10: import { isFeatureEnabled } from "@/lib/feature-flags"
11: import { prisma } from "@/lib/prisma"
12: 
13: export const auth = betterAuth({
14:   secret: env.BETTER_AUTH_SECRET,
15:   baseURL: env.BETTER_AUTH_URL,
16:   database: prismaAdapter(prisma, { provider: "postgresql" }),
17:   emailAndPassword: { enabled: false },
18:   socialProviders: {
19:     github: {
20:       clientId: env.GITHUB_CLIENT_ID,
21:       clientSecret: env.GITHUB_CLIENT_SECRET,
22:     },
23:     google: {
24:       clientId: env.GOOGLE_CLIENT_ID,
25:       clientSecret: env.GOOGLE_CLIENT_SECRET,
26:     },
27:   },
28:   databaseHooks: {
29:     user: {
30:       create: {
31:         after: async (user) => {
32:           await createPersonalOrganization({ id: user.id, name: user.name })
33:         },
34:       },
35:     },
36:     session: {
37:       create: {
38:         before: async (session) => {
39:           if (session.activeOrganizationId) {
40:             return { data: session }
41:           }
42: 
43:           const firstMembership = await prisma.member.findFirst({
44:             where: { userId: session.userId },
45:             orderBy: { createdAt: "asc" },
46:             select: { organizationId: true },
47:           })
48: 
49:           return {
50:             data: {
51:               ...session,
52:               activeOrganizationId: firstMembership?.organizationId ?? null,
53:             },
54:           }
55:         },
56:       },
57:     },
58:   },
59:   plugins: [
60:     organization({
61:       allowUserToCreateOrganization: isFeatureEnabled("organizationCreation"),
62:     }),
63:     nextCookies(),
64:   ],
65: })
```

## File: src/styles/excalidraw-theme.css
```css
  1: .sketchspace-canvas .excalidraw .layer-ui__wrapper__footer-left {
  2:   position: fixed;
  3:   top: 1rem;
  4:   left: 4.5rem;
  5: }
  6: 
  7: .sketchspace-canvas .excalidraw,
  8: .sketchspace-canvas .excalidraw-wysiwyg {
  9:   letter-spacing: normal;
 10:   background-color: transparent;
 11: }
 12: 
 13: .sketchspace-canvas .excalidraw {
 14:   --color-surface-canvas: transparent;
 15: }
 16: 
 17: .sketchspace-canvas[data-board-mode="GREEN"] .excalidraw.theme--dark {
 18:   --island-bg-color: #172d26;
 19:   --color-surface-lowest: #13251f;
 20:   --color-surface-low: #172d26;
 21:   --color-surface-mid: #1d3830;
 22:   --color-surface-high: #24463c;
 23:   --color-surface-primary-container: #2e594c;
 24:   --button-hover-bg: #24463c;
 25:   --button-active-bg: #2e594c;
 26:   --default-border-color: rgba(230, 239, 234, 0.16);
 27:   --color-on-surface: #e6efea;
 28:   --color-primary: #8bd3b6;
 29:   --color-primary-darker: #6ec4a1;
 30:   --color-primary-light: #2e594c;
 31:   --color-on-primary-container: #e6efea;
 32: }
 33: 
 34: .sketchspace-canvas .excalidraw .help-icon,
 35: .sketchspace-canvas .excalidraw .default-sidebar-trigger {
 36:   display: none;
 37: }
 38: 
 39: .sketchspace-excalidraw-trigger {
 40:   position: relative;
 41:   display: inline-flex;
 42:   align-items: center;
 43:   justify-content: center;
 44:   width: 2.25rem;
 45:   height: 2.25rem;
 46:   border-radius: 0.5rem;
 47:   border: 1px solid var(--default-border-color);
 48:   background-color: var(--island-bg-color);
 49:   color: var(--color-on-surface);
 50:   box-shadow: var(--shadow-island);
 51:   cursor: pointer;
 52:   outline: none;
 53:   transition:
 54:     background-color 150ms ease,
 55:     border-color 150ms ease;
 56: }
 57: 
 58: .sketchspace-excalidraw-trigger:hover {
 59:   background-color: var(--button-hover-bg);
 60: }
 61: 
 62: .sketchspace-excalidraw-trigger:focus-visible {
 63:   border-color: var(--color-primary);
 64: }
 65: 
 66: .sketchspace-excalidraw-popover {
 67:   position: absolute;
 68:   top: 2.75rem;
 69:   right: 0;
 70:   z-index: 40;
 71:   width: 17.5rem;
 72:   border-radius: 0.5rem;
 73:   border: 1px solid var(--default-border-color);
 74:   background-color: var(--island-bg-color);
 75:   color: var(--color-on-surface);
 76:   box-shadow: var(--shadow-island);
 77:   overflow: hidden;
 78: }
 79: 
 80: .sketchspace-excalidraw-label {
 81:   display: block;
 82:   margin-bottom: 0.375rem;
 83:   font-size: 0.6875rem;
 84:   font-weight: 600;
 85:   letter-spacing: 0.04em;
 86:   text-transform: uppercase;
 87:   opacity: 0.68;
 88: }
 89: 
 90: .sketchspace-excalidraw-input {
 91:   width: 100%;
 92:   height: 2rem;
 93:   padding: 0 0.625rem;
 94:   border-radius: 0.375rem;
 95:   border: 1px solid var(--default-border-color);
 96:   background-color: var(--color-surface-low);
 97:   color: var(--color-on-surface);
 98:   font-size: 0.75rem;
 99:   font-weight: 500;
100:   outline: none;
101:   transition: border-color 150ms ease;
102: }
103: 
104: .sketchspace-excalidraw-input:focus {
105:   border-color: var(--color-primary);
106: }
107: 
108: .sketchspace-excalidraw-option {
109:   height: 2rem;
110:   padding: 0 0.5rem;
111:   border-radius: 0.375rem;
112:   border: 1px solid var(--default-border-color);
113:   background-color: var(--color-surface-low);
114:   color: var(--color-on-surface);
115:   font-size: 0.75rem;
116:   font-weight: 500;
117:   cursor: pointer;
118:   outline: none;
119:   transition:
120:     background-color 150ms ease,
121:     border-color 150ms ease,
122:     color 150ms ease;
123: }
124: 
125: .sketchspace-excalidraw-option:hover {
126:   background-color: var(--button-hover-bg);
127: }
128: 
129: .sketchspace-excalidraw-option[data-active="true"] {
130:   border-color: var(--color-primary);
131:   background-color: var(--color-surface-primary-container);
132:   color: var(--color-on-primary-container);
133: }
134: 
135: .sketchspace-excalidraw-divider {
136:   border-top: 1px solid var(--default-border-color);
137: }
138: 
139: .sketchspace-excalidraw-sync-btn {
140:   flex-shrink: 0;
141:   padding: 0.25rem 0.5rem;
142:   border-radius: 0.375rem;
143:   border: 1px solid var(--default-border-color);
144:   background-color: var(--color-surface-low);
145:   color: var(--color-on-surface);
146:   font-size: 0.6875rem;
147:   font-weight: 500;
148:   cursor: pointer;
149:   outline: none;
150:   transition:
151:     background-color 150ms ease,
152:     border-color 150ms ease;
153: }
154: 
155: .sketchspace-excalidraw-sync-btn:hover:not(:disabled) {
156:   background-color: var(--button-hover-bg);
157:   border-color: var(--color-primary);
158: }
159: 
160: .sketchspace-excalidraw-sync-btn:disabled {
161:   opacity: 0.5;
162:   cursor: default;
163: }
164: 
165: .sketchspace-excalidraw-footer {
166:   border-top: 1px solid var(--default-border-color);
167:   background-color: var(--color-surface-low);
168:   padding: 0.625rem 0.75rem;
169: }
170: 
171: .sketchspace-excalidraw-link {
172:   display: flex;
173:   align-items: center;
174:   justify-content: space-between;
175:   gap: 0.5rem;
176:   font-size: 0.75rem;
177:   font-weight: 500;
178:   color: var(--color-on-surface);
179:   opacity: 0.8;
180:   text-decoration: none;
181:   transition: opacity 150ms ease;
182: }
183: 
184: .sketchspace-excalidraw-link:hover {
185:   opacity: 1;
186: }
187: 
188: .sketchspace-excalidraw-primary-btn {
189:   display: flex;
190:   align-items: center;
191:   justify-content: center;
192:   gap: 0.375rem;
193:   width: 100%;
194:   height: 2rem;
195:   padding: 0 0.625rem;
196:   border-radius: 0.375rem;
197:   border: 1px solid var(--color-primary);
198:   background-color: var(--color-primary);
199:   color: #ffffff;
200:   font-size: 0.75rem;
201:   font-weight: 500;
202:   cursor: pointer;
203:   outline: none;
204:   transition: opacity 150ms ease;
205: }
206: 
207: .sketchspace-excalidraw-primary-btn:hover {
208:   opacity: 0.92;
209: }
210: 
211: .sketchspace-canvas[data-board-mode="GREEN"]
212:   .excalidraw.theme--dark
213:   .sketchspace-excalidraw-primary-btn {
214:   color: #13251f;
215: }
216: 
217: /* ============================================================================
218:    Top-Right Hugeicons Library Popover
219:    ============================================================================ */
220: 
221: .sketchspace-icon-library-popover {
222:   width: 17.5rem;
223: }
224: 
225: .sketchspace-icon-search-input {
226:   width: 100%;
227:   height: 2rem;
228:   padding: 0 0.625rem 0 1.875rem;
229:   border-radius: 0.375rem;
230:   border: 1px solid var(--default-border-color);
231:   background-color: var(--island-bg-color);
232:   color: inherit;
233:   font-size: 0.75rem;
234:   outline: none;
235:   transition: border-color 150ms ease;
236: }
237: 
238: .sketchspace-icon-search-input:focus {
239:   border-color: var(--color-primary);
240: }
241: 
242: .sketchspace-icon-swatch-btn {
243:   display: inline-flex;
244:   align-items: center;
245:   justify-content: center;
246:   width: 1.5rem;
247:   height: 1.5rem;
248:   border-radius: 0.375rem;
249:   border: 1px solid var(--default-border-color);
250:   background-color: transparent;
251:   cursor: pointer;
252:   outline: none;
253:   transition:
254:     border-color 150ms ease,
255:     background-color 150ms ease;
256: }
257: 
258: .sketchspace-icon-swatch-btn[data-active="true"] {
259:   border-color: var(--color-primary);
260:   background-color: var(--button-hover-bg);
261: }
262: 
263: .sketchspace-icon-grid-scroll {
264:   max-height: 13.5rem;
265:   overflow-y: auto;
266:   padding-right: 0.125rem;
267:   scrollbar-width: thin;
268: }
269: 
270: .sketchspace-icon-tile {
271:   display: flex;
272:   align-items: center;
273:   justify-content: center;
274:   height: 2.25rem;
275:   border-radius: 0.375rem;
276:   border: 1px solid transparent;
277:   background-color: transparent;
278:   cursor: pointer;
279:   outline: none;
280:   transition:
281:     background-color 120ms ease,
282:     border-color 120ms ease;
283: }
284: 
285: .sketchspace-icon-tile:hover,
286: .sketchspace-icon-tile:focus-visible {
287:   border-color: var(--default-border-color);
288:   background-color: var(--button-hover-bg);
289: }
290: 
291: @media (min-width: 768px) {
292:   .sketchspace-canvas .excalidraw .App-menu_left {
293:     position: fixed;
294:     top: auto;
295:     bottom: 1rem;
296:     left: 50%;
297:     right: auto;
298:     z-index: 6;
299:     width: auto;
300:     max-width: calc(100vw - 20rem);
301:     max-height: none;
302:     transform: translateX(-50%);
303:     pointer-events: none;
304:   }
305: 
306:   .sketchspace-canvas .excalidraw .App-menu_left .selected-shape-actions {
307:     width: auto;
308:     max-width: 100%;
309:     max-height: none;
310:     padding: 0.5rem 0.625rem;
311:     overflow-x: auto;
312:     overflow-y: visible;
313:     pointer-events: auto;
314:     scrollbar-width: thin;
315:   }
316: 
317:   .sketchspace-canvas .excalidraw .App-menu_left .panelColumn {
318:     display: flex;
319:     flex-direction: row;
320:     align-items: center;
321:     flex-wrap: nowrap;
322:     gap: 0.75rem;
323:     width: max-content;
324:   }
325: 
326:   .sketchspace-canvas .excalidraw .App-menu_left .panelColumn > div {
327:     display: flex;
328:     flex-direction: column;
329:     justify-content: center;
330:     flex-shrink: 0;
331:     margin: 0;
332:     padding-right: 0.75rem;
333:     border-right: 1px solid var(--default-border-color);
334:   }
335: 
336:   .sketchspace-canvas .excalidraw .App-menu_left .panelColumn > div:last-child {
337:     padding-right: 0;
338:     border-right: none;
339:   }
340: 
341:   .sketchspace-canvas .excalidraw .App-menu_left .panelColumn h3 {
342:     margin: 0 0 0.375rem;
343:     font-size: 0.625rem;
344:     font-weight: 600;
345:     letter-spacing: 0.06em;
346:     text-transform: uppercase;
347:     white-space: nowrap;
348:     opacity: 0.72;
349:   }
350: 
351:   /* Keep Excalidraw color pickers and sub-popovers opening upward */
352:   .sketchspace-canvas .excalidraw .App-menu_left .popover {
353:     top: auto;
354:     bottom: calc(100% + 0.625rem);
355:   }
356: 
357:   /* Compact sliders inside the horizontal bar */
358:   .sketchspace-canvas .excalidraw .App-menu_left .range-wrapper {
359:     min-width: 6.5rem;
360:   }
361: }
362: 
363: /* Narrow desktop screens: lift panel cleanly above bottom footer controls */
364: @media (min-width: 768px) and (max-width: 1180px) {
365:   .sketchspace-canvas .excalidraw .App-menu_left {
366:     bottom: 4.25rem;
367:     max-width: calc(100vw - 2rem);
368:   }
369: }
```

## File: src/features/workspace/components/workspace-sidebar.tsx
```typescript
  1: "use client"
  2: 
  3: import {
  4:   Add01Icon,
  5:   ArrowDown01Icon,
  6:   Cancel01Icon,
  7:   Clock01Icon,
  8:   Delete02Icon,
  9:   GridViewIcon,
 10:   Layers01Icon,
 11:   LeftToRightListBulletIcon,
 12:   Search01Icon,
 13:   StarIcon,
 14:   Tick02Icon,
 15:   UserGroupIcon,
 16: } from "@hugeicons/core-free-icons"
 17: import { useCallback, useId, useRef, useState } from "react"
 18: 
 19: import { BetaBadge, FeatureGate } from "@/components/feature-gate"
 20: import { Icon, type IconType } from "@/components/ui/icons"
 21: import { SignOutButton } from "@/features/auth/components/sign-out-button"
 22: import {
 23:   useIsWorkspaceMutationPending,
 24:   useWorkspaceActions,
 25:   useWorkspaceData,
 26:   useWorkspaceUIStore,
 27: } from "@/features/workspace/context/workspace-provider"
 28: import {
 29:   ACTIVE_BOARD_LIMIT,
 30:   KEYBOARD_FOCUS_OUTLINE,
 31:   SORT_OPTIONS,
 32:   STARTER_LAYOUT_OPTIONS,
 33: } from "@/features/workspace/lib/constants"
 34: import type { NavSection, ViewMode } from "@/features/workspace/lib/types"
 35: import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction"
 36: import { type FeatureKey, isFeatureEnabled } from "@/lib/feature-flags"
 37: import { cn } from "@/lib/utils"
 38: 
 39: interface SidebarNavItem {
 40:   id: NavSection
 41:   label: string
 42:   icon: IconType
 43:   feature: FeatureKey
 44: }
 45: 
 46: const SIDEBAR_NAV_ITEMS: readonly SidebarNavItem[] = [
 47:   { id: "all", label: "All Boards", icon: Layers01Icon, feature: "allBoards" },
 48:   { id: "recent", label: "Recent", icon: Clock01Icon, feature: "recentBoards" },
 49:   { id: "trash", label: "Trash", icon: Delete02Icon, feature: "trashBoards" },
 50:   {
 51:     id: "shared",
 52:     label: "Shared",
 53:     icon: UserGroupIcon,
 54:     feature: "sharedBoards",
 55:   },
 56:   { id: "starred", label: "Starred", icon: StarIcon, feature: "starredBoards" },
 57: ]
 58: 
 59: const ENABLED_SIDEBAR_NAV_ITEMS = SIDEBAR_NAV_ITEMS.filter((item) =>
 60:   isFeatureEnabled(item.feature)
 61: )
 62: 
 63: const VIEW_MODE_OPTIONS: readonly {
 64:   mode: ViewMode
 65:   label: string
 66:   icon: IconType
 67: }[] = [
 68:   { mode: "list", label: "List", icon: LeftToRightListBulletIcon },
 69:   { mode: "grid", label: "Grid", icon: GridViewIcon },
 70: ]
 71: function OrganizationSwitcher() {
 72:   const { activeOrganization, organizations } = useWorkspaceData()
 73:   const { switchOrganization } = useWorkspaceActions()
 74:   const isMutationPending = useIsWorkspaceMutationPending()
 75: 
 76:   const [isMenuOpen, setIsMenuOpen] = useState(false)
 77:   const containerRef = useRef<HTMLDivElement>(null)
 78:   const closeMenu = useCallback(() => setIsMenuOpen(false), [])
 79: 
 80:   useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu)
 81: 
 82:   const canSwitchOrganizations = organizations.length > 1 && !isMutationPending
 83:   const memberCountLabel =
 84:     activeOrganization.memberCount === 1 ? "member" : "members"
 85: 
 86:   return (
 87:     <div
 88:       ref={containerRef}
 89:       className="relative border-b border-sidebar-border p-3"
 90:     >
 91:       <button
 92:         type="button"
 93:         aria-expanded={isMenuOpen}
 94:         aria-haspopup="menu"
 95:         disabled={!canSwitchOrganizations}
 96:         onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
 97:         className={cn(
 98:           "flex w-full items-center justify-between px-2 py-1.5 text-left transition-colors hover:bg-sidebar-accent disabled:hover:bg-transparent",
 99:           KEYBOARD_FOCUS_OUTLINE
100:         )}
101:       >
102:         <div className="flex min-w-0 items-center gap-2.5">
103:           <div className="flex size-7 shrink-0 items-center justify-center bg-primary text-xs font-bold text-primary-foreground">
104:             {activeOrganization.initials}
105:           </div>
106:           <div className="min-w-0">
107:             <p className="truncate text-sm font-semibold leading-tight">
108:               {activeOrganization.name}
109:             </p>
110:             <p className="text-[11px] text-muted-foreground">
111:               {activeOrganization.memberCount} {memberCountLabel}
112:             </p>
113:           </div>
114:         </div>
115:         {organizations.length > 1 ? (
116:           <Icon
117:             icon={ArrowDown01Icon}
118:             size={16}
119:             strokeWidth={1.75}
120:             className="shrink-0 text-muted-foreground"
121:           />
122:         ) : null}
123:       </button>
124: 
125:       {isMenuOpen ? (
126:         <div
127:           role="menu"
128:           className="absolute left-3 right-3 top-15 z-50 border border-border bg-popover py-1 shadow-lg"
129:         >
130:           <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
131:             Switch workspace
132:           </div>
133:           {organizations.map((organization) => (
134:             <button
135:               key={organization.id}
136:               type="button"
137:               role="menuitem"
138:               onClick={() => {
139:                 closeMenu()
140:                 switchOrganization(organization.id)
141:               }}
142:               className={cn(
143:                 "flex w-full items-center justify-between px-3 py-2 text-left text-xs transition-colors hover:bg-accent",
144:                 KEYBOARD_FOCUS_OUTLINE
145:               )}
146:             >
147:               <span className="truncate font-medium">{organization.name}</span>
148:               {organization.id === activeOrganization.id ? (
149:                 <Icon
150:                   icon={Tick02Icon}
151:                   size={14}
152:                   strokeWidth={2}
153:                   className="text-primary"
154:                 />
155:               ) : null}
156:             </button>
157:           ))}
158:         </div>
159:       ) : null}
160:     </div>
161:   )
162: }
163: 
164: function CreateBoardSplitButton() {
165:   const { canCreateBoard } = useWorkspaceData()
166:   const isMutationPending = useIsWorkspaceMutationPending()
167:   const openCreateBoardPrompt = useWorkspaceUIStore(
168:     (state) => state.openCreateBoardPrompt
169:   )
170: 
171:   const [isLayoutsMenuOpen, setIsLayoutsMenuOpen] = useState(false)
172:   const containerRef = useRef<HTMLDivElement>(null)
173:   const closeLayoutsMenu = useCallback(() => setIsLayoutsMenuOpen(false), [])
174: 
175:   useDismissOnOutsideInteraction(
176:     containerRef,
177:     isLayoutsMenuOpen,
178:     closeLayoutsMenu
179:   )
180: 
181:   const isDisabled = !canCreateBoard || isMutationPending
182: 
183:   return (
184:     <div ref={containerRef} className="relative p-3 pb-2">
185:       <div className="flex w-full">
186:         <button
187:           type="button"
188:           disabled={isDisabled}
189:           title={canCreateBoard ? undefined : "Board limit reached"}
190:           onClick={() => openCreateBoardPrompt("BLANK")}
191:           className={cn(
192:             "flex flex-1 items-center justify-center gap-2 bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
193:             KEYBOARD_FOCUS_OUTLINE
194:           )}
195:         >
196:           <Icon icon={Add01Icon} size={16} strokeWidth={2} />
197:           New Sketchboard
198:         </button>
199: 
200:         <button
201:           type="button"
202:           disabled={isDisabled}
203:           aria-label="Create from starter layout"
204:           aria-expanded={isLayoutsMenuOpen}
205:           aria-haspopup="menu"
206:           onClick={() =>
207:             setIsLayoutsMenuOpen((currentlyOpen) => !currentlyOpen)
208:           }
209:           className={cn(
210:             "flex w-8 shrink-0 items-center justify-center border-l border-primary-foreground/20 bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
211:             KEYBOARD_FOCUS_OUTLINE
212:           )}
213:         >
214:           <Icon icon={ArrowDown01Icon} size={14} strokeWidth={2} />
215:         </button>
216:       </div>
217: 
218:       {isLayoutsMenuOpen ? (
219:         <div
220:           role="menu"
221:           className="absolute left-3 right-3 top-13 z-50 border border-border bg-popover py-1 shadow-lg"
222:         >
223:           <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
224:             Starter layouts
225:           </div>
226:           {STARTER_LAYOUT_OPTIONS.map((layout) => (
227:             <button
228:               key={layout.value}
229:               type="button"
230:               role="menuitem"
231:               onClick={() => {
232:                 closeLayoutsMenu()
233:                 openCreateBoardPrompt(layout.value)
234:               }}
235:               className={cn(
236:                 "flex w-full flex-col px-3 py-2 text-left transition-colors hover:bg-accent",
237:                 KEYBOARD_FOCUS_OUTLINE
238:               )}
239:             >
240:               <span className="text-xs font-medium text-foreground">
241:                 {layout.label}
242:               </span>
243:               <span className="text-[11px] text-muted-foreground">
244:                 {layout.subtitle}
245:               </span>
246:             </button>
247:           ))}
248:         </div>
249:       ) : null}
250:     </div>
251:   )
252: }
253: 
254: function SidebarSearchInput() {
255:   const searchQuery = useWorkspaceUIStore((state) => state.searchQuery)
256:   const setSearchQuery = useWorkspaceUIStore((state) => state.setSearchQuery)
257: 
258:   return (
259:     <div className="px-3 pb-3">
260:       <div className="relative">
261:         <Icon
262:           icon={Search01Icon}
263:           size={14}
264:           strokeWidth={1.75}
265:           className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
266:         />
267:         <input
268:           type="search"
269:           aria-label="Search boards"
270:           value={searchQuery}
271:           onChange={(event) => setSearchQuery(event.target.value)}
272:           placeholder="Search boards..."
273:           className={cn(
274:             "h-8 w-full border border-border bg-paper pl-8 pr-7 text-xs text-foreground transition-colors placeholder:text-muted-foreground focus:border-foreground focus:bg-card",
275:             KEYBOARD_FOCUS_OUTLINE
276:           )}
277:         />
278:         {searchQuery ? (
279:           <button
280:             type="button"
281:             aria-label="Clear search"
282:             onClick={() => setSearchQuery("")}
283:             className={cn(
284:               "absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
285:               KEYBOARD_FOCUS_OUTLINE
286:             )}
287:           >
288:             <Icon icon={Cancel01Icon} size={14} strokeWidth={1.75} />
289:           </button>
290:         ) : null}
291:       </div>
292:     </div>
293:   )
294: }
295: 
296: function SidebarFilterControls() {
297:   const sortBy = useWorkspaceUIStore((state) => state.sortBy)
298:   const viewMode = useWorkspaceUIStore((state) => state.viewMode)
299:   const setSortBy = useWorkspaceUIStore((state) => state.setSortBy)
300:   const setViewMode = useWorkspaceUIStore((state) => state.setViewMode)
301:   const sortSelectId = useId()
302: 
303:   return (
304:     <div className="mt-5 space-y-3 border-t border-sidebar-border pt-4">
305:       <div>
306:         <label
307:           htmlFor={sortSelectId}
308:           className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
309:         >
310:           Sort by
311:         </label>
312:         <select
313:           id={sortSelectId}
314:           value={sortBy}
315:           onChange={(event) => {
316:             const matchedOption = SORT_OPTIONS.find(
317:               (option) => option.value === event.target.value
318:             )
319:             if (matchedOption) {
320:               setSortBy(matchedOption.value)
321:             }
322:           }}
323:           className={cn(
324:             "h-8 w-full border border-border bg-paper px-2.5 text-xs text-foreground transition-colors focus:border-foreground focus:bg-card",
325:             KEYBOARD_FOCUS_OUTLINE
326:           )}
327:         >
328:           {SORT_OPTIONS.map((option) => (
329:             <option key={option.value} value={option.value}>
330:               {option.label}
331:             </option>
332:           ))}
333:         </select>
334:       </div>
335: 
336:       <fieldset>
337:         <legend className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
338:           Layout
339:         </legend>
340:         <div className="grid grid-cols-2 border border-border bg-paper">
341:           {VIEW_MODE_OPTIONS.map(({ mode, label, icon }, index) => {
342:             const isSelected = viewMode === mode
343:             return (
344:               <button
345:                 key={mode}
346:                 type="button"
347:                 aria-pressed={isSelected}
348:                 onClick={() => setViewMode(mode)}
349:                 className={cn(
350:                   "flex h-8 items-center justify-center gap-1.5 text-xs font-medium transition-colors",
351:                   index > 0 && "border-l border-border",
352:                   isSelected
353:                     ? "bg-foreground text-background"
354:                     : "text-muted-foreground hover:text-foreground",
355:                   KEYBOARD_FOCUS_OUTLINE
356:                 )}
357:               >
358:                 <Icon icon={icon} size={14} strokeWidth={1.75} />
359:                 {label}
360:               </button>
361:             )
362:           })}
363:         </div>
364:       </fieldset>
365:     </div>
366:   )
367: }
368: 
369: export function WorkspaceSidebar() {
370:   const { user, boardCounts } = useWorkspaceData()
371:   const activeSection = useWorkspaceUIStore((state) => state.activeSection)
372:   const isMobileNavOpen = useWorkspaceUIStore((state) => state.isMobileNavOpen)
373:   const selectSection = useWorkspaceUIStore((state) => state.selectSection)
374:   const closeMobileNav = useWorkspaceUIStore((state) => state.closeMobileNav)
375: 
376:   const activeBoardsUsed = boardCounts.all ?? 0
377:   const quotaPercentage = Math.min(
378:     100,
379:     (activeBoardsUsed / ACTIVE_BOARD_LIMIT) * 100
380:   )
381: 
382:   return (
383:     <>
384:       {isMobileNavOpen ? (
385:         <button
386:           type="button"
387:           aria-label="Close navigation menu"
388:           onClick={closeMobileNav}
389:           className={cn(
390:             "fixed inset-0 z-30 bg-foreground/30 lg:hidden",
391:             KEYBOARD_FOCUS_OUTLINE
392:           )}
393:         />
394:       ) : null}
395: 
396:       <aside
397:         className={cn(
398:           "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform duration-200 lg:static lg:translate-x-0",
399:           isMobileNavOpen ? "translate-x-0" : "-translate-x-full"
400:         )}
401:       >
402:         <OrganizationSwitcher />
403:         <CreateBoardSplitButton />
404:         <SidebarSearchInput />
405: 
406:         <nav
407:           aria-label="Workspace navigation"
408:           className="flex-1 overflow-y-auto px-3 pb-4"
409:         >
410:           <div className="space-y-0.5">
411:             {ENABLED_SIDEBAR_NAV_ITEMS.map((item) => {
412:               const isSelected = activeSection === item.id
413:               const sectionCount = boardCounts[item.id]
414: 
415:               return (
416:                 <button
417:                   key={item.id}
418:                   type="button"
419:                   aria-current={isSelected ? "page" : undefined}
420:                   onClick={() => selectSection(item.id)}
421:                   className={cn(
422:                     "flex w-full items-center justify-between px-2.5 py-2 text-xs font-medium transition-colors",
423:                     isSelected
424:                       ? "bg-sidebar-primary text-sidebar-primary-foreground"
425:                       : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
426:                     KEYBOARD_FOCUS_OUTLINE
427:                   )}
428:                 >
429:                   <span className="flex items-center gap-2.5">
430:                     <Icon icon={item.icon} size={16} strokeWidth={1.75} />
431:                     {item.label}
432:                   </span>
433:                   {sectionCount === undefined ? (
434:                     <BetaBadge feature={item.feature} />
435:                   ) : (
436:                     <span className="text-[11px] tabular-nums opacity-75">
437:                       {sectionCount}
438:                     </span>
439:                   )}
440:                 </button>
441:               )
442:             })}
443:           </div>
444: 
445:           <SidebarFilterControls />
446: 
447:           <FeatureGate feature="boardCollections">
448:             <div className="mt-5 border border-dashed border-border p-2.5">
449:               <div className="flex items-center justify-between">
450:                 <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
451:                   Collections
452:                 </span>
453:                 <BetaBadge feature="boardCollections" />
454:               </div>
455:               <p className="mt-1.5 text-[11px] text-muted-foreground">
456:                 Beta feature. Not available in production.
457:               </p>
458:             </div>
459:           </FeatureGate>
460:         </nav>
461: 
462:         <div className="border-t border-sidebar-border p-3">
463:           <div className="mb-3 border border-border bg-paper p-2.5">
464:             <div className="mb-1.5 flex items-center justify-between text-[11px]">
465:               <span className="font-medium">Workspace Boards</span>
466:               <span className="tabular-nums text-muted-foreground">
467:                 {activeBoardsUsed} / {ACTIVE_BOARD_LIMIT}
468:               </span>
469:             </div>
470:             <div className="h-1.5 w-full bg-border">
471:               <div
472:                 className="h-full bg-foreground transition-all"
473:                 style={{ width: `${quotaPercentage}%` }}
474:               />
475:             </div>
476:           </div>
477: 
478:           <div className="mt-auto border-t border-border p-3">
479:             <SignOutButton />
480:           </div>
481: 
482:           <div className="flex items-center justify-between px-1">
483:             <div className="flex min-w-0 items-center gap-2.5">
484:               <div className="flex size-7 shrink-0 items-center justify-center bg-foreground text-[11px] font-semibold text-background">
485:                 {user.initials}
486:               </div>
487:               <div className="min-w-0">
488:                 <p className="truncate text-xs font-medium leading-tight">
489:                   {user.name}
490:                 </p>
491:                 <p className="text-[11px] text-muted-foreground">
492:                   {user.roleLabel}
493:                 </p>
494:               </div>
495:             </div>
496:             <span
497:               className="size-2 shrink-0 rounded-full bg-emerald-600"
498:               title="Connected"
499:             />
500:           </div>
501:         </div>
502:       </aside>
503:     </>
504:   )
505: }
```

## File: src/lib/prisma.ts
```typescript
 1: import { PrismaPg } from "@prisma/adapter-pg"
 2: 
 3: import { env } from "@/env.config"
 4: import { PrismaClient } from "@/generated/client"
 5: 
 6: declare global {
 7:   var sketchspacePrismaClient: PrismaClient | undefined
 8: }
 9: 
10: function createPrismaClient(): PrismaClient {
11:   const adapter = new PrismaPg({
12:     connectionString: env.DATABASE_URL,
13:   })
14: 
15:   return new PrismaClient({ adapter })
16: }
17: 
18: export const prisma = globalThis.sketchspacePrismaClient ?? createPrismaClient()
19: 
20: if (env.NODE_ENV !== "production") {
21:   globalThis.sketchspacePrismaClient = prisma
22: }
```

## File: src/features/workspace/actions/board-action.ts
```typescript
  1: "use server"
  2: 
  3: import { revalidatePath } from "next/cache"
  4: import { after } from "next/server"
  5: import { z } from "zod"
  6: 
  7: import { getServerSession } from "@/features/auth/server/get-server-session"
  8: import { deleteWorkspaceAssetsFromCloudinary } from "@/features/cloudinary/server/workspace-asset-storage"
  9: import {
 10:   ACTIVE_BOARD_LIMIT,
 11:   BOARD_NAME_MAX_LENGTH,
 12:   DEFAULT_BOARD_NAME,
 13:   WORKSPACE_ROOT_PATH,
 14: } from "@/features/workspace/lib/constants"
 15: import { resolveActiveOrganizationMembership } from "@/features/workspace/lib/queries"
 16: import type {
 17:   BoardReference,
 18:   CreateBoardInput,
 19:   ServerActionResult,
 20: } from "@/features/workspace/lib/types"
 21: import { CanvasTheme, Prisma, SketchPreset } from "@/generated/client"
 22: import { assertFeatureEnabled, FeatureDisabledError } from "@/lib/feature-flags"
 23: import { prisma } from "@/lib/prisma"
 24: import { generateNumericBoardSlug } from "@/lib/slugify"
 25: 
 26: const CREATE_BOARD_INPUT_SCHEMA = z.object({
 27:   name: z
 28:     .string()
 29:     .trim()
 30:     .max(BOARD_NAME_MAX_LENGTH)
 31:     .optional()
 32:     .transform((rawName) => rawName || DEFAULT_BOARD_NAME),
 33:   canvasTheme: z
 34:     .enum([CanvasTheme.DOT, CanvasTheme.GRID, CanvasTheme.PLAIN])
 35:     .default(CanvasTheme.DOT),
 36:   sketchPreset: z.enum(SketchPreset).default(SketchPreset.BLANK),
 37: })
 38: 
 39: const BOARD_ID_SCHEMA = z.string().min(1).max(128)
 40: const BOARD_REFERENCE_SELECT = { id: true, slug: true, name: true } as const
 41: const MAX_SLUG_GENERATION_ATTEMPTS = 3
 42: 
 43: class WorkspaceBoardActionError extends Error {}
 44: 
 45: async function executeAuthorizedBoardAction<T>(
 46:   operation: () => Promise<T>
 47: ): Promise<ServerActionResult<T>> {
 48:   try {
 49:     return { ok: true, data: await operation() }
 50:   } catch (error: unknown) {
 51:     if (error instanceof WorkspaceBoardActionError) {
 52:       return { ok: false, error: error.message }
 53:     }
 54:     if (error instanceof FeatureDisabledError) {
 55:       return { ok: false, error: "This feature is not available yet." }
 56:     }
 57:     if (error instanceof z.ZodError) {
 58:       return { ok: false, error: "Those board details are invalid." }
 59:     }
 60: 
 61:     console.error("[workspace] board action failed", error)
 62:     return { ok: false, error: "Something went wrong. Please try again." }
 63:   }
 64: }
 65: 
 66: async function requireAuthenticatedOrganizationContext() {
 67:   const session = await getServerSession()
 68:   if (!session) {
 69:     throw new WorkspaceBoardActionError(
 70:       "Your session expired. Please sign in again."
 71:     )
 72:   }
 73: 
 74:   const memberships = await prisma.member.findMany({
 75:     where: { userId: session.user.id },
 76:     orderBy: { createdAt: "asc" },
 77:     select: { organizationId: true },
 78:   })
 79: 
 80:   const activeMembership = resolveActiveOrganizationMembership(
 81:     memberships,
 82:     session.session.activeOrganizationId
 83:   )
 84:   if (!activeMembership) {
 85:     throw new WorkspaceBoardActionError("No active workspace found.")
 86:   }
 87: 
 88:   return {
 89:     userId: session.user.id,
 90:     organizationId: activeMembership.organizationId,
 91:   }
 92: }
 93: 
 94: async function assertOrganizationWithinActiveBoardLimit(
 95:   transactionClient: Prisma.TransactionClient,
 96:   organizationId: string
 97: ): Promise<void> {
 98:   const activeBoardCount = await transactionClient.workspace.count({
 99:     where: { organizationId, deletedAt: null },
100:   })
101: 
102:   if (activeBoardCount >= ACTIVE_BOARD_LIMIT) {
103:     throw new WorkspaceBoardActionError(
104:       `Board limit reached (${ACTIVE_BOARD_LIMIT}). Move a board to trash to free a slot.`
105:     )
106:   }
107: }
108: 
109: function isUniqueConstraintViolation(error: unknown): boolean {
110:   return (
111:     error instanceof Prisma.PrismaClientKnownRequestError &&
112:     error.code === "P2002"
113:   )
114: }
115: 
116: export async function createWorkspaceBoardAction(
117:   input: CreateBoardInput = {}
118: ): Promise<ServerActionResult<BoardReference>> {
119:   return executeAuthorizedBoardAction(async () => {
120:     const { userId, organizationId } =
121:       await requireAuthenticatedOrganizationContext()
122:     const validatedInput = CREATE_BOARD_INPUT_SCHEMA.parse(input)
123: 
124:     for (
125:       let attempt = 1;
126:       attempt <= MAX_SLUG_GENERATION_ATTEMPTS;
127:       attempt += 1
128:     ) {
129:       try {
130:         const createdBoard = await prisma.$transaction(async (tx) => {
131:           await assertOrganizationWithinActiveBoardLimit(tx, organizationId)
132: 
133:           return tx.workspace.create({
134:             data: {
135:               name: validatedInput.name,
136:               slug: generateNumericBoardSlug(),
137:               organizationId,
138:               createdById: userId,
139:               canvasTheme: validatedInput.canvasTheme,
140:               sketchPreset: validatedInput.sketchPreset,
141:               scene: {
142:                 create: {
143:                   elements: [],
144:                   settings: {
145:                     theme: validatedInput.canvasTheme,
146:                     boardMode: "LIGHT",
147:                   },
148:                   version: 1,
149:                 },
150:               },
151:             },
152:             select: BOARD_REFERENCE_SELECT,
153:           })
154:         })
155: 
156:         revalidatePath(WORKSPACE_ROOT_PATH)
157:         return createdBoard
158:       } catch (error: unknown) {
159:         if (
160:           isUniqueConstraintViolation(error) &&
161:           attempt < MAX_SLUG_GENERATION_ATTEMPTS
162:         ) {
163:           continue
164:         }
165:         throw error
166:       }
167:     }
168: 
169:     throw new WorkspaceBoardActionError(
170:       "Could not allocate a unique board URL. Please retry."
171:     )
172:   })
173: }
174: 
175: export async function moveBoardToTrashOrRestoreAction(
176:   boardId: string
177: ): Promise<ServerActionResult<{ isTrashed: boolean }>> {
178:   return executeAuthorizedBoardAction(async () => {
179:     assertFeatureEnabled("trashBoards")
180:     const { organizationId } = await requireAuthenticatedOrganizationContext()
181:     const validatedBoardId = BOARD_ID_SCHEMA.parse(boardId)
182: 
183:     const updatedState = await prisma.$transaction(async (tx) => {
184:       const targetBoard = await tx.workspace.findFirst({
185:         where: { id: validatedBoardId, organizationId },
186:         select: { id: true, deletedAt: true },
187:       })
188: 
189:       if (!targetBoard) {
190:         throw new WorkspaceBoardActionError("Board not found.")
191:       }
192: 
193:       const isRestoringFromTrash = targetBoard.deletedAt !== null
194:       if (isRestoringFromTrash) {
195:         await assertOrganizationWithinActiveBoardLimit(tx, organizationId)
196:       }
197: 
198:       const updateResult = await tx.workspace.updateMany({
199:         where: {
200:           id: targetBoard.id,
201:           organizationId,
202:           deletedAt: targetBoard.deletedAt,
203:         },
204:         data: {
205:           deletedAt: isRestoringFromTrash ? null : new Date(),
206:         },
207:       })
208: 
209:       if (updateResult.count === 0) {
210:         throw new WorkspaceBoardActionError(
211:           "Board state changed concurrently. Refresh and try again."
212:         )
213:       }
214: 
215:       return { isTrashed: !isRestoringFromTrash }
216:     })
217: 
218:     revalidatePath(WORKSPACE_ROOT_PATH)
219:     return updatedState
220:   })
221: }
222: 
223: export async function permanentlyDeleteTrashedBoardAction(
224:   boardId: string
225: ): Promise<ServerActionResult> {
226:   return executeAuthorizedBoardAction(async () => {
227:     assertFeatureEnabled("trashBoards")
228:     const { organizationId } = await requireAuthenticatedOrganizationContext()
229:     const validatedBoardId = BOARD_ID_SCHEMA.parse(boardId)
230: 
231:     const trashedBoard = await prisma.workspace.findFirst({
232:       where: {
233:         id: validatedBoardId,
234:         organizationId,
235:         deletedAt: { not: null },
236:       },
237:       select: {
238:         id: true,
239:         workspaceFiles: {
240:           select: { fileId: true },
241:         },
242:       },
243:     })
244: 
245:     if (!trashedBoard) {
246:       throw new WorkspaceBoardActionError("Board not found in trash.")
247:     }
248: 
249:     const deletionResult = await prisma.workspace.deleteMany({
250:       where: {
251:         id: trashedBoard.id,
252:         organizationId,
253:         deletedAt: { not: null },
254:       },
255:     })
256: 
257:     if (deletionResult.count === 0) {
258:       throw new WorkspaceBoardActionError("Board not found in trash.")
259:     }
260: 
261:     const fileIdsToPurge = trashedBoard.workspaceFiles.map(
262:       (file) => file.fileId
263:     )
264:     if (fileIdsToPurge.length > 0) {
265:       after(async () => {
266:         try {
267:           await deleteWorkspaceAssetsFromCloudinary({
268:             organizationId,
269:             workspaceId: trashedBoard.id,
270:             fileIds: fileIdsToPurge,
271:             removeEmptyFolder: true,
272:           })
273:         } catch (error: unknown) {
274:           console.error(
275:             "[cloudinary] failed to purge deleted board assets",
276:             error
277:           )
278:         }
279:       })
280:     }
281: 
282:     revalidatePath(WORKSPACE_ROOT_PATH)
283:     return undefined
284:   })
285: }
```

## File: next.config.ts
```typescript
 1: import type { NextConfig } from "next"
 2: 
 3: import "@/env.config"
 4: 
 5: const nextConfig: NextConfig = {
 6:   experimental: {
 7:     optimizePackageImports: ["@hugeicons/core-free-icons", "@hugeicons/react"],
 8:   },
 9:   turbopack: {
10:     rules: {
11:       "*.css": {
12:         condition: {
13:           all: [{ not: "foreign" }, { not: { path: /\.module\.css$/ } }],
14:         },
15:         loaders: ["@tailwindcss/turbopack"],
16:         as: "*.css",
17:       },
18:     },
19:   },
20:   async headers() {
21:     return [
22:       {
23:         source: "/(.*)",
24:         headers: [
25:           {
26:             key: "X-Content-Type-Options",
27:             value: "nosniff",
28:           },
29:           {
30:             key: "Referrer-Policy",
31:             value: "strict-origin-when-cross-origin",
32:           },
33:         ],
34:       },
35:       {
36:         source: "/sw.js",
37:         headers: [
38:           {
39:             key: "Content-Type",
40:             value: "application/javascript; charset=utf-8",
41:           },
42:           {
43:             key: "Cache-Control",
44:             value: "no-cache, no-store, must-revalidate",
45:           },
46:           {
47:             key: "Content-Security-Policy",
48:             value: "default-src 'self'; script-src 'self'",
49:           },
50:         ],
51:       },
52:     ]
53:   },
54: }
55: 
56: export default nextConfig
```

## File: src/app/auth/page.tsx
```typescript
 1: import { redirect } from "next/navigation"
 2: 
 3: import { MaxWidthWrapper } from "@/components/max-width-wrapper"
 4: import { AuthContainer } from "@/features/auth/components/auth-container"
 5: import { SocialAuthButtons } from "@/features/auth/components/social-auth-buttons"
 6: import { sanitizeRelativeRedirectPath } from "@/features/auth/lib/redirect-path"
 7: import { getServerSession } from "@/features/auth/server/get-server-session"
 8: import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants"
 9: 
10: interface AuthPageProps {
11:   searchParams: Promise<{
12:     error?: string | string[]
13:     callbackURL?: string | string[]
14:   }>
15: }
16: 
17: function takeFirstQueryValue(
18:   value: string | string[] | undefined
19: ): string | undefined {
20:   return Array.isArray(value) ? value[0] : value
21: }
22: 
23: export default async function AuthPage({ searchParams }: AuthPageProps) {
24:   const [session, resolvedSearchParams] = await Promise.all([
25:     getServerSession(),
26:     searchParams,
27:   ])
28: 
29:   const safeCallbackURL = sanitizeRelativeRedirectPath(
30:     takeFirstQueryValue(resolvedSearchParams.callbackURL),
31:     WORKSPACE_ROOT_PATH
32:   )
33: 
34:   if (session) {
35:     redirect(safeCallbackURL)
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
47:   )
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
29:     "@t3-oss/env-nextjs": "^0.13.11",
30:     "axis-logger": "^1.0.0",
31:     "better-auth": "^1.7.27",
32:     "class-variance-authority": "^0.7.1",
33:     "cloudinary": "^2.11.0",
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
44:     "zod": "^4.6.7",
45:     "zustand": "^5.1.0"
46:   },
47:   "devDependencies": {
48:     "@biomejs/biome": "2.4.2",
49:     "@tailwindcss/turbopack": "4.3.3",
50:     "@types/cross-spawn": "^6.0.6",
51:     "@types/node": "^20",
52:     "@types/pg": "^8.23.1",
53:     "@types/react": "^19",
54:     "@types/react-dom": "^19",
55:     "cross-spawn": "^7.0.6",
56:     "esbuild": "^0.28.2",
57:     "prisma": "^7.10.1",
58:     "repomix": "^1.19.0",
59:     "tailwindcss": "4.3.3",
60:     "tsx": "^4.23.15",
61:     "typescript": "^5"
62:   },
63:   "packageManager": "pnpm@12.5.1"
64: }
```

## File: src/app/layout.tsx
```typescript
 1: import type { Metadata, Viewport } from "next"
 2: 
 3: import "@/styles/globals.css"
 4: 
 5: import { PwaRegistrar } from "@/components/pwa-registrar"
 6: import { fontVariables } from "@/lib/fonts"
 7: import { cn } from "@/lib/utils"
 8: 
 9: export const metadata: Metadata = {
10:   title: "Sketchspace",
11:   description: "A whiteboard with workspaces that sync across your devices.",
12:   icons: {
13:     icon: [
14:       { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
15:       { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
16:     ],
17:     apple: [
18:       { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
19:     ],
20:   },
21:   appleWebApp: {
22:     capable: true,
23:     statusBarStyle: "default",
24:     title: "SketchSpace",
25:   },
26: }
27: 
28: export const viewport: Viewport = {
29:   themeColor: "#FAF9F6",
30: }
31: 
32: export default function RootLayout({ children }: LayoutProps<"/">) {
33:   return (
34:     <html
35:       lang="en"
36:       suppressHydrationWarning
37:       className={cn("leading-normal font-normal antialiased", fontVariables)}
38:     >
39:       <body>
40:         {children}
41:         <PwaRegistrar />
42:       </body>
43:     </html>
44:   )
45: }
```
