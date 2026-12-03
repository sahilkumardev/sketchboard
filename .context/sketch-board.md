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
  schema.prisma
scripts/
  clean-modules.mts
  fix-and-clean.mts
src/
  app/
    (root)/
      page.tsx
    error.tsx
    favicon.ico
    global-error.tsx
    layout.tsx
    loading.tsx
    not-found.tsx
  components/
    ui/
      icon.tsx
      loader.tsx
    logo.tsx
  lib/
    database.ts
    fonts.ts
    utils.ts
  styles/
    globals.css
  utils/
    app-constants.ts
.gitignore
.npmrc
biome.json
env.ts
next.config.ts
package.json
pnpm-workspace.yaml
prisma.config.ts
README.md
repomix.config.json
tsconfig.json
```

# Files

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
```

## File: src/app/(root)/page.tsx
```typescript
1: export default function Home() {
2:   return <div>Hello ji</div>;
3: }
```

## File: src/app/error.tsx
```typescript
 1: "use client";
 2: 
 3: import { useEffect } from "react";
 4: 
 5: type ErrorPageProps = {
 6:   error: Error & { digest?: string };
 7:   reset: () => void;
 8: };
 9: 
10: export default function ErrorPage({ error, reset }: ErrorPageProps) {
11:   useEffect(() => {
12:     console.error(error);
13:   }, [error]);
14: 
15:   return (
16:     <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
17:       <h1 className="font-semibold text-2xl">Something went wrong</h1>
18:       <p className="max-w-md text-muted-foreground text-sm">
19:         An unexpected error occurred. You can try again, and if it keeps
20:         happening, reload the page.
21:       </p>
22:       {error.digest ? (
23:         <code className="text-muted-foreground text-xs">
24:           Error ID: {error.digest}
25:         </code>
26:       ) : null}
27:       <button
28:         className="rounded-md bg-foreground px-4 py-2 text-background text-sm"
29:         onClick={reset}
30:         type="button"
31:       >
32:         Try again
33:       </button>
34:     </main>
35:   );
36: }
```

## File: src/app/global-error.tsx
```typescript
 1: "use client";
 2: 
 3: import "@/styles/globals.css";
 4: 
 5: type GlobalErrorProps = {
 6:   error: Error & { digest?: string };
 7:   reset: () => void;
 8: };
 9: 
10: export default function GlobalError({ error, reset }: GlobalErrorProps) {
11:   return (
12:     <html lang="en">
13:       <body className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-6 text-center text-foreground">
14:         <h1 className="font-semibold text-2xl">Application error</h1>
15:         <p className="max-w-md text-muted-foreground text-sm">
16:           A critical error stopped the app from loading.
17:         </p>
18:         {error.digest ? (
19:           <code className="text-muted-foreground text-xs">
20:             Error ID: {error.digest}
21:           </code>
22:         ) : null}
23:         <button
24:           className="rounded-md bg-foreground px-4 py-2 text-background text-sm"
25:           onClick={reset}
26:           type="button"
27:         >
28:           Reload
29:         </button>
30:       </body>
31:     </html>
32:   );
33: }
```

## File: src/components/ui/loader.tsx
```typescript
 1: import { cn } from "@/lib/utils";
 2: 
 3: export function Loader({ className, ...props }: React.ComponentProps<"svg">) {
 4:   return (
 5:     <svg
 6:       viewBox="0 0 100 100"
 7:       preserveAspectRatio="xMidYMid"
 8:       fill="none"
 9:       xmlns="http://www.w3.org/2000/svg"
10:       className={cn(className)}
11:       {...props}
12:     >
13:       <title>Loading...</title>
14:       <style>{`
15:         @keyframes loading-ui-infinity-dash {
16:           to {
17:             stroke-dashoffset: 256.58892822265625;
18:           }
19:         }
20:       `}</style>
21:       <path
22:         d="M24.3 30C11.4 30 5 43.3 5 50s6.4 20 19.3 20c19.3 0 32.1-40 51.4-40C88.6 30 95 43.3 95 50s-6.4 20-19.3 20C56.4 70 43.6 30 24.3 30z"
23:         stroke="currentColor"
24:         strokeWidth="10"
25:         strokeLinecap="round"
26:         strokeDasharray="205.271142578125 51.317785644531256"
27:         style={{
28:           transform: "scale(0.8)",
29:           transformOrigin: "50px 50px",
30:           animationName: "loading-ui-infinity-dash",
31:           animationDuration: "var(--duration, 2s)",
32:           animationTimingFunction: "linear",
33:           animationIterationCount: "infinite",
34:         }}
35:       />
36:     </svg>
37:   );
38: }
```

## File: src/lib/fonts.ts
```typescript
 1: import { Geist, Geist_Mono } from "next/font/google";
 2: 
 3: const geistSans = Geist({
 4:   variable: "--font-geist-sans",
 5:   subsets: ["latin"],
 6: });
 7: 
 8: const geistMono = Geist_Mono({
 9:   variable: "--font-geist-mono",
10:   subsets: ["latin"],
11: });
12: 
13: export { geistSans, geistMono };
```

## File: src/lib/utils.ts
```typescript
1: export { cn } from "cn";
```

## File: .npmrc
```
1: save-exact=true
```

## File: env.ts
```typescript
 1: import { createEnv } from "@t3-oss/env-nextjs";
 2: import { z } from "zod";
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
27:       .default("sketchboard"),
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
50: });
```

## File: repomix.config.json
```json
 1: {
 2:   "$schema": "https://repomix.com/schemas/latest/schema.json",
 3:   "output": {
 4:     "filePath": ".context/sketch-board.md",
 5:     "style": "markdown",
 6:     "filePathStyle": "target-relative",
 7:     "fileSummary": true,
 8:     "directoryStructure": true,
 9:     "files": true,
10:     "removeComments": false,
11:     "showLineNumbers": true
12:   },
13:   "ignore": {
14:     "patterns": [
15:       ".context/**",
16:       "dump/**",
17:       "docs/**",
18:       "todo.md"
19:     ]
20:   },
21:   "security": {
22:     "enableSecurityCheck": true
23:   },
24:   "tokenCount": {
25:     "encoding": "o200k_base"
26:   }
27: }
```

## File: scripts/clean-modules.mts
```typescript
  1: import { readdir, rm } from "node:fs/promises";
  2: import path from "node:path";
  3: import process from "node:process";
  4: 
  5: import { createLogger } from "axis-logger";
  6: import {
  7:   formatDuration,
  8:   getErrorMessage,
  9:   hasErrorCode,
 10: } from "axis-logger/utils";
 11: 
 12: const ROOT_DIR = path.resolve(import.meta.dirname, "..");
 13: const MODULE_DIR = "node_modules";
 14: const SKIP_DIRS = new Set([".git", "context"]);
 15: const ARTIFACT_DIRS = new Set([".turbo", "dist", ".next", "out", "coverage"]);
 16: 
 17: const log = createLogger({ name: "clean" });
 18: 
 19: function toRelativePosix(targetPath: string): string {
 20:   return path.relative(ROOT_DIR, targetPath).replaceAll("\\", "/");
 21: }
 22: 
 23: async function collectTargets(
 24:   dir: string,
 25:   includeModules: boolean,
 26:   targets: string[],
 27: ): Promise<void> {
 28:   const entries = await readdir(dir, { withFileTypes: true });
 29: 
 30:   for (const entry of entries) {
 31:     const fullPath = path.join(dir, entry.name);
 32: 
 33:     if (entry.isDirectory()) {
 34:       if (SKIP_DIRS.has(entry.name)) {
 35:         continue;
 36:       }
 37: 
 38:       if (
 39:         ARTIFACT_DIRS.has(entry.name) ||
 40:         (includeModules && entry.name === MODULE_DIR)
 41:       ) {
 42:         targets.push(fullPath);
 43:         continue;
 44:       }
 45: 
 46:       if (entry.name === MODULE_DIR) {
 47:         continue;
 48:       }
 49: 
 50:       await collectTargets(fullPath, includeModules, targets);
 51:       continue;
 52:     }
 53: 
 54:     if (entry.isFile() && entry.name.endsWith(".tsbuildinfo")) {
 55:       targets.push(fullPath);
 56:     }
 57:   }
 58: }
 59: 
 60: async function main(): Promise<void> {
 61:   const start = performance.now();
 62:   const dryRun = process.argv.includes("--dry-run");
 63:   const keepModules = process.argv.includes("--keep-modules");
 64:   const includeModules = !keepModules;
 65: 
 66:   const targets: string[] = [];
 67:   await collectTargets(ROOT_DIR, includeModules, targets);
 68: 
 69:   if (targets.length === 0) {
 70:     log.info("Workspace is already clean");
 71:     return;
 72:   }
 73: 
 74:   // Delete deeper workspace folders first and root node_modules last.
 75:   const rootNodeModules = path.join(ROOT_DIR, MODULE_DIR);
 76:   targets.sort((a, b) => {
 77:     if (a === rootNodeModules) {
 78:       return 1;
 79:     }
 80:     if (b === rootNodeModules) {
 81:       return -1;
 82:     }
 83:     return b.length - a.length;
 84:   });
 85: 
 86:   if (dryRun) {
 87:     log.info({ count: targets.length }, "Dry run — paths matched for removal:");
 88:     for (const target of targets) {
 89:       log.info(`  - ${toRelativePosix(target)}`);
 90:     }
 91:     return;
 92:   }
 93: 
 94:   log.info({ count: targets.length }, "Cleaning workspace artifacts...");
 95: 
 96:   let removed = 0;
 97:   let failed = 0;
 98: 
 99:   for (const target of targets) {
100:     const relative = toRelativePosix(target);
101: 
102:     try {
103:       await rm(target, {
104:         recursive: true,
105:         force: true,
106:         maxRetries: 5,
107:         retryDelay: 200,
108:       });
109:       removed += 1;
110:       log.info(`Removed ${relative}`);
111:     } catch (error: unknown) {
112:       failed += 1;
113:       const locked =
114:         hasErrorCode(error, "EBUSY") || hasErrorCode(error, "EPERM");
115:       const hint = locked
116:         ? " (file locked — close active terminals/IDEs and retry)"
117:         : "";
118:       log.warn(
119:         { target: relative },
120:         `Skipped ${relative}: ${getErrorMessage(error)}${hint}`,
121:       );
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
133:       : "Workspace clean finished with warnings",
134:   );
135: 
136:   if (failed > 0) {
137:     process.exitCode = 1;
138:   }
139: }
140: 
141: main().catch((error: unknown) => {
142:   log.error({ err: error }, `Clean failed: ${getErrorMessage(error)}`);
143:   process.exitCode = 1;
144: });
```

## File: scripts/fix-and-clean.mts
```typescript
 1: import path from "node:path";
 2: import process from "node:process";
 3: 
 4: import { createLogger } from "axis-logger";
 5: import { formatDuration, getErrorMessage } from "axis-logger/utils";
 6: import { spawn } from "cross-spawn";
 7: 
 8: interface MaintenanceTask {
 9:   label: string;
10:   command: string;
11:   args: string[];
12: }
13: 
14: const ROOT_DIR = path.resolve(import.meta.dirname, "..");
15: const log = createLogger({ name: "check-all" });
16: 
17: function runCommand(command: string, args: string[]): Promise<void> {
18:   return new Promise((resolve, reject) => {
19:     const child = spawn(command, args, {
20:       cwd: ROOT_DIR,
21:       stdio: "inherit",
22:     });
23: 
24:     child.on("error", (error) => {
25:       reject(error);
26:     });
27: 
28:     child.on("close", (code, signal) => {
29:       if (code === 0) {
30:         resolve();
31:         return;
32:       }
33: 
34:       const reason = signal
35:         ? `terminated by signal ${signal}`
36:         : `exited with code ${code ?? "unknown"}`;
37:       reject(new Error(`Command "${command} ${args.join(" ")}" ${reason}`));
38:     });
39:   });
40: }
41: 
42: async function main(): Promise<void> {
43:   const totalStart = performance.now();
44:   const includeDocs = process.argv.includes("--docs");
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
57:   ];
58: 
59:   if (includeDocs) {
60:     tasks.push({
61:       label: "Repomix context sync",
62:       command: "pnpm",
63:       args: ["g:docs"],
64:     });
65:   }
66: 
67:   log.info({ steps: tasks.length }, "Running repository checks...");
68: 
69:   for (const task of tasks) {
70:     const stepStart = performance.now();
71:     log.info(`Starting: ${task.label}`);
72: 
73:     await runCommand(task.command, task.args);
74: 
75:     log.info(
76:       { duration: formatDuration(performance.now() - stepStart) },
77:       `Passed: ${task.label}`,
78:     );
79:   }
80: 
81:   log.info(
82:     { duration: formatDuration(performance.now() - totalStart) },
83:     "All repository checks passed",
84:   );
85: }
86: 
87: main().catch((error: unknown) => {
88:   log.error({ err: error }, `Check failed: ${getErrorMessage(error)}`);
89:   process.exitCode = 1;
90: });
```

## File: src/app/loading.tsx
```typescript
1: import { Loop as Loader } from "loading-dev";
2: 
3: export default function Loading() {
4:   return (
5:     <main className="flex min-h-svh items-center justify-center">
6:       <Loader />
7:     </main>
8:   );
9: }
```

## File: src/app/not-found.tsx
```typescript
 1: import { ArrowLeft01Icon, Compass01Icon } from "@hugeicons/core-free-icons";
 2: import Link from "next/link";
 3: 
 4: import { Icon } from "@/components/ui/icon";
 5: import { BOARDS_ROOT_PATH } from "@/utils/app-constants";
 6: 
 7: export default function NotFound() {
 8:   return (
 9:     <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background p-6 text-foreground">
10:       <div
11:         aria-hidden="true"
12:         className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[20px_20px] mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]"
13:       />
14: 
15:       <section className="relative w-full max-w-md animate-fade-up border border-border bg-card motion-reduce:animate-none">
16:         <header className="flex items-center justify-between border-b border-border px-5 py-3">
17:           <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
18:             <Icon icon={Compass01Icon} size={14} strokeWidth={1.75} />
19:             Not found
20:           </span>
21:           <span className="font-mono text-xs text-muted-foreground">404</span>
22:         </header>
23: 
24:         <div className="px-5 py-8">
25:           <h1 className="text-lg font-semibold tracking-tight">
26:             Board or page not found
27:           </h1>
28:           <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
29:             This link may have been moved, deleted, or belongs to a workspace
30:             you do not have access to.
31:           </p>
32:         </div>
33: 
34:         <footer className="flex flex-wrap items-center gap-2 border-t border-border bg-paper px-5 py-4">
35:           <Link
36:             href="/"
37:             className="group inline-flex items-center gap-1.5 bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:border-foreground"
38:           >
39:             <Icon
40:               icon={ArrowLeft01Icon}
41:               size={14}
42:               strokeWidth={2}
43:               className="transition-transform group-hover:-translate-x-0.5"
44:             />
45:             Open Scratchpad
46:           </Link>
47:           <Link
48:             href={BOARDS_ROOT_PATH}
49:             className="inline-flex items-center border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
50:           >
51:             Boards
52:           </Link>
53:         </footer>
54:       </section>
55:     </main>
56:   );
57: }
```

## File: src/components/logo.tsx
```typescript
 1: import { cva, type VariantProps } from "class-variance-authority";
 2: import Link from "next/link";
 3: import type { ComponentProps } from "react";
 4: 
 5: import { cn } from "@/lib/utils";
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
18: });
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
31: });
32: 
33: type LogoProps = ComponentProps<"div"> &
34:   VariantProps<typeof logoVariants> &
35:   VariantProps<typeof iconWrapperVariants> & {
36:     hideIcon?: boolean;
37:     href?: string;
38:   };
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
80:   );
81: }
```

## File: src/utils/app-constants.ts
```typescript
1: import { env } from "@env";
2: 
3: export const APP_URL = env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
4: 
5: export const IS_PRODUCTION = env.NODE_ENV === "production";
6: 
7: export const BOARDS_ROOT_PATH = "/boards";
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

## File: prisma.config.ts
```typescript
 1: import "dotenv/config";
 2: 
 3: import { defineConfig } from "prisma/config";
 4: 
 5: export default defineConfig({
 6:   schema: "prisma/schema.prisma",
 7:   migrations: {
 8:     path: "prisma/migrations",
 9:   },
10:   datasource: {
11:     url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
12:   },
13: });
```

## File: src/components/ui/icon.tsx
```typescript
 1: import { HugeiconsIcon } from "@hugeicons/react";
 2: import type * as React from "react";
 3: 
 4: export type IconType = React.ComponentProps<typeof HugeiconsIcon>["icon"];
 5: 
 6: type IconProps = Omit<React.ComponentProps<typeof HugeiconsIcon>, "icon"> & {
 7:   icon: IconType;
 8: };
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
19:   );
20: }
```

## File: src/lib/database.ts
```typescript
 1: import { env } from "@env";
 2: import { PrismaPg } from "@prisma/adapter-pg";
 3: import { PrismaClient } from "@/generated/client";
 4: import { IS_PRODUCTION } from "@/utils/app-constants";
 5: 
 6: declare global {
 7:   var sketchboardPrismaClient: PrismaClient | undefined;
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
18: export const database =
19:   globalThis.sketchboardPrismaClient ?? createPrismaClient();
20: 
21: if (!IS_PRODUCTION) {
22:   globalThis.sketchboardPrismaClient = database;
23: }
```

## File: src/styles/globals.css
```css
 1: @import "tailwindcss";
 2: 
 3: :root {
 4:   --background: #ffffff;
 5:   --foreground: #171717;
 6:   --muted-foreground: #737373;
 7: }
 8: 
 9: @media (prefers-color-scheme: dark) {
10:   :root {
11:     --background: #0a0a0a;
12:     --foreground: #ededed;
13:     --muted-foreground: #a3a3a3;
14:   }
15: }
16: 
17: @theme inline {
18:   --color-background: var(--background);
19:   --color-foreground: var(--foreground);
20:   --color-muted-foreground: var(--muted-foreground);
21:   --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
22:   --font-mono: var(--font-geist-mono), ui-monospace, monospace;
23: }
24: 
25: body {
26:   background: var(--background);
27:   color: var(--foreground);
28: }
29: 
30: @theme {
31:   --animate-fade-up: fade-up 0.4s ease-out both;
32: 
33:   @keyframes fade-up {
34:     from {
35:       opacity: 0;
36:       transform: translateY(6px);
37:     }
38: 
39:     to {
40:       opacity: 1;
41:       transform: none;
42:     }
43:   }
44: }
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
10:     "includes": ["**", "!node_modules", "!.next", "!dist", "!build"]
11:   },
12:   "formatter": {
13:     "enabled": true,
14:     "indentStyle": "space",
15:     "indentWidth": 2
16:   },
17:   "css": {
18:     "parser": {
19:       "tailwindDirectives": true
20:     }
21:   },
22:   "linter": {
23:     "enabled": true,
24:     "rules": {
25:       "recommended": true
26:     },
27:     "domains": {
28:       "next": "recommended",
29:       "react": "recommended"
30:     }
31:   },
32:   "assist": {
33:     "actions": {
34:       "source": {
35:         "organizeImports": "on"
36:       }
37:     }
38:   }
39: }
```

## File: next.config.ts
```typescript
 1: import type { NextConfig } from "next";
 2: 
 3: import "@env";
 4: 
 5: const nextConfig: NextConfig = {
 6:   /* config options here */
 7:   cacheComponents: true,
 8:   partialPrefetching: true,
 9:   reactCompiler: true,
10:   turbopack: {
11:     rules: {
12:       "*.css": {
13:         loaders: ["@tailwindcss/turbopack"],
14:         as: "*.css",
15:       },
16:     },
17:   },
18: };
19: 
20: export default nextConfig;
```

## File: pnpm-workspace.yaml
```yaml
1: allowBuilds:
2:   '@prisma/engines': true
3:   esbuild: true
4:   prisma: true
5:   sharp: false
6:   unrs-resolver: false
```

## File: README.md
```markdown
1: ## Getting Started SketchBoard
2: 
3: Check changes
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
 8:     "noEmit": true,
 9:     "esModuleInterop": true,
10:     "module": "esnext",
11:     "moduleResolution": "bundler",
12:     "resolveJsonModule": true,
13:     "isolatedModules": true,
14:     "jsx": "react-jsx",
15:     "incremental": true,
16:     "plugins": [
17:       {
18:         "name": "next"
19:       }
20:     ],
21:     "paths": {
22:       "@/*": ["./src/*"],
23:       "@env": ["./env.ts"]
24:     }
25:   },
26:   "include": [
27:     "next-env.d.ts",
28:     "**/*.ts",
29:     "**/*.tsx",
30:     ".next/types/**/*.ts",
31:     ".next/dev/types/**/*.ts",
32:     "**/*.mts"
33:   ],
34:   "exclude": ["node_modules", ".next", "dump"]
35: }
```

## File: src/app/layout.tsx
```typescript
 1: import type { Metadata } from "next";
 2: import "@/styles/globals.css";
 3: import { geistMono, geistSans } from "@/lib/fonts";
 4: import { cn } from "@/lib/utils";
 5: 
 6: export const metadata: Metadata = {
 7:   title: "Create Next App",
 8:   description: "Generated by create next app",
 9: };
10: 
11: export default function RootLayout({ children }: LayoutProps<"/">) {
12:   return (
13:     <html
14:       lang="en"
15:       className={cn("antialiased", geistSans.variable, geistMono.variable)}
16:     >
17:       <body>{children}</body>
18:     </html>
19:   );
20: }
```

## File: package.json
```json
 1: {
 2:   "name": "sketchboard",
 3:   "version": "0.1.0",
 4:   "private": true,
 5:   "scripts": {
 6:     "preinstall": "npx only-allow pnpm",
 7:     "postinstall": "prisma generate",
 8:     "dev": "next dev",
 9:     "build": "next build",
10:     "start": "next start",
11:     "typecheck": "tsc --noEmit",
12:     "check": "biome check .",
13:     "check:fix": "biome check --write .",
14:     "lint": "biome lint .",
15:     "script:check:all": "tsx scripts/fix-and-clean.mts",
16:     "script:clean:modules": "tsx scripts/clean-modules.mts",
17:     "g:docs": "repomix",
18:     "db:migrate": "prisma migrate dev",
19:     "db:generate": "prisma generate"
20:   },
21:   "dependencies": {
22:     "@hugeicons/core-free-icons": "^4.4.0",
23:     "@hugeicons/react": "^1.1.10",
24:     "@prisma/adapter-pg": "7.10.1",
25:     "@t3-oss/env-nextjs": "0.13.11",
26:     "axis-logger": "1.0.0",
27:     "class-variance-authority": "^0.7.1",
28:     "cn": "^0.5.2",
29:     "dotenv": "18.0.10",
30:     "loading-dev": "^0.3.8",
31:     "next": "16.4.6",
32:     "react": "19.3.0",
33:     "react-dom": "19.3.0",
34:     "zod": "4.6.7"
35:   },
36:   "devDependencies": {
37:     "@biomejs/biome": "2.4.2",
38:     "@tailwindcss/turbopack": "4.3.3",
39:     "@types/cross-spawn": "6.0.6",
40:     "@types/node": "20",
41:     "@types/react": "19",
42:     "@types/react-dom": "19",
43:     "babel-plugin-react-compiler": "1.0.0",
44:     "cross-spawn": "8.0.0",
45:     "prisma": "7.10.1",
46:     "repomix": "1.19.0",
47:     "tailwindcss": "4.3.3",
48:     "tsx": "^4.23.15",
49:     "typescript": "5"
50:   },
51:   "packageManager": "pnpm@12.5.1"
52: }
```
