This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.
The content has been processed where line numbers have been added.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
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
- Files matching these patterns are excluded: .agents/**, .claude/**, .context/**, dump/**, docs/**, todo.md, skills-lock.json
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Line numbers have been added to the beginning of each line
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
prisma/
  schema.prisma
public/
  assets/
    auth.avif
  icons/
    apple-touch-icon.png
    badge-72x72.png
    icon-192x192.png
    icon-512x512.png
    icon-maskable-192x192.png
    icon-maskable-512x512.png
scripts/
  clean-modules.mts
  fix-and-clean.mts
src/
  app/
    (root)/
      page.tsx
    api/
      auth/
        [...all]/
          route.ts
    auth/
      page.tsx
    offline/
      page.tsx
    privacy/
      page.tsx
    error.tsx
    favicon.ico
    global-error.tsx
    layout.tsx
    loading.tsx
    manifest.ts
    not-found.tsx
  components/
    ui/
      button.tsx
      icon.tsx
      logo.tsx
      status.tsx
    home-auth-card.tsx
    max-width-wrapper.tsx
    offline-page-view.tsx
    privacy-page-view.tsx
    theme-switcher.tsx
  features/
    auth/
      components/
        auth-layout.tsx
        auth-panel.tsx
        sign-out-button.tsx
      lib/
        auth-client.ts
        auth.ts
        get-server-session.ts
        providers.ts
        use-client-session.ts
    pwa/
      components/
        offline-banner.tsx
        offline-loading-description.tsx
        pwa-install-prompt.tsx
        pwa-provider.tsx
        pwa-status-card.tsx
        pwa-update-banner.tsx
      lib/
        constants.ts
        headers.ts
        manifest.ts
        push.ts
        service-worker.ts
        use-pwa.ts
  lib/
    database.ts
    fonts.ts
    utils.ts
  providers/
    query-provider.tsx
    theme-provider-wrapper.tsx
  styles/
    globals.css
  utils/
    app-constants.ts
.gitignore
.npmrc
AGENTS.md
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

## File: src/app/privacy/page.tsx
```typescript
 1: import type { Metadata } from "next";
 2: 
 3: import { PrivacyPageView } from "@/components/privacy-page-view";
 4: 
 5: export const metadata: Metadata = {
 6:   title: "Privacy Policy",
 7:   description:
 8:     "How SketchBoard handles OAuth authentication, session cookies, uploaded assets, and offline caching.",
 9: };
10: 
11: export default function PrivacyPage() {
12:   return <PrivacyPageView />;
13: }
```

## File: src/app/manifest.ts
```typescript
1: import type { MetadataRoute } from "next";
2: 
3: import { getPwaManifest } from "@/pwa/lib/manifest";
4: 
5: export default function manifest(): MetadataRoute.Manifest {
6:   return getPwaManifest();
7: }
```

## File: src/components/offline-page-view.tsx
```typescript
 1: "use client";
 2: 
 3: import {
 4:   ArrowLeft02Icon,
 5:   RefreshIcon,
 6:   WifiConnected01Icon,
 7:   WifiDisconnected01Icon,
 8: } from "@hugeicons/core-free-icons";
 9: import Link from "next/link";
10: import { useOffline } from "next/offline";
11: import * as React from "react";
12: 
13: import { Icon } from "@/components/ui/icon";
14: import {
15:   Status,
16:   StatusActions,
17:   StatusButton,
18:   StatusContent,
19:   StatusDescription,
20:   StatusDots,
21:   StatusHighlight,
22:   StatusMeta,
23:   StatusPrefix,
24:   StatusTitle,
25:   StatusVisual,
26:   statusActionClass,
27: } from "@/components/ui/status";
28: 
29: export function OfflinePageView() {
30:   const isOffline = useOffline();
31:   const sawOfflineRef = React.useRef(false);
32: 
33:   React.useEffect(() => {
34:     if (isOffline) {
35:       sawOfflineRef.current = true;
36:       return;
37:     }
38: 
39:     if (sawOfflineRef.current && window.location.pathname !== "/offline") {
40:       window.location.reload();
41:     }
42:   }, [isOffline]);
43: 
44:   return (
45:     <Status>
46:       <StatusDots />
47: 
48:       <StatusContent>
49:         <StatusVisual>
50:           <span className="inline-flex size-24 items-center justify-center rounded-3xl border border-border bg-card shadow-xs sm:size-28">
51:             <Icon
52:               icon={isOffline ? WifiDisconnected01Icon : WifiConnected01Icon}
53:               size={48}
54:               strokeWidth={2}
55:               className={isOffline ? "text-accent" : "text-foreground"}
56:             />
57:           </span>
58:         </StatusVisual>
59: 
60:         <StatusTitle>
61:           <StatusPrefix>{isOffline ? "You’re" : "Back"}</StatusPrefix>{" "}
62:           <StatusHighlight>{isOffline ? "offline" : "online"}</StatusHighlight>
63:         </StatusTitle>
64: 
65:         <StatusDescription>
66:           {isOffline
67:             ? "SketchBoard can’t reach the network right now. Your workspace will reconnect automatically as soon as your connection returns."
68:             : "Your connection is active. Return to your workspace or reload the current page."}
69:         </StatusDescription>
70: 
71:         <StatusMeta>
72:           {isOffline ? "Waiting for network connectivity…" : "Connection ready"}
73:         </StatusMeta>
74: 
75:         <StatusActions>
76:           <StatusButton
77:             variant="primary"
78:             className="gap-2"
79:             onClick={() => window.location.reload()}
80:           >
81:             <Icon icon={RefreshIcon} size={18} strokeWidth={2} />
82:             <span>Try again</span>
83:           </StatusButton>
84:           <Link href="/" className={statusActionClass("secondary", "gap-2")}>
85:             <Icon icon={ArrowLeft02Icon} size={18} strokeWidth={2} />
86:             <span>Back to workspace</span>
87:           </Link>
88:         </StatusActions>
89:       </StatusContent>
90:     </Status>
91:   );
92: }
```

## File: src/components/privacy-page-view.tsx
```typescript
  1: import {
  2:   ArrowLeft02Icon,
  3:   CookieIcon,
  4:   Database01Icon,
  5:   HardDriveIcon,
  6:   LockPasswordIcon,
  7:   Shield01Icon,
  8: } from "@hugeicons/core-free-icons";
  9: import Link from "next/link";
 10: import type { CSSProperties } from "react";
 11: 
 12: import { buttonVariants } from "@/components/ui/button";
 13: import { Icon, type IconType } from "@/components/ui/icon";
 14: import { Logo } from "@/components/ui/logo";
 15: 
 16: const HEADER_DOTS_STYLE: CSSProperties = {
 17:   backgroundImage:
 18:     "radial-gradient(circle, currentColor 1.25px, transparent 1.25px)",
 19:   backgroundSize: "24px 24px",
 20:   maskImage:
 21:     "linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.5) 55%, transparent 100%)",
 22:   WebkitMaskImage:
 23:     "linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.5) 55%, transparent 100%)",
 24: };
 25: 
 26: interface HighlightItem {
 27:   id: string;
 28:   label: string;
 29:   value: string;
 30:   detail: string;
 31:   icon: IconType;
 32: }
 33: 
 34: const PRIVACY_HIGHLIGHTS: HighlightItem[] = [
 35:   {
 36:     id: "auth",
 37:     label: "Authentication",
 38:     value: "OAuth only",
 39:     detail: "Sign in with GitHub or Google — no SketchBoard passwords stored.",
 40:     icon: LockPasswordIcon,
 41:   },
 42:   {
 43:     id: "cookies",
 44:     label: "Cookies",
 45:     value: "Essential only",
 46:     detail: "HttpOnly session cookies only; zero ad or behavioral trackers.",
 47:     icon: CookieIcon,
 48:   },
 49:   {
 50:     id: "database",
 51:     label: "OAuth tokens",
 52:     value: "Encrypted at rest",
 53:     detail: "Stored in PostgreSQL with Better Auth token encryption enabled.",
 54:     icon: Database01Icon,
 55:   },
 56:   {
 57:     id: "offline",
 58:     label: "Offline storage",
 59:     value: "On your device",
 60:     detail: "Service worker caches the app shell and icons; clearable anytime.",
 61:     icon: HardDriveIcon,
 62:   },
 63: ];
 64: 
 65: interface TocItem {
 66:   id: string;
 67:   label: string;
 68: }
 69: 
 70: const TOC_ITEMS: TocItem[] = [
 71:   { id: "overview", label: "1. Overview" },
 72:   { id: "data-collected", label: "2. Information we collect" },
 73:   { id: "cookies-storage", label: "3. Cookies & offline cache" },
 74:   { id: "protection", label: "4. How we protect data" },
 75:   { id: "controls", label: "5. Your controls" },
 76:   { id: "updates", label: "6. Policy updates" },
 77: ];
 78: 
 79: interface StorageRow {
 80:   mechanism: string;
 81:   purpose: string;
 82:   scope: string;
 83:   control: string;
 84: }
 85: 
 86: const STORAGE_ROWS: StorageRow[] = [
 87:   {
 88:     mechanism: "Session cookie (HttpOnly)",
 89:     purpose: "Keeps your signed-in session active and protects requests.",
 90:     scope: "Essential · compact 5 min cookie cache + session expiry",
 91:     control: "Sign out or clear site cookies",
 92:   },
 93:   {
 94:     mechanism: "Theme preference",
 95:     purpose: "Remembers light, dark, or system appearance without flashing.",
 96:     scope: "Local browser storage only",
 97:     control: "Toggle with Alt+Shift+D or clear site data",
 98:   },
 99:   {
100:     mechanism: "Service worker cache",
101:     purpose: "Stores icons, static assets, and the /offline fallback page.",
102:     scope: "Local cache (sketchboard-shell-v1, sketchboard-assets-v1)",
103:     control: "Use Reset offline cache or browser storage settings",
104:   },
105:   {
106:     mechanism: "Connectivity HEAD check",
107:     purpose: "Detects reconnection while offline so pending navigations retry.",
108:     scope: "Same-origin request only; stops when online",
109:     control: "Automatic while /offline or offline state is active",
110:   },
111: ];
112: 
113: export function PrivacyPageView() {
114:   return (
115:     <div className="relative min-h-dvh bg-background text-foreground">
116:       <a
117:         href="#privacy-title"
118:         className="sr-only focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-2 focus:outline-offset-2 focus:outline-foreground"
119:       >
120:         Skip to privacy policy
121:       </a>
122: 
123:       <div className="relative">
124:         <div
125:           aria-hidden="true"
126:           style={HEADER_DOTS_STYLE}
127:           className="pointer-events-none absolute inset-x-0 top-0 h-80 text-border-strong/40"
128:         />
129: 
130:         <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-5">
131:           <Logo variant="boxed" size="sm" />
132: 
133:           <div className="flex items-center gap-2.5">
134:             <Link
135:               href="/offline"
136:               className={buttonVariants({ variant: "ghost", size: "sm" })}
137:             >
138:               Offline status
139:             </Link>
140:             <Link
141:               href="/"
142:               className={buttonVariants({ variant: "secondary", size: "sm" })}
143:             >
144:               <Icon icon={ArrowLeft02Icon} size={16} strokeWidth={2} />
145:               <span>Workspace</span>
146:             </Link>
147:           </div>
148:         </header>
149:       </div>
150: 
151:       <main id="privacy-content" className="relative z-10">
152:         <div className="border-b border-border">
153:           <section
154:             aria-labelledby="privacy-title"
155:             className="mx-auto w-full max-w-5xl px-6 pt-8 pb-12 sm:pt-12 sm:pb-14"
156:           >
157:             <div className="status-enter inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
158:               <Icon
159:                 icon={Shield01Icon}
160:                 size={14}
161:                 strokeWidth={2}
162:                 className="text-accent"
163:               />
164:               <span>Privacy &amp; data practices</span>
165:               <span aria-hidden="true">·</span>
166:               <time dateTime="2026-12-04" className="font-mono tabular-nums">
167:                 Updated Dec 4, 2026
168:               </time>
169:             </div>
170: 
171:             <h1
172:               id="privacy-title"
173:               tabIndex={-1}
174:               className="status-enter [animation-delay:80ms] mt-5 max-w-2xl text-balance text-3xl font-bold tracking-tight text-foreground outline-none sm:text-4xl"
175:             >
176:               Your boards stay yours.{" "}
177:               <span className="font-normal italic text-accent">
178:                 Minimal data, clear boundaries.
179:               </span>
180:             </h1>
181: 
182:             <p className="status-enter [animation-delay:160ms] mt-4 max-w-[65ch] text-pretty text-base leading-relaxed text-muted-foreground">
183:               SketchBoard is an infinite-canvas workspace for diagrams,
184:               architecture, and rough ideas. This page explains the exact
185:               account, session, media, and offline data SketchBoard
186:               handles—without legal filler or hidden tracking.
187:             </p>
188: 
189:             <dl className="status-enter [animation-delay:240ms] mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
190:               {PRIVACY_HIGHLIGHTS.map((item) => (
191:                 <div
192:                   key={item.id}
193:                   className="min-w-0 rounded-2xl border border-border bg-card p-4"
194:                 >
195:                   <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
196:                     <Icon
197:                       icon={item.icon}
198:                       size={15}
199:                       strokeWidth={2}
200:                       className="shrink-0 text-accent"
201:                     />
202:                     <span>{item.label}</span>
203:                   </dt>
204:                   <dd className="mt-2 text-sm font-semibold tracking-tight text-foreground">
205:                     {item.value}
206:                   </dd>
207:                   <dd className="mt-1 text-pretty text-xs leading-relaxed text-muted-foreground">
208:                     {item.detail}
209:                   </dd>
210:                 </div>
211:               ))}
212:             </dl>
213:           </section>
214:         </div>
215: 
216:         <div className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
217:           <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-12">
218:             <aside className="min-w-0 lg:sticky lg:top-8 lg:self-start">
219:               <nav aria-label="On this page" className="space-y-3">
220:                 <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
221:                   On this page
222:                 </p>
223:                 <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
224:                   {TOC_ITEMS.map((item) => (
225:                     <li key={item.id}>
226:                       <a
227:                         href={`#${item.id}`}
228:                         className="inline-flex min-h-9 items-center rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:bg-paper hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground lg:w-full lg:border-transparent lg:bg-transparent lg:px-2.5 lg:text-sm"
229:                       >
230:                         {item.label}
231:                       </a>
232:                     </li>
233:                   ))}
234:                 </ul>
235:               </nav>
236:             </aside>
237: 
238:             <article className="min-w-0 max-w-[65ch] space-y-12 text-base leading-relaxed text-foreground">
239:               <section id="overview" className="scroll-mt-24 space-y-4">
240:                 <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
241:                   1. Overview
242:                 </h2>
243:                 <p className="text-pretty text-muted-foreground">
244:                   SketchBoard collects only the information needed to
245:                   authenticate your account, maintain active sessions, manage
246:                   shared organizations, store uploaded assets, and keep the app
247:                   reliable when your network drops.
248:                 </p>
249:                 <p className="text-pretty text-muted-foreground">
250:                   We do not run third-party advertising pixels, sell user
251:                   records, or share your workspace profile with data brokers.
252:                 </p>
253:               </section>
254: 
255:               <section
256:                 id="data-collected"
257:                 className="scroll-mt-24 space-y-5 border-t border-border pt-10"
258:               >
259:                 <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
260:                   2. Information we collect
261:                 </h2>
262: 
263:                 <div className="space-y-3">
264:                   <h3 className="text-base font-semibold tracking-tight text-foreground">
265:                     Account &amp; OAuth profile
266:                   </h3>
267:                   <p className="text-pretty text-muted-foreground">
268:                     Sign-in runs exclusively through Google or GitHub OAuth
269:                     (email-and-password sign-in is disabled). When you sign in,
270:                     your provider shares basic profile fields stored in our
271:                     PostgreSQL database:
272:                   </p>
273:                   <ul className="list-disc space-y-2 ps-5 text-pretty text-muted-foreground marker:text-accent">
274:                     <li>
275:                       Account identifier, display name, email address, email
276:                       verification status, and optional avatar image URL.
277:                     </li>
278:                     <li>
279:                       OAuth provider link and encrypted access/refresh tokens so
280:                       your session can be verified securely.
281:                     </li>
282:                   </ul>
283:                 </div>
284: 
285:                 <div className="space-y-3">
286:                   <h3 className="text-base font-semibold tracking-tight text-foreground">
287:                     Session &amp; security records
288:                   </h3>
289:                   <p className="text-pretty text-muted-foreground">
290:                     Active sessions record a session token, expiration
291:                     timestamp, active organization ID, and request metadata such
292:                     as IP address and browser user agent to support session
293:                     auditing and rate limiting.
294:                   </p>
295:                 </div>
296: 
297:                 <div className="space-y-3">
298:                   <h3 className="text-base font-semibold tracking-tight text-foreground">
299:                     Organizations &amp; uploaded assets
300:                   </h3>
301:                   <p className="text-pretty text-muted-foreground">
302:                     When you collaborate in an organization, SketchBoard stores
303:                     organization names, slugs, member roles, and pending email
304:                     invitations. Media assets uploaded through the workspace are
305:                     stored in SketchBoard’s configured Cloudinary folder (
306:                     <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs text-foreground">
307:                       <bdi>sketchboard</bdi>
308:                     </code>
309:                     ).
310:                   </p>
311:                 </div>
312:               </section>
313: 
314:               <section
315:                 id="cookies-storage"
316:                 className="scroll-mt-24 space-y-5 border-t border-border pt-10"
317:               >
318:                 <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
319:                   3. Cookies, local storage &amp; offline cache
320:                 </h2>
321:                 <p className="text-pretty text-muted-foreground">
322:                   SketchBoard uses browser storage strictly for authentication,
323:                   appearance preferences, and Progressive Web App offline
324:                   recovery. Optional browser notifications remain off unless you
325:                   grant permission.
326:                 </p>
327: 
328:                 <div className="overflow-x-auto rounded-2xl border border-border bg-card">
329:                   <table className="w-full min-w-lg border-collapse text-start text-sm">
330:                     <caption className="sr-only">
331:                       Cookies and browser storage used by SketchBoard
332:                     </caption>
333:                     <thead>
334:                       <tr className="border-b border-border bg-paper text-xs font-medium text-muted-foreground">
335:                         <th scope="col" className="px-4 py-3 text-start">
336:                           Mechanism
337:                         </th>
338:                         <th scope="col" className="px-4 py-3 text-start">
339:                           Purpose
340:                         </th>
341:                         <th scope="col" className="px-4 py-3 text-start">
342:                           Scope &amp; retention
343:                         </th>
344:                         <th scope="col" className="px-4 py-3 text-start">
345:                           Your control
346:                         </th>
347:                       </tr>
348:                     </thead>
349:                     <tbody className="divide-y divide-border text-xs leading-relaxed">
350:                       {STORAGE_ROWS.map((row) => (
351:                         <tr key={row.mechanism} className="align-top">
352:                           <th
353:                             scope="row"
354:                             className="px-4 py-3.5 text-start font-semibold text-foreground"
355:                           >
356:                             {row.mechanism}
357:                           </th>
358:                           <td className="px-4 py-3.5 text-pretty text-muted-foreground">
359:                             {row.purpose}
360:                           </td>
361:                           <td className="px-4 py-3.5 text-pretty text-muted-foreground">
362:                             {row.scope}
363:                           </td>
364:                           <td className="px-4 py-3.5 text-pretty text-foreground">
365:                             {row.control}
366:                           </td>
367:                         </tr>
368:                       ))}
369:                     </tbody>
370:                   </table>
371:                 </div>
372:               </section>
373: 
374:               <section
375:                 id="protection"
376:                 className="scroll-mt-24 space-y-4 border-t border-border pt-10"
377:               >
378:                 <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
379:                   4. How we protect data
380:                 </h2>
381:                 <p className="text-pretty text-muted-foreground">
382:                   Authentication runs server-side with Better Auth using signed{" "}
383:                   <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs text-foreground">
384:                     HttpOnly
385:                   </code>{" "}
386:                   session cookies, OAuth tokens encrypted at rest, strict
387:                   trusted origin checks, and built-in rate limiting. External
388:                   profile images are loaded with{" "}
389:                   <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs text-foreground">
390:                     no-referrer
391:                   </code>{" "}
392:                   so third-party image hosts do not receive page referrer
393:                   details.
394:                 </p>
395:               </section>
396: 
397:               <section
398:                 id="controls"
399:                 className="scroll-mt-24 space-y-4 border-t border-border pt-10"
400:               >
401:                 <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
402:                   5. Your controls
403:                 </h2>
404:                 <ul className="list-disc space-y-2.5 ps-5 text-pretty text-muted-foreground marker:text-accent">
405:                   <li>
406:                     <strong className="font-semibold text-foreground">
407:                       End your session:
408:                     </strong>{" "}
409:                     Signing out immediately invalidates your active browser
410:                     session cookie.
411:                   </li>
412:                   <li>
413:                     <strong className="font-semibold text-foreground">
414:                       Revoke OAuth access:
415:                     </strong>{" "}
416:                     Remove SketchBoard anytime from your Google Account or
417:                     GitHub authorized applications settings.
418:                   </li>
419:                   <li>
420:                     <strong className="font-semibold text-foreground">
421:                       Clear offline cache:
422:                     </strong>{" "}
423:                     Refresh or wipe locally cached app-shell files from the{" "}
424:                     <Link
425:                       href="/offline"
426:                       className="font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
427:                     >
428:                       offline status page
429:                     </Link>{" "}
430:                     or your browser’s site storage controls.
431:                   </li>
432:                 </ul>
433:               </section>
434: 
435:               <section
436:                 id="updates"
437:                 className="scroll-mt-24 space-y-4 border-t border-border pt-10"
438:               >
439:                 <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
440:                   6. Policy updates
441:                 </h2>
442:                 <p className="text-pretty text-muted-foreground">
443:                   When SketchBoard adds new storage, analytics, or third-party
444:                   integrations, this document is updated alongside those changes
445:                   and marked with a new revision date at the top of the page.
446:                 </p>
447:               </section>
448:             </article>
449:           </div>
450:         </div>
451:       </main>
452: 
453:       <footer className="border-t border-border bg-card/50">
454:         <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
455:           <Logo hideIcon size="sm" />
456: 
457:           <nav aria-label="Footer links" className="flex flex-wrap gap-5">
458:             <Link
459:               href="/"
460:               className="underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
461:             >
462:               Workspace
463:             </Link>
464:             <Link
465:               href="/auth"
466:               className="underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
467:             >
468:               Sign in
469:             </Link>
470:             <Link
471:               href="/offline"
472:               className="underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
473:             >
474:               Offline status
475:             </Link>
476:           </nav>
477:         </div>
478:       </footer>
479:     </div>
480:   );
481: }
```

## File: src/features/auth/components/auth-layout.tsx
```typescript
 1: import Image from "next/image";
 2: import type { ReactNode } from "react";
 3: 
 4: import { Logo } from "@/components/ui/logo";
 5: 
 6: export function AuthLayout({ children }: { children: ReactNode }) {
 7:   return (
 8:     <main className="relative min-h-dvh w-full overflow-hidden bg-background">
 9:       <Image
10:         src="/assets/auth.avif"
11:         alt=""
12:         fill
13:         sizes="100vw"
14:         loading="eager"
15:         aria-hidden="true"
16:         className="pointer-events-none hidden object-cover object-left rtl:object-right lg:block"
17:       />
18: 
19:       <div
20:         aria-hidden="true"
21:         className="pointer-events-none absolute inset-y-0 inset-e-0 hidden w-[46%] bg-background/95 backdrop-blur-md mask-[linear-gradient(to_right,transparent_0%,black_26%)] rtl:mask-[linear-gradient(to_left,transparent_0%,black_26%)] lg:block"
22:       />
23: 
24:       <div className="relative z-10 grid min-h-dvh w-full grid-cols-1 lg:grid-cols-3">
25:         <div className="flex min-h-dvh flex-col justify-between px-6 py-8 sm:px-10 lg:col-start-3">
26:           <div className="self-end">
27:             <Logo variant="boxed" />
28:           </div>
29: 
30:           <div className="mx-auto my-auto w-full max-w-sm py-8">{children}</div>
31: 
32:           <footer className="flex items-center justify-between gap-4 pt-5 text-sm text-muted-foreground">
33:             <Logo hideIcon size="md" />
34:             <p className="font-mono tracking-tight">@SketchBoard</p>
35:           </footer>
36:         </div>
37:       </div>
38:     </main>
39:   );
40: }
```

## File: src/features/auth/lib/auth.ts
```typescript
 1: import { env } from "@env";
 2: import { betterAuth } from "better-auth";
 3: import { prismaAdapter } from "better-auth/adapters/prisma";
 4: import { nextCookies } from "better-auth/next-js";
 5: import { organization } from "better-auth/plugins/organization";
 6: import type { SocialProvider } from "better-auth/social-providers";
 7: 
 8: import { database } from "@/lib/database";
 9: 
10: const trustedOrigins = Array.from(
11:   new Set([
12:     env.BETTER_AUTH_URL,
13:     ...(env.NEXT_PUBLIC_APP_URL ? [env.NEXT_PUBLIC_APP_URL] : []),
14:   ]),
15: );
16: 
17: export const auth = betterAuth({
18:   secret: env.BETTER_AUTH_SECRET,
19:   baseURL: env.BETTER_AUTH_URL,
20:   trustedOrigins,
21:   database: prismaAdapter(database, { provider: "postgresql" }),
22:   emailAndPassword: { enabled: false },
23:   session: {
24:     cookieCache: {
25:       enabled: true,
26:       maxAge: 60 * 5,
27:       strategy: "compact",
28:     },
29:   },
30:   account: {
31:     encryptOAuthTokens: true,
32:   },
33:   rateLimit: {
34:     enabled: true,
35:   },
36:   socialProviders: {
37:     github: {
38:       clientId: env.GITHUB_CLIENT_ID,
39:       clientSecret: env.GITHUB_CLIENT_SECRET,
40:     },
41:     google: {
42:       clientId: env.GOOGLE_CLIENT_ID,
43:       clientSecret: env.GOOGLE_CLIENT_SECRET,
44:     },
45:   },
46:   plugins: [organization(), nextCookies()],
47: });
48: 
49: export type Auth = typeof auth;
50: export type AuthSession = typeof auth.$Infer.Session;
51: export type AuthUser = AuthSession["user"];
52: export type AuthSocialProvider = Extract<
53:   SocialProvider,
54:   keyof typeof auth.options.socialProviders
55: >;
```

## File: src/features/pwa/components/offline-banner.tsx
```typescript
 1: "use client";
 2: 
 3: import { WifiDisconnected01Icon } from "@hugeicons/core-free-icons";
 4: import { useOffline } from "next/offline";
 5: import * as React from "react";
 6: 
 7: import { Icon } from "@/components/ui/icon";
 8: 
 9: export function OfflineBanner() {
10:   const isOffline = useOffline();
11:   const wasOfflineRef = React.useRef(false);
12:   const [liveAnnouncement, setLiveAnnouncement] = React.useState("");
13: 
14:   React.useEffect(() => {
15:     if (isOffline) {
16:       wasOfflineRef.current = true;
17:       setLiveAnnouncement(
18:         "You are offline. Pending requests will retry automatically when you reconnect.",
19:       );
20:       return;
21:     }
22: 
23:     if (wasOfflineRef.current) {
24:       wasOfflineRef.current = false;
25:       setLiveAnnouncement("Connection restored. You are back online.");
26:     }
27:   }, [isOffline]);
28: 
29:   return (
30:     <>
31:       <output className="sr-only">{liveAnnouncement}</output>
32: 
33:       {isOffline ? (
34:         <div
35:           aria-live="off"
36:           className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-[max(1rem,env(safe-area-inset-left))] pe-[max(1rem,env(safe-area-inset-right))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
37:         >
38:           <div className="pointer-events-auto flex max-w-md items-center gap-2.5 rounded-xl border border-border-strong bg-card/95 px-3.5 py-2.5 text-sm text-foreground shadow-sm backdrop-blur-md">
39:             <Icon
40:               icon={WifiDisconnected01Icon}
41:               size={18}
42:               strokeWidth={2}
43:               className="shrink-0 text-accent"
44:             />
45:             <p className="text-pretty leading-snug">
46:               <span className="font-semibold">Offline</span>
47:               <span className="text-muted-foreground">
48:                 {" "}
49:                 - pending requests will retry when reconnected.
50:               </span>
51:             </p>
52:           </div>
53:         </div>
54:       ) : null}
55:     </>
56:   );
57: }
```

## File: src/features/pwa/components/offline-loading-description.tsx
```typescript
 1: "use client";
 2: 
 3: import { useOffline } from "next/offline";
 4: 
 5: export function OfflineLoadingDescription() {
 6:   const isOffline = useOffline();
 7: 
 8:   return (
 9:     <>
10:       {isOffline
11:         ? "Waiting for connection to load your SketchBoard workspace…"
12:         : "Loading your SketchBoard workspace…"}
13:     </>
14:   );
15: }
```

## File: src/features/pwa/components/pwa-install-prompt.tsx
```typescript
 1: "use client";
 2: 
 3: import {
 4:   CheckmarkCircle02Icon,
 5:   Download01Icon,
 6:   PlusSignSquareIcon,
 7:   Share05Icon,
 8: } from "@hugeicons/core-free-icons";
 9: 
10: import { Button } from "@/components/ui/button";
11: import { Icon } from "@/components/ui/icon";
12: import { usePwa } from "@/pwa/lib/use-pwa";
13: 
14: export function PwaInstallPrompt() {
15:   const {
16:     isStandalone,
17:     isIOS,
18:     canPromptInstall,
19:     installStatus,
20:     installStatusMessage,
21:     installApp,
22:   } = usePwa();
23: 
24:   const isInstalling = installStatus === "installing";
25: 
26:   return (
27:     <div className="space-y-3">
28:       {isStandalone ? (
29:         <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-3 py-1 text-xs font-medium text-foreground">
30:           <Icon icon={CheckmarkCircle02Icon} size={14} strokeWidth={2} />
31:           <span>Installed on this device</span>
32:         </div>
33:       ) : null}
34: 
35:       {!isStandalone && canPromptInstall ? (
36:         <Button
37:           type="button"
38:           variant="primary"
39:           size="md"
40:           aria-disabled={isInstalling ? "true" : undefined}
41:           onClick={() => {
42:             if (!isInstalling) {
43:               void installApp();
44:             }
45:           }}
46:         >
47:           <Icon icon={Download01Icon} size={18} strokeWidth={2} />
48:           <span>{isInstalling ? "Installing…" : "Install SketchBoard"}</span>
49:         </Button>
50:       ) : null}
51: 
52:       {!isStandalone && !canPromptInstall && isIOS ? (
53:         <div className="rounded-xl border border-border bg-paper px-3.5 py-3 text-xs leading-relaxed text-muted-foreground">
54:           <p className="font-medium text-foreground">
55:             Install on iPhone or iPad
56:           </p>
57:           <p className="mt-1 flex flex-wrap items-center gap-1 text-pretty">
58:             <span>Tap Share</span>
59:             <Icon
60:               icon={Share05Icon}
61:               size={14}
62:               strokeWidth={2}
63:               className="text-foreground"
64:             />
65:             <span>in Safari, then select</span>
66:             <span className="inline-flex items-center gap-1 font-medium text-foreground">
67:               <Icon icon={PlusSignSquareIcon} size={14} strokeWidth={2} />
68:               Add to Home Screen
69:             </span>
70:             <span>.</span>
71:           </p>
72:         </div>
73:       ) : null}
74: 
75:       <output className="block text-xs text-muted-foreground empty:hidden">
76:         {installStatusMessage}
77:       </output>
78:     </div>
79:   );
80: }
```

## File: src/features/pwa/components/pwa-provider.tsx
```typescript
  1: "use client";
  2: 
  3: import { useOffline } from "next/offline";
  4: import * as React from "react";
  5: 
  6: import { PWA_SW_MESSAGE_TYPES } from "@/pwa/lib/constants";
  7: import {
  8:   getNotificationPermission,
  9:   isPushSupported,
 10:   type PwaNotificationPermission,
 11:   showLocalPwaNotification,
 12: } from "@/pwa/lib/push";
 13: import {
 14:   type BeforeInstallPromptEvent,
 15:   detectIOSDevice,
 16:   detectStandaloneMode,
 17:   detectWebInstallSupport,
 18:   PwaContext,
 19:   type PwaContextValue,
 20:   type PwaInstallMethod,
 21:   type PwaInstallStatus,
 22:   type PwaServiceWorkerStatus,
 23: } from "@/pwa/lib/use-pwa";
 24: 
 25: interface NavigatorWithInstall extends Navigator {
 26:   install?: () => Promise<void>;
 27: }
 28: 
 29: export function PwaProvider({ children }: { children: React.ReactNode }) {
 30:   const isOffline = useOffline();
 31: 
 32:   const [isStandalone, setIsStandalone] = React.useState(false);
 33:   const [isIOS, setIsIOS] = React.useState(false);
 34:   const [supportsWebInstall, setSupportsWebInstall] = React.useState(false);
 35:   const [deferredPrompt, setDeferredPrompt] =
 36:     React.useState<BeforeInstallPromptEvent | null>(null);
 37:   const [installStatus, setInstallStatus] =
 38:     React.useState<PwaInstallStatus>("idle");
 39:   const [installStatusMessage, setInstallStatusMessage] = React.useState("");
 40: 
 41:   const [swStatus, setSwStatus] =
 42:     React.useState<PwaServiceWorkerStatus>("registering");
 43:   const [swError, setSwError] = React.useState<string | null>(null);
 44:   const [waitingWorker, setWaitingWorker] =
 45:     React.useState<ServiceWorker | null>(null);
 46: 
 47:   const [isNotificationSupported, setIsNotificationSupported] =
 48:     React.useState(false);
 49:   const [notificationPermission, setNotificationPermission] =
 50:     React.useState<PwaNotificationPermission>("unsupported");
 51: 
 52:   const registrationRef = React.useRef<ServiceWorkerRegistration | null>(null);
 53:   const shouldReloadOnControllerChangeRef = React.useRef(false);
 54: 
 55:   React.useEffect(() => {
 56:     setIsStandalone(detectStandaloneMode());
 57:     setIsIOS(detectIOSDevice());
 58:     setSupportsWebInstall(detectWebInstallSupport());
 59: 
 60:     const pushSupported = isPushSupported();
 61:     setIsNotificationSupported(pushSupported);
 62:     setNotificationPermission(getNotificationPermission());
 63: 
 64:     const standaloneQuery = window.matchMedia("(display-mode: standalone)");
 65:     const wcoQuery = window.matchMedia(
 66:       "(display-mode: window-controls-overlay)",
 67:     );
 68: 
 69:     const handleDisplayModeChange = () => {
 70:       setIsStandalone(detectStandaloneMode());
 71:     };
 72: 
 73:     const handleBeforeInstallPrompt = (event: Event) => {
 74:       event.preventDefault();
 75:       setDeferredPrompt(event as BeforeInstallPromptEvent);
 76:       setInstallStatus("idle");
 77:       setInstallStatusMessage("");
 78:     };
 79: 
 80:     const handleAppInstalled = () => {
 81:       setDeferredPrompt(null);
 82:       setIsStandalone(true);
 83:       setInstallStatus("installed");
 84:       setInstallStatusMessage("SketchBoard was installed.");
 85:     };
 86: 
 87:     standaloneQuery.addEventListener("change", handleDisplayModeChange);
 88:     wcoQuery.addEventListener("change", handleDisplayModeChange);
 89:     window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
 90:     window.addEventListener("appinstalled", handleAppInstalled);
 91: 
 92:     return () => {
 93:       standaloneQuery.removeEventListener("change", handleDisplayModeChange);
 94:       wcoQuery.removeEventListener("change", handleDisplayModeChange);
 95:       window.removeEventListener(
 96:         "beforeinstallprompt",
 97:         handleBeforeInstallPrompt,
 98:       );
 99:       window.removeEventListener("appinstalled", handleAppInstalled);
100:     };
101:   }, []);
102: 
103:   React.useEffect(() => {
104:     if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
105:       setSwStatus("unsupported");
106:       return;
107:     }
108: 
109:     let cancelled = false;
110:     let activeRegistration: ServiceWorkerRegistration | undefined;
111: 
112:     const handleControllerChange = () => {
113:       if (shouldReloadOnControllerChangeRef.current) {
114:         shouldReloadOnControllerChangeRef.current = false;
115:         window.location.reload();
116:       }
117:     };
118: 
119:     const trackInstallingWorker = (worker: ServiceWorker) => {
120:       worker.addEventListener("statechange", () => {
121:         if (cancelled) {
122:           return;
123:         }
124: 
125:         if (
126:           worker.state === "installed" &&
127:           navigator.serviceWorker.controller
128:         ) {
129:           setWaitingWorker(worker);
130:           setSwStatus("update-ready");
131:         } else if (worker.state === "activated") {
132:           setWaitingWorker(null);
133:           setSwStatus("ready");
134:         }
135:       });
136:     };
137: 
138:     const handleUpdateFound = () => {
139:       const installing = activeRegistration?.installing;
140:       if (installing) {
141:         trackInstallingWorker(installing);
142:       }
143:     };
144: 
145:     navigator.serviceWorker.addEventListener(
146:       "controllerchange",
147:       handleControllerChange,
148:     );
149: 
150:     async function registerServiceWorker() {
151:       try {
152:         const registration = await navigator.serviceWorker.register(
153:           new URL("@/pwa/lib/service-worker.ts", import.meta.url),
154:           {
155:             scope: "/",
156:             updateViaCache: "none",
157:           },
158:         );
159: 
160:         if (cancelled) {
161:           return;
162:         }
163: 
164:         activeRegistration = registration;
165:         registrationRef.current = registration;
166: 
167:         if (registration.waiting) {
168:           setWaitingWorker(registration.waiting);
169:           setSwStatus("update-ready");
170:         } else {
171:           setSwStatus("ready");
172:         }
173: 
174:         if (registration.installing) {
175:           trackInstallingWorker(registration.installing);
176:         }
177: 
178:         registration.addEventListener("updatefound", handleUpdateFound);
179:       } catch (error) {
180:         if (cancelled) {
181:           return;
182:         }
183:         setSwStatus("error");
184:         setSwError(
185:           error instanceof Error
186:             ? error.message
187:             : "Unable to register service worker.",
188:         );
189:       }
190:     }
191: 
192:     void registerServiceWorker();
193: 
194:     return () => {
195:       cancelled = true;
196:       navigator.serviceWorker.removeEventListener(
197:         "controllerchange",
198:         handleControllerChange,
199:       );
200:       activeRegistration?.removeEventListener("updatefound", handleUpdateFound);
201:     };
202:   }, []);
203: 
204:   const canPromptInstall =
205:     !isStandalone && (supportsWebInstall || deferredPrompt !== null);
206: 
207:   let installMethod: PwaInstallMethod = "browser";
208:   if (isStandalone) {
209:     installMethod = "installed";
210:   } else if (supportsWebInstall) {
211:     installMethod = "web-install";
212:   } else if (deferredPrompt !== null) {
213:     installMethod = "beforeinstallprompt";
214:   } else if (isIOS) {
215:     installMethod = "ios-manual";
216:   }
217: 
218:   const installApp = React.useCallback(async () => {
219:     if (installStatus === "installing") {
220:       return;
221:     }
222: 
223:     setInstallStatus("installing");
224:     setInstallStatusMessage("");
225: 
226:     try {
227:       const nav = window.navigator as NavigatorWithInstall;
228: 
229:       if (supportsWebInstall && typeof nav.install === "function") {
230:         // Call directly inside the click path to preserve transient user activation.
231:         await nav.install();
232:         setInstallStatus("installed");
233:         setInstallStatusMessage("SketchBoard was installed or opened.");
234:         return;
235:       }
236: 
237:       if (deferredPrompt) {
238:         const promptEvent = deferredPrompt;
239:         setDeferredPrompt(null);
240:         await promptEvent.prompt();
241:         const { outcome } = await promptEvent.userChoice;
242: 
243:         if (outcome === "accepted") {
244:           setInstallStatus("installed");
245:           setInstallStatusMessage("SketchBoard was installed.");
246:         } else {
247:           setInstallStatus("canceled");
248:           setInstallStatusMessage("Installation was canceled.");
249:         }
250:       }
251:     } catch (error) {
252:       if (error instanceof DOMException && error.name === "AbortError") {
253:         setInstallStatus("canceled");
254:         setInstallStatusMessage(
255:           "Installation was canceled or could not complete.",
256:         );
257:       } else {
258:         setInstallStatus("error");
259:         setInstallStatusMessage("Installation could not start.");
260:       }
261:     }
262:   }, [deferredPrompt, installStatus, supportsWebInstall]);
263: 
264:   const applyUpdate = React.useCallback(() => {
265:     const waiting = waitingWorker ?? registrationRef.current?.waiting;
266:     if (!waiting) {
267:       return;
268:     }
269: 
270:     shouldReloadOnControllerChangeRef.current = true;
271:     waiting.postMessage({ type: PWA_SW_MESSAGE_TYPES.SKIP_WAITING });
272:   }, [waitingWorker]);
273: 
274:   const checkForUpdates = React.useCallback(async () => {
275:     const registration = registrationRef.current;
276:     if (!registration) {
277:       return;
278:     }
279: 
280:     setSwStatus((current) =>
281:       current === "update-ready" ? current : "updating",
282:     );
283:     setSwError(null);
284: 
285:     try {
286:       await registration.update();
287:       if (registration.waiting) {
288:         setWaitingWorker(registration.waiting);
289:         setSwStatus("update-ready");
290:       } else if (!registration.installing) {
291:         setSwStatus("ready");
292:       }
293:     } catch (error) {
294:       setSwStatus("error");
295:       setSwError(
296:         error instanceof Error
297:           ? error.message
298:           : "Unable to check for app updates.",
299:       );
300:     }
301:   }, []);
302: 
303:   const clearOfflineCache = React.useCallback(async () => {
304:     const activeWorker =
305:       registrationRef.current?.active ?? navigator.serviceWorker?.controller;
306: 
307:     if (activeWorker) {
308:       activeWorker.postMessage({ type: PWA_SW_MESSAGE_TYPES.CLEAR_CACHES });
309:       return;
310:     }
311: 
312:     if ("caches" in window) {
313:       const names = await caches.keys();
314:       await Promise.all(
315:         names
316:           .filter((name) => name.startsWith("sketchboard-"))
317:           .map((name) => caches.delete(name)),
318:       );
319:     }
320:   }, []);
321: 
322:   const sendTestNotification = React.useCallback(async () => {
323:     if (!isNotificationSupported) {
324:       return false;
325:     }
326: 
327:     const registration =
328:       registrationRef.current ?? (await navigator.serviceWorker.ready);
329:     const shown = await showLocalPwaNotification(registration);
330:     setNotificationPermission(getNotificationPermission());
331:     return shown;
332:   }, [isNotificationSupported]);
333: 
334:   const value = React.useMemo<PwaContextValue>(
335:     () => ({
336:       isOffline,
337:       isStandalone,
338:       isIOS,
339:       canPromptInstall,
340:       installMethod,
341:       installStatus,
342:       installStatusMessage,
343:       swStatus,
344:       swError,
345:       hasUpdate: waitingWorker !== null || swStatus === "update-ready",
346:       isNotificationSupported,
347:       notificationPermission,
348:       installApp,
349:       applyUpdate,
350:       checkForUpdates,
351:       clearOfflineCache,
352:       sendTestNotification,
353:     }),
354:     [
355:       applyUpdate,
356:       canPromptInstall,
357:       checkForUpdates,
358:       clearOfflineCache,
359:       installApp,
360:       installMethod,
361:       installStatus,
362:       installStatusMessage,
363:       isIOS,
364:       isNotificationSupported,
365:       isOffline,
366:       isStandalone,
367:       notificationPermission,
368:       sendTestNotification,
369:       swError,
370:       swStatus,
371:       waitingWorker,
372:     ],
373:   );
374: 
375:   return <PwaContext.Provider value={value}>{children}</PwaContext.Provider>;
376: }
```

## File: src/features/pwa/components/pwa-status-card.tsx
```typescript
  1: "use client";
  2: 
  3: import {
  4:   CheckmarkCircle02Icon,
  5:   Delete02Icon,
  6:   Notification01Icon,
  7:   RefreshIcon,
  8:   SmartPhone01Icon,
  9:   WifiConnected01Icon,
 10:   WifiDisconnected01Icon,
 11: } from "@hugeicons/core-free-icons";
 12: import Link from "next/link";
 13: import * as React from "react";
 14: 
 15: import { Button, buttonVariants } from "@/components/ui/button";
 16: import { Icon } from "@/components/ui/icon";
 17: import { PwaInstallPrompt } from "@/pwa/components/pwa-install-prompt";
 18: import { usePwa } from "@/pwa/lib/use-pwa";
 19: 
 20: const SW_STATUS_LABELS = {
 21:   unsupported: "Unsupported",
 22:   registering: "Registering…",
 23:   ready: "Active",
 24:   updating: "Checking…",
 25:   "update-ready": "Update ready",
 26:   error: "Unavailable",
 27: } as const;
 28: 
 29: const NOTIFICATION_LABELS = {
 30:   granted: "Allowed",
 31:   denied: "Blocked",
 32:   default: "Not requested",
 33:   unsupported: "Unsupported",
 34: } as const;
 35: 
 36: export function PwaStatusCard() {
 37:   const {
 38:     isOffline,
 39:     isStandalone,
 40:     isIOS,
 41:     canPromptInstall,
 42:     swStatus,
 43:     swError,
 44:     hasUpdate,
 45:     isNotificationSupported,
 46:     notificationPermission,
 47:     applyUpdate,
 48:     checkForUpdates,
 49:     clearOfflineCache,
 50:     sendTestNotification,
 51:   } = usePwa();
 52: 
 53:   const [actionMessage, setActionMessage] = React.useState("");
 54:   const [isBusy, setIsBusy] = React.useState(false);
 55: 
 56:   const badgeLabel = isStandalone
 57:     ? "Installed"
 58:     : canPromptInstall
 59:       ? "Install ready"
 60:       : "Web app";
 61: 
 62:   async function handleUpdateCheck() {
 63:     if (isBusy) {
 64:       return;
 65:     }
 66: 
 67:     setIsBusy(true);
 68:     setActionMessage("");
 69:     try {
 70:       if (hasUpdate) {
 71:         applyUpdate();
 72:         setActionMessage("Applying update…");
 73:       } else {
 74:         await checkForUpdates();
 75:         setActionMessage("Checked for app updates.");
 76:       }
 77:     } finally {
 78:       setIsBusy(false);
 79:     }
 80:   }
 81: 
 82:   async function handleClearCache() {
 83:     if (isBusy) {
 84:       return;
 85:     }
 86: 
 87:     setIsBusy(true);
 88:     setActionMessage("");
 89:     try {
 90:       await clearOfflineCache();
 91:       setActionMessage("Offline asset cache refreshed.");
 92:     } finally {
 93:       setIsBusy(false);
 94:     }
 95:   }
 96: 
 97:   async function handleTestNotification() {
 98:     if (isBusy) {
 99:       return;
100:     }
101: 
102:     setIsBusy(true);
103:     setActionMessage("");
104:     try {
105:       const shown = await sendTestNotification();
106:       setActionMessage(
107:         shown
108:           ? "Test notification sent."
109:           : "Notifications require permission in browser settings.",
110:       );
111:     } catch {
112:       setActionMessage("Unable to send a test notification.");
113:     } finally {
114:       setIsBusy(false);
115:     }
116:   }
117: 
118:   return (
119:     <article
120:       aria-labelledby="pwa-status-heading"
121:       className="w-full rounded-2xl border border-border bg-card p-6"
122:     >
123:       <header className="flex flex-wrap items-start justify-between gap-4">
124:         <div className="min-w-0 space-y-1">
125:           <h2
126:             id="pwa-status-heading"
127:             className="text-balance text-lg font-semibold tracking-tight text-foreground"
128:           >
129:             Progressive Web App
130:           </h2>
131:           <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
132:             Install SketchBoard as an app with built-in Next.js offline retry
133:             and service worker caching.
134:           </p>
135:         </div>
136: 
137:         <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-2.5 py-1 text-xs font-medium text-foreground">
138:           <Icon
139:             icon={isStandalone ? CheckmarkCircle02Icon : SmartPhone01Icon}
140:             size={14}
141:             strokeWidth={2}
142:             className={canPromptInstall ? "text-accent" : "text-foreground"}
143:           />
144:           <span>{badgeLabel}</span>
145:         </span>
146:       </header>
147: 
148:       <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
149:         <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
150:           <dt className="text-xs font-medium text-muted-foreground">
151:             Connectivity
152:           </dt>
153:           <dd className="flex items-center gap-1.5 text-xs font-medium text-foreground">
154:             <Icon
155:               icon={isOffline ? WifiDisconnected01Icon : WifiConnected01Icon}
156:               size={14}
157:               strokeWidth={2}
158:               className={isOffline ? "text-accent" : "text-foreground"}
159:             />
160:             <span>{isOffline ? "Offline (auto-retry active)" : "Online"}</span>
161:           </dd>
162:         </div>
163: 
164:         <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
165:           <dt className="text-xs font-medium text-muted-foreground">
166:             Service worker
167:           </dt>
168:           <dd className="text-xs font-medium text-foreground">
169:             {SW_STATUS_LABELS[swStatus]}
170:           </dd>
171:         </div>
172: 
173:         <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
174:           <dt className="text-xs font-medium text-muted-foreground">
175:             Display mode
176:           </dt>
177:           <dd className="text-xs font-medium text-foreground">
178:             {isStandalone ? "Standalone app" : "Browser tab"}
179:           </dd>
180:         </div>
181: 
182:         <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
183:           <dt className="text-xs font-medium text-muted-foreground">
184:             Notifications
185:           </dt>
186:           <dd className="text-xs font-medium text-foreground">
187:             {NOTIFICATION_LABELS[notificationPermission]}
188:           </dd>
189:         </div>
190:       </dl>
191: 
192:       {swError ? (
193:         <p role="alert" className="mt-4 text-xs text-accent">
194:           {swError}
195:         </p>
196:       ) : null}
197: 
198:       <footer className="mt-6 space-y-4">
199:         <PwaInstallPrompt />
200: 
201:         {!isStandalone && !canPromptInstall && !isIOS ? (
202:           <p className="text-xs leading-relaxed text-muted-foreground">
203:             You can install SketchBoard anytime from your browser’s address bar
204:             or app menu.
205:           </p>
206:         ) : null}
207: 
208:         <div className="flex flex-wrap items-center gap-2.5">
209:           <Button
210:             type="button"
211:             variant="secondary"
212:             size="sm"
213:             aria-disabled={
214:               isBusy || swStatus === "unsupported" ? "true" : undefined
215:             }
216:             onClick={() => {
217:               if (!isBusy && swStatus !== "unsupported") {
218:                 void handleUpdateCheck();
219:               }
220:             }}
221:           >
222:             <Icon icon={RefreshIcon} size={16} strokeWidth={2} />
223:             <span>{hasUpdate ? "Reload to update" : "Check for updates"}</span>
224:           </Button>
225: 
226:           {isNotificationSupported &&
227:           (swStatus === "ready" || swStatus === "update-ready") ? (
228:             <Button
229:               type="button"
230:               variant="secondary"
231:               size="sm"
232:               aria-disabled={isBusy ? "true" : undefined}
233:               onClick={() => {
234:                 if (!isBusy) {
235:                   void handleTestNotification();
236:                 }
237:               }}
238:             >
239:               <Icon icon={Notification01Icon} size={16} strokeWidth={2} />
240:               <span>Test notification</span>
241:             </Button>
242:           ) : null}
243: 
244:           <Button
245:             type="button"
246:             variant="outline"
247:             size="sm"
248:             aria-disabled={isBusy ? "true" : undefined}
249:             onClick={() => {
250:               if (!isBusy) {
251:                 void handleClearCache();
252:               }
253:             }}
254:           >
255:             <Icon icon={Delete02Icon} size={16} strokeWidth={2} />
256:             <span>Reset cache</span>
257:           </Button>
258: 
259:           <Link
260:             href="/offline"
261:             className={buttonVariants({ variant: "ghost", size: "sm" })}
262:           >
263:             Offline fallback
264:           </Link>
265:         </div>
266: 
267:         <output className="block text-xs text-muted-foreground empty:hidden">
268:           {actionMessage}
269:         </output>
270:       </footer>
271:     </article>
272:   );
273: }
```

## File: src/features/pwa/components/pwa-update-banner.tsx
```typescript
 1: "use client";
 2: 
 3: import { Cancel01Icon, RefreshIcon } from "@hugeicons/core-free-icons";
 4: import * as React from "react";
 5: 
 6: import { Button } from "@/components/ui/button";
 7: import { Icon } from "@/components/ui/icon";
 8: import { cn } from "@/lib/utils";
 9: import { usePwa } from "@/pwa/lib/use-pwa";
10: 
11: export function PwaUpdateBanner() {
12:   const { hasUpdate, isOffline, applyUpdate } = usePwa();
13:   const [dismissed, setDismissed] = React.useState(false);
14: 
15:   React.useEffect(() => {
16:     if (!hasUpdate) {
17:       setDismissed(false);
18:     }
19:   }, [hasUpdate]);
20: 
21:   const showBanner = hasUpdate && !dismissed;
22: 
23:   return (
24:     <>
25:       <output className="sr-only">
26:         {hasUpdate ? "A new version of SketchBoard is ready to load." : ""}
27:       </output>
28: 
29:       {showBanner ? (
30:         <div
31:           className={cn(
32:             "pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-[max(1rem,env(safe-area-inset-left))] pe-[max(1rem,env(safe-area-inset-right))]",
33:             isOffline
34:               ? "pb-[calc(max(0.75rem,env(safe-area-inset-bottom))+4rem)]"
35:               : "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
36:           )}
37:         >
38:           <div className="pointer-events-auto flex w-full max-w-md flex-wrap items-center justify-between gap-3 rounded-xl border border-border-strong bg-card/95 px-3.5 py-2.5 text-sm text-foreground shadow-sm backdrop-blur-md">
39:             <div className="flex min-w-0 items-center gap-2.5">
40:               <Icon
41:                 icon={RefreshIcon}
42:                 size={18}
43:                 strokeWidth={2}
44:                 className="shrink-0 text-accent"
45:               />
46:               <p className="text-pretty leading-snug">
47:                 <span className="font-semibold">Update available</span>
48:               </p>
49:             </div>
50: 
51:             <div className="flex items-center gap-1.5">
52:               <Button
53:                 type="button"
54:                 variant="primary"
55:                 size="sm"
56:                 onClick={applyUpdate}
57:               >
58:                 Reload to update
59:               </Button>
60:               <Button
61:                 type="button"
62:                 variant="ghost"
63:                 size="icon-sm"
64:                 aria-label="Dismiss update notice"
65:                 onClick={() => setDismissed(true)}
66:               >
67:                 <Icon icon={Cancel01Icon} size={16} strokeWidth={2} />
68:               </Button>
69:             </div>
70:           </div>
71:         </div>
72:       ) : null}
73:     </>
74:   );
75: }
```

## File: src/features/pwa/lib/constants.ts
```typescript
 1: export const PWA_APP_NAME = "SketchBoard";
 2: export const PWA_SHORT_NAME = "SketchBoard";
 3: export const PWA_DESCRIPTION =
 4:   "Infinite-canvas workspace for diagrams, architecture, and rough ideas.";
 5: 
 6: export const PWA_MANIFEST_ID = "/";
 7: export const PWA_START_URL = "/";
 8: export const PWA_SCOPE = "/";
 9: export const PWA_OFFLINE_PATH = "/offline";
10: 
11: export const PWA_BACKGROUND_COLOR = "#0a0a0a";
12: export const PWA_THEME_COLOR = "#0a0a0a";
13: 
14: export const PWA_APPLE_TOUCH_ICON_PATH = "/icons/apple-touch-icon.png";
15: export const PWA_NOTIFICATION_ICON_PATH = "/icons/icon-192x192.png";
16: export const PWA_NOTIFICATION_BADGE_PATH = "/icons/badge-72x72.png";
17: 
18: export const PWA_ICONS = [
19:   {
20:     src: "/icons/icon-192x192.png",
21:     sizes: "192x192",
22:     type: "image/png",
23:     purpose: "any" as const,
24:   },
25:   {
26:     src: "/icons/icon-512x512.png",
27:     sizes: "512x512",
28:     type: "image/png",
29:     purpose: "any" as const,
30:   },
31:   {
32:     src: "/icons/icon-maskable-192x192.png",
33:     sizes: "192x192",
34:     type: "image/png",
35:     purpose: "maskable" as const,
36:   },
37:   {
38:     src: "/icons/icon-maskable-512x512.png",
39:     sizes: "512x512",
40:     type: "image/png",
41:     purpose: "maskable" as const,
42:   },
43: ];
44: 
45: export const PWA_CACHE_VERSION = "v1";
46: export const PWA_CACHE_PREFIX = "sketchboard-";
47: export const PWA_SHELL_CACHE = `${PWA_CACHE_PREFIX}shell-${PWA_CACHE_VERSION}`;
48: export const PWA_ASSET_CACHE = `${PWA_CACHE_PREFIX}assets-${PWA_CACHE_VERSION}`;
49: 
50: export const PWA_PRECACHE_URLS = [
51:   PWA_OFFLINE_PATH,
52:   "/icons/icon-192x192.png",
53:   "/icons/icon-512x512.png",
54:   "/icons/icon-maskable-192x192.png",
55:   "/icons/icon-maskable-512x512.png",
56:   PWA_APPLE_TOUCH_ICON_PATH,
57:   PWA_NOTIFICATION_BADGE_PATH,
58: ] as const;
59: 
60: export const PWA_SW_PATH_PREFIX = "/_next/static/service-worker/";
61: 
62: export const PWA_SW_MESSAGE_TYPES = {
63:   SKIP_WAITING: "SKETCHBOARD_SKIP_WAITING",
64:   CLEAR_CACHES: "SKETCHBOARD_CLEAR_CACHES",
65: } as const;
```

## File: src/features/pwa/lib/headers.ts
```typescript
 1: import type { NextConfig } from "next";
 2: 
 3: type HeaderRule = Awaited<
 4:   ReturnType<NonNullable<NextConfig["headers"]>>
 5: >[number];
 6: 
 7: /**
 8:  * Security and manifest headers recommended for Next.js PWAs.
 9:  * Next.js automatically sets `Cache-Control: public, max-age=0, must-revalidate`
10:  * and `Service-Worker-Allowed: /` on compiled `/_next/static/service-worker/*` bundles.
11:  */
12: export function getPwaHeaders(): HeaderRule[] {
13:   return [
14:     {
15:       source: "/(.*)",
16:       headers: [
17:         {
18:           key: "X-Content-Type-Options",
19:           value: "nosniff",
20:         },
21:         {
22:           key: "X-Frame-Options",
23:           value: "DENY",
24:         },
25:         {
26:           key: "Referrer-Policy",
27:           value: "strict-origin-when-cross-origin",
28:         },
29:       ],
30:     },
31:     {
32:       source: "/_next/static/service-worker/:path*",
33:       headers: [
34:         {
35:           key: "Content-Type",
36:           value: "application/javascript; charset=utf-8",
37:         },
38:         {
39:           key: "Content-Security-Policy",
40:           value: "default-src 'self'; script-src 'self'",
41:         },
42:       ],
43:     },
44:     {
45:       source: "/manifest.webmanifest",
46:       headers: [
47:         {
48:           key: "Content-Type",
49:           value: "application/manifest+json; charset=utf-8",
50:         },
51:         {
52:           key: "Cache-Control",
53:           value: "public, max-age=0, must-revalidate",
54:         },
55:       ],
56:     },
57:   ];
58: }
```

## File: src/features/pwa/lib/manifest.ts
```typescript
 1: import type { Metadata, MetadataRoute, Viewport } from "next";
 2: 
 3: import {
 4:   PWA_APP_NAME,
 5:   PWA_APPLE_TOUCH_ICON_PATH,
 6:   PWA_BACKGROUND_COLOR,
 7:   PWA_DESCRIPTION,
 8:   PWA_ICONS,
 9:   PWA_MANIFEST_ID,
10:   PWA_SCOPE,
11:   PWA_SHORT_NAME,
12:   PWA_START_URL,
13:   PWA_THEME_COLOR,
14: } from "@/pwa/lib/constants";
15: 
16: export function getPwaManifest(): MetadataRoute.Manifest {
17:   return {
18:     id: PWA_MANIFEST_ID,
19:     name: PWA_APP_NAME,
20:     short_name: PWA_SHORT_NAME,
21:     description: PWA_DESCRIPTION,
22:     start_url: PWA_START_URL,
23:     scope: PWA_SCOPE,
24:     display: "standalone",
25:     orientation: "any",
26:     background_color: PWA_BACKGROUND_COLOR,
27:     theme_color: PWA_THEME_COLOR,
28:     lang: "en",
29:     dir: "ltr",
30:     categories: ["productivity", "design", "utilities"],
31:     launch_handler: {
32:       client_mode: "navigate-existing",
33:     },
34:     icons: PWA_ICONS,
35:     shortcuts: [
36:       {
37:         name: "Open Workspace",
38:         short_name: "Workspace",
39:         description: "Open your SketchBoard workspace",
40:         url: "/",
41:         icons: [
42:           {
43:             src: "/icons/icon-192x192.png",
44:             sizes: "192x192",
45:             type: "image/png",
46:           },
47:         ],
48:       },
49:       {
50:         name: "Sign in",
51:         short_name: "Sign in",
52:         description: "Sign in to your SketchBoard account",
53:         url: "/auth",
54:         icons: [
55:           {
56:             src: "/icons/icon-192x192.png",
57:             sizes: "192x192",
58:             type: "image/png",
59:           },
60:         ],
61:       },
62:     ],
63:   };
64: }
65: 
66: export const PWA_METADATA: Partial<Metadata> = {
67:   applicationName: PWA_APP_NAME,
68:   appleWebApp: {
69:     capable: true,
70:     title: PWA_APP_NAME,
71:     statusBarStyle: "default",
72:   },
73:   formatDetection: {
74:     telephone: false,
75:   },
76:   icons: {
77:     apple: [
78:       {
79:         url: PWA_APPLE_TOUCH_ICON_PATH,
80:         sizes: "180x180",
81:         type: "image/png",
82:       },
83:     ],
84:   },
85: };
86: 
87: export const PWA_VIEWPORT: Partial<Viewport> = {
88:   width: "device-width",
89:   initialScale: 1,
90:   viewportFit: "cover",
91: };
```

## File: src/features/pwa/lib/push.ts
```typescript
 1: import {
 2:   PWA_APP_NAME,
 3:   PWA_NOTIFICATION_BADGE_PATH,
 4:   PWA_NOTIFICATION_ICON_PATH,
 5: } from "@/pwa/lib/constants";
 6: 
 7: export type PwaNotificationPermission = NotificationPermission | "unsupported";
 8: 
 9: export function isPushSupported(): boolean {
10:   if (typeof window === "undefined") {
11:     return false;
12:   }
13: 
14:   return (
15:     "serviceWorker" in navigator &&
16:     "PushManager" in window &&
17:     "Notification" in window
18:   );
19: }
20: 
21: export function getNotificationPermission(): PwaNotificationPermission {
22:   if (typeof window === "undefined" || !("Notification" in window)) {
23:     return "unsupported";
24:   }
25: 
26:   return Notification.permission;
27: }
28: 
29: export function urlBase64ToUint8Array(base64String: string): Uint8Array {
30:   const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
31:   const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
32:   const rawData = window.atob(base64);
33:   const outputArray = new Uint8Array(rawData.length);
34: 
35:   for (let index = 0; index < rawData.length; index += 1) {
36:     outputArray[index] = rawData.charCodeAt(index);
37:   }
38: 
39:   return outputArray;
40: }
41: 
42: export async function showLocalPwaNotification(
43:   registration: ServiceWorkerRegistration,
44:   options?: {
45:     title?: string;
46:     body?: string;
47:     url?: string;
48:   },
49: ): Promise<boolean> {
50:   if (!("Notification" in window)) {
51:     return false;
52:   }
53: 
54:   const permission =
55:     Notification.permission === "granted"
56:       ? "granted"
57:       : await Notification.requestPermission();
58: 
59:   if (permission !== "granted") {
60:     return false;
61:   }
62: 
63:   await registration.showNotification(options?.title ?? PWA_APP_NAME, {
64:     body:
65:       options?.body ?? "SketchBoard notifications are active on this device.",
66:     icon: PWA_NOTIFICATION_ICON_PATH,
67:     badge: PWA_NOTIFICATION_BADGE_PATH,
68:     data: {
69:       url: options?.url ?? "/",
70:     },
71:   });
72: 
73:   return true;
74: }
```

## File: src/features/pwa/lib/service-worker.ts
```typescript
  1: import {
  2:   PWA_APP_NAME,
  3:   PWA_ASSET_CACHE,
  4:   PWA_CACHE_PREFIX,
  5:   PWA_NOTIFICATION_BADGE_PATH,
  6:   PWA_NOTIFICATION_ICON_PATH,
  7:   PWA_OFFLINE_PATH,
  8:   PWA_PRECACHE_URLS,
  9:   PWA_SHELL_CACHE,
 10:   PWA_SW_MESSAGE_TYPES,
 11:   PWA_SW_PATH_PREFIX,
 12: } from "@/pwa/lib/constants";
 13: 
 14: interface SwExtendableEvent extends Event {
 15:   waitUntil(promise: Promise<unknown>): void;
 16: }
 17: 
 18: interface SwFetchEvent extends SwExtendableEvent {
 19:   readonly request: Request;
 20:   respondWith(response: Response | PromiseLike<Response>): void;
 21: }
 22: 
 23: interface SwMessageEvent extends SwExtendableEvent {
 24:   readonly data: unknown;
 25: }
 26: 
 27: interface SwPushMessageData {
 28:   json(): unknown;
 29:   text(): string;
 30: }
 31: 
 32: interface SwPushEvent extends SwExtendableEvent {
 33:   readonly data: SwPushMessageData | null;
 34: }
 35: 
 36: interface SwNotificationEvent extends SwExtendableEvent {
 37:   readonly action: string;
 38:   readonly notification: Notification;
 39: }
 40: 
 41: interface SwWindowClient {
 42:   readonly url: string;
 43:   focus(): Promise<SwWindowClient>;
 44:   navigate?(url: string): Promise<SwWindowClient | null>;
 45: }
 46: 
 47: interface SwClients {
 48:   claim(): Promise<void>;
 49:   matchAll(options?: {
 50:     type?: "window" | "worker" | "sharedworker" | "all";
 51:     includeUncontrolled?: boolean;
 52:   }): Promise<SwWindowClient[]>;
 53:   openWindow(url: string): Promise<SwWindowClient | null>;
 54: }
 55: 
 56: interface SwRegistration extends ServiceWorkerRegistration {
 57:   showNotification(title: string, options?: NotificationOptions): Promise<void>;
 58: }
 59: 
 60: interface SwGlobalScope {
 61:   readonly location: Location;
 62:   readonly registration: SwRegistration;
 63:   readonly clients: SwClients;
 64:   skipWaiting(): Promise<void>;
 65:   addEventListener(
 66:     type: "install" | "activate",
 67:     listener: (event: SwExtendableEvent) => void,
 68:   ): void;
 69:   addEventListener(
 70:     type: "fetch",
 71:     listener: (event: SwFetchEvent) => void,
 72:   ): void;
 73:   addEventListener(
 74:     type: "message",
 75:     listener: (event: SwMessageEvent) => void,
 76:   ): void;
 77:   addEventListener(type: "push", listener: (event: SwPushEvent) => void): void;
 78:   addEventListener(
 79:     type: "notificationclick",
 80:     listener: (event: SwNotificationEvent) => void,
 81:   ): void;
 82: }
 83: 
 84: interface PushNotificationPayload {
 85:   title?: string;
 86:   body?: string;
 87:   icon?: string;
 88:   badge?: string;
 89:   url?: string;
 90:   tag?: string;
 91: }
 92: 
 93: const sw = globalThis as unknown as SwGlobalScope;
 94: const ACTIVE_CACHES = new Set([PWA_SHELL_CACHE, PWA_ASSET_CACHE]);
 95: 
 96: function isSafeCacheableResponse(response: Response): boolean {
 97:   return response.ok && response.type === "basic";
 98: }
 99: 
100: function resolveSameOriginUrl(rawUrl: unknown): string {
101:   if (typeof rawUrl !== "string" || !rawUrl.trim()) {
102:     return new URL("/", sw.location.origin).href;
103:   }
104: 
105:   try {
106:     const resolved = new URL(rawUrl, sw.location.origin);
107:     if (resolved.origin !== sw.location.origin) {
108:       return new URL("/", sw.location.origin).href;
109:     }
110: 
111:     return resolved.href;
112:   } catch {
113:     return new URL("/", sw.location.origin).href;
114:   }
115: }
116: 
117: async function precacheShell(): Promise<void> {
118:   const cache = await caches.open(PWA_SHELL_CACHE);
119: 
120:   await Promise.allSettled(
121:     PWA_PRECACHE_URLS.map(async (url) => {
122:       const request = new Request(url, { cache: "reload" });
123:       const response = await fetch(request);
124:       if (isSafeCacheableResponse(response)) {
125:         await cache.put(url, response);
126:       }
127:     }),
128:   );
129: }
130: 
131: async function cleanupLegacyCaches(): Promise<void> {
132:   const cacheNames = await caches.keys();
133:   await Promise.all(
134:     cacheNames
135:       .filter(
136:         (name) => name.startsWith(PWA_CACHE_PREFIX) && !ACTIVE_CACHES.has(name),
137:       )
138:       .map((name) => caches.delete(name)),
139:   );
140: }
141: 
142: async function handleNavigationRequest(request: Request): Promise<Response> {
143:   const requestUrl = new URL(request.url);
144: 
145:   try {
146:     const response = await fetch(request);
147:     if (
148:       requestUrl.pathname === PWA_OFFLINE_PATH &&
149:       isSafeCacheableResponse(response)
150:     ) {
151:       const shellCache = await caches.open(PWA_SHELL_CACHE);
152:       await shellCache.put(PWA_OFFLINE_PATH, response.clone());
153:     }
154:     return response;
155:   } catch {
156:     const cachedOffline = await caches.match(PWA_OFFLINE_PATH);
157:     return cachedOffline ?? Response.error();
158:   }
159: }
160: 
161: async function handleImmutableNextAsset(request: Request): Promise<Response> {
162:   const cache = await caches.open(PWA_ASSET_CACHE);
163:   const cached = await cache.match(request);
164:   if (cached) {
165:     return cached;
166:   }
167: 
168:   const response = await fetch(request);
169:   const cacheControl = response.headers.get("cache-control") ?? "";
170: 
171:   if (isSafeCacheableResponse(response) && cacheControl.includes("immutable")) {
172:     await cache.put(request, response.clone());
173:   }
174: 
175:   return response;
176: }
177: 
178: async function handleStaleWhileRevalidate(
179:   event: SwFetchEvent,
180:   request: Request,
181: ): Promise<Response> {
182:   const cache = await caches.open(PWA_ASSET_CACHE);
183:   const cached = await cache.match(request);
184: 
185:   const networkPromise = fetch(request)
186:     .then(async (response) => {
187:       if (isSafeCacheableResponse(response)) {
188:         await cache.put(request, response.clone());
189:       }
190:       return response;
191:     })
192:     .catch(() => undefined);
193: 
194:   if (cached) {
195:     event.waitUntil(networkPromise);
196:     return cached;
197:   }
198: 
199:   const networkResponse = await networkPromise;
200:   return networkResponse ?? Response.error();
201: }
202: 
203: async function handleNetworkFirstAsset(request: Request): Promise<Response> {
204:   const cache = await caches.open(PWA_ASSET_CACHE);
205: 
206:   try {
207:     const response = await fetch(request);
208:     if (isSafeCacheableResponse(response)) {
209:       await cache.put(request, response.clone());
210:     }
211:     return response;
212:   } catch {
213:     const cached = await cache.match(request);
214:     return cached ?? Response.error();
215:   }
216: }
217: 
218: sw.addEventListener("install", (event) => {
219:   event.waitUntil(
220:     (async () => {
221:       await precacheShell();
222:       // Activate immediately on initial install; subsequent updates wait for explicit prompt.
223:       if (!sw.registration.active) {
224:         await sw.skipWaiting();
225:       }
226:     })(),
227:   );
228: });
229: 
230: sw.addEventListener("activate", (event) => {
231:   event.waitUntil(
232:     (async () => {
233:       await cleanupLegacyCaches();
234:       await sw.clients.claim();
235:     })(),
236:   );
237: });
238: 
239: sw.addEventListener("fetch", (event) => {
240:   const { request } = event;
241: 
242:   if (request.method !== "GET" || request.headers.has("range")) {
243:     return;
244:   }
245: 
246:   const url = new URL(request.url);
247:   if (url.origin !== sw.location.origin) {
248:     return;
249:   }
250: 
251:   if (
252:     url.pathname.startsWith("/api/") ||
253:     url.pathname.startsWith(PWA_SW_PATH_PREFIX)
254:   ) {
255:     return;
256:   }
257: 
258:   if (request.mode === "navigate") {
259:     event.respondWith(handleNavigationRequest(request));
260:     return;
261:   }
262: 
263:   if (url.pathname.startsWith("/_next/static/")) {
264:     event.respondWith(handleImmutableNextAsset(request));
265:     return;
266:   }
267: 
268:   if (
269:     url.pathname.startsWith("/icons/") ||
270:     url.pathname.startsWith("/assets/")
271:   ) {
272:     event.respondWith(handleStaleWhileRevalidate(event, request));
273:     return;
274:   }
275: 
276:   if (url.pathname === "/manifest.webmanifest") {
277:     event.respondWith(handleNetworkFirstAsset(request));
278:   }
279: });
280: 
281: sw.addEventListener("message", (event) => {
282:   const data = event.data as { type?: string } | null;
283:   if (!data || typeof data.type !== "string") {
284:     return;
285:   }
286: 
287:   if (data.type === PWA_SW_MESSAGE_TYPES.SKIP_WAITING) {
288:     event.waitUntil(sw.skipWaiting());
289:     return;
290:   }
291: 
292:   if (data.type === PWA_SW_MESSAGE_TYPES.CLEAR_CACHES) {
293:     event.waitUntil(
294:       (async () => {
295:         await caches.delete(PWA_ASSET_CACHE);
296:         await precacheShell();
297:       })(),
298:     );
299:   }
300: });
301: 
302: sw.addEventListener("push", (event) => {
303:   if (!event.data) {
304:     return;
305:   }
306: 
307:   let payload: PushNotificationPayload;
308:   try {
309:     const parsed = event.data.json();
310:     payload =
311:       typeof parsed === "object" && parsed !== null
312:         ? (parsed as PushNotificationPayload)
313:         : { body: String(parsed) };
314:   } catch {
315:     payload = { body: event.data.text() };
316:   }
317: 
318:   const title = payload.title?.trim() || PWA_APP_NAME;
319:   const targetUrl = resolveSameOriginUrl(payload.url);
320: 
321:   event.waitUntil(
322:     sw.registration.showNotification(title, {
323:       body: payload.body ?? "",
324:       icon: payload.icon ?? PWA_NOTIFICATION_ICON_PATH,
325:       badge: payload.badge ?? PWA_NOTIFICATION_BADGE_PATH,
326:       tag: payload.tag,
327:       data: {
328:         url: targetUrl,
329:       },
330:     }),
331:   );
332: });
333: 
334: sw.addEventListener("notificationclick", (event) => {
335:   event.notification.close();
336: 
337:   const notificationData = event.notification.data as
338:     | { url?: unknown }
339:     | null
340:     | undefined;
341:   const targetUrl = resolveSameOriginUrl(notificationData?.url);
342: 
343:   event.waitUntil(
344:     (async () => {
345:       const windowClients = await sw.clients.matchAll({
346:         type: "window",
347:         includeUncontrolled: true,
348:       });
349: 
350:       for (const client of windowClients) {
351:         if (client.url === targetUrl) {
352:           await client.focus();
353:           return;
354:         }
355:       }
356: 
357:       const firstSameOrigin = windowClients.find((client) =>
358:         client.url.startsWith(sw.location.origin),
359:       );
360:       if (firstSameOrigin) {
361:         if (typeof firstSameOrigin.navigate === "function") {
362:           await firstSameOrigin.navigate(targetUrl);
363:         }
364:         await firstSameOrigin.focus();
365:         return;
366:       }
367: 
368:       await sw.clients.openWindow(targetUrl);
369:     })(),
370:   );
371: });
```

## File: src/features/pwa/lib/use-pwa.ts
```typescript
  1: "use client";
  2: 
  3: import * as React from "react";
  4: 
  5: import type { PwaNotificationPermission } from "@/pwa/lib/push";
  6: 
  7: export type PwaServiceWorkerStatus =
  8:   | "unsupported"
  9:   | "registering"
 10:   | "ready"
 11:   | "updating"
 12:   | "update-ready"
 13:   | "error";
 14: 
 15: export type PwaInstallStatus =
 16:   | "idle"
 17:   | "installing"
 18:   | "installed"
 19:   | "canceled"
 20:   | "error";
 21: 
 22: export type PwaInstallMethod =
 23:   | "installed"
 24:   | "web-install"
 25:   | "beforeinstallprompt"
 26:   | "ios-manual"
 27:   | "browser";
 28: 
 29: export interface BeforeInstallPromptEvent extends Event {
 30:   readonly platforms: string[];
 31:   readonly userChoice: Promise<{
 32:     outcome: "accepted" | "dismissed";
 33:     platform: string;
 34:   }>;
 35:   prompt(): Promise<void>;
 36: }
 37: 
 38: export interface PwaContextValue {
 39:   isOffline: boolean;
 40:   isStandalone: boolean;
 41:   isIOS: boolean;
 42:   canPromptInstall: boolean;
 43:   installMethod: PwaInstallMethod;
 44:   installStatus: PwaInstallStatus;
 45:   installStatusMessage: string;
 46:   swStatus: PwaServiceWorkerStatus;
 47:   swError: string | null;
 48:   hasUpdate: boolean;
 49:   isNotificationSupported: boolean;
 50:   notificationPermission: PwaNotificationPermission;
 51:   installApp: () => Promise<void>;
 52:   applyUpdate: () => void;
 53:   checkForUpdates: () => Promise<void>;
 54:   clearOfflineCache: () => Promise<void>;
 55:   sendTestNotification: () => Promise<boolean>;
 56: }
 57: 
 58: export const PwaContext = React.createContext<PwaContextValue | null>(null);
 59: 
 60: export function usePwa(): PwaContextValue {
 61:   const context = React.useContext(PwaContext);
 62:   if (!context) {
 63:     throw new Error("usePwa must be used within a PwaProvider.");
 64:   }
 65: 
 66:   return context;
 67: }
 68: 
 69: export function detectStandaloneMode(): boolean {
 70:   if (typeof window === "undefined") {
 71:     return false;
 72:   }
 73: 
 74:   const nav = window.navigator as Navigator & { standalone?: boolean };
 75:   return (
 76:     window.matchMedia("(display-mode: standalone)").matches ||
 77:     window.matchMedia("(display-mode: window-controls-overlay)").matches ||
 78:     nav.standalone === true ||
 79:     document.referrer.startsWith("android-app://")
 80:   );
 81: }
 82: 
 83: export function detectIOSDevice(): boolean {
 84:   if (typeof window === "undefined") {
 85:     return false;
 86:   }
 87: 
 88:   const win = window as Window & { MSStream?: unknown };
 89:   const ua = window.navigator.userAgent;
 90:   const isLegacyIOS = /iPad|iPhone|iPod/.test(ua);
 91:   const isIPadOS =
 92:     window.navigator.platform === "MacIntel" &&
 93:     window.navigator.maxTouchPoints > 1;
 94: 
 95:   return (isLegacyIOS || isIPadOS) && !win.MSStream;
 96: }
 97: 
 98: export function detectWebInstallSupport(): boolean {
 99:   if (typeof window === "undefined" || typeof Navigator === "undefined") {
100:     return false;
101:   }
102: 
103:   const navProto = Navigator.prototype as Navigator & {
104:     install?: unknown;
105:   };
106:   return typeof navProto.install === "function";
107: }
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
 10: model User {
 11:   id            String       @id
 12:   name          String
 13:   email         String
 14:   emailVerified Boolean      @default(false)
 15:   image         String?
 16:   createdAt     DateTime     @default(now())
 17:   updatedAt     DateTime     @updatedAt
 18:   sessions      Session[]
 19:   accounts      Account[]
 20:   members       Member[]
 21:   invitations   Invitation[]
 22: 
 23:   @@unique([email])
 24:   @@map("user")
 25: }
 26: 
 27: model Session {
 28:   id                   String   @id
 29:   expiresAt            DateTime
 30:   token                String
 31:   createdAt            DateTime @default(now())
 32:   updatedAt            DateTime @updatedAt
 33:   ipAddress            String?
 34:   userAgent            String?
 35:   userId               String
 36:   user                 User     @relation(fields: [userId], references: [id], onDelete: Cascade)
 37:   activeOrganizationId String?
 38: 
 39:   @@unique([token])
 40:   @@index([userId])
 41:   @@map("session")
 42: }
 43: 
 44: model Account {
 45:   id                    String    @id
 46:   accountId             String
 47:   providerId            String
 48:   userId                String
 49:   user                  User      @relation(fields: [userId], references: [id], onDelete: Cascade)
 50:   accessToken           String?
 51:   refreshToken          String?
 52:   idToken               String?
 53:   accessTokenExpiresAt  DateTime?
 54:   refreshTokenExpiresAt DateTime?
 55:   scope                 String?
 56:   password              String?
 57:   createdAt             DateTime  @default(now())
 58:   updatedAt             DateTime  @updatedAt
 59: 
 60:   @@index([userId])
 61:   @@map("account")
 62: }
 63: 
 64: model Verification {
 65:   id         String   @id
 66:   identifier String
 67:   value      String
 68:   expiresAt  DateTime
 69:   createdAt  DateTime @default(now())
 70:   updatedAt  DateTime @updatedAt
 71: 
 72:   @@index([identifier])
 73:   @@map("verification")
 74: }
 75: 
 76: model Organization {
 77:   id          String       @id
 78:   name        String
 79:   slug        String
 80:   logo        String?
 81:   createdAt   DateTime
 82:   metadata    String?
 83:   members     Member[]
 84:   invitations Invitation[]
 85: 
 86:   @@unique([slug])
 87:   @@map("organization")
 88: }
 89: 
 90: model Member {
 91:   id             String       @id
 92:   organizationId String
 93:   organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
 94:   userId         String
 95:   user           User         @relation(fields: [userId], references: [id], onDelete: Cascade)
 96:   role           String       @default("member")
 97:   createdAt      DateTime
 98: 
 99:   @@index([organizationId])
100:   @@index([userId])
101:   @@map("member")
102: }
103: 
104: model Invitation {
105:   id             String       @id
106:   organizationId String
107:   organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
108:   email          String
109:   role           String?
110:   status         String       @default("pending")
111:   expiresAt      DateTime
112:   createdAt      DateTime     @default(now())
113:   inviterId      String
114:   user           User         @relation(fields: [inviterId], references: [id], onDelete: Cascade)
115: 
116:   @@index([organizationId])
117:   @@index([email])
118:   @@map("invitation")
119: }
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

## File: src/app/auth/page.tsx
```typescript
 1: import type { Metadata } from "next";
 2: import { redirect } from "next/navigation";
 3: import { Suspense } from "react";
 4: 
 5: import { AuthLayout } from "@/auth/components/auth-layout";
 6: import { AuthPanel, AuthPanelFallback } from "@/auth/components/auth-panel";
 7: import { getServerSession } from "@/auth/lib/get-server-session";
 8: import { sanitizeCallbackURL, takeFirstQueryValue } from "@/auth/lib/providers";
 9: 
10: export const metadata: Metadata = {
11:   title: "Sign in",
12: };
13: 
14: async function AuthContent({
15:   searchParams,
16: }: Pick<PageProps<"/auth">, "searchParams">) {
17:   const [session, resolvedSearchParams] = await Promise.all([
18:     getServerSession(),
19:     searchParams,
20:   ]);
21: 
22:   if (session) {
23:     const callbackURL = sanitizeCallbackURL(
24:       takeFirstQueryValue(resolvedSearchParams.callbackURL),
25:     );
26:     redirect(callbackURL);
27:   }
28: 
29:   return <AuthPanel />;
30: }
31: 
32: export default function AuthPage(props: PageProps<"/auth">) {
33:   return (
34:     <AuthLayout>
35:       <Suspense fallback={<AuthPanelFallback />}>
36:         <AuthContent searchParams={props.searchParams} />
37:       </Suspense>
38:     </AuthLayout>
39:   );
40: }
```

## File: src/app/offline/page.tsx
```typescript
 1: import type { Metadata } from "next";
 2: 
 3: import { OfflinePageView } from "@/components/offline-page-view";
 4: 
 5: export const metadata: Metadata = {
 6:   title: "Offline",
 7:   description:
 8:     "Live connectivity status, automatic request recovery, and offline cache controls for SketchBoard.",
 9: };
10: 
11: export default function OfflinePage() {
12:   return <OfflinePageView />;
13: }
```

## File: src/components/ui/button.tsx
```typescript
 1: import { Button as ButtonPrimitive } from "@base-ui/react/button";
 2: import { cva, type VariantProps } from "class-variance-authority";
 3: import type { ComponentProps } from "react";
 4: 
 5: import { cn } from "@/lib/utils";
 6: 
 7: export const buttonVariants = cva(
 8:   [
 9:     "inline-flex max-w-full cursor-pointer items-center justify-center border text-center font-medium tracking-[-0.01em]",
10:     "[-webkit-tap-highlight-color:transparent]",
11:     "transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out",
12:     "motion-reduce:transition-[color,background-color,border-color,box-shadow]",
13:     "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground forced-colors:focus-visible:outline-[Highlight]",
14:     "disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
15:     "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.125em]",
16:   ],
17:   {
18:     variants: {
19:       variant: {
20:         primary:
21:           "border-transparent bg-primary text-primary-foreground shadow-xs forced-colors:border-[ButtonText] not-disabled:not-data-disabled:not-aria-disabled:hover:bg-primary/90",
22:         accent:
23:           "border-transparent bg-accent text-accent-foreground shadow-xs forced-colors:border-[ButtonText] not-disabled:not-data-disabled:not-aria-disabled:hover:bg-accent-hover",
24:         secondary:
25:           "border-border-strong bg-card text-foreground shadow-xs forced-colors:border-[ButtonText] not-disabled:not-data-disabled:not-aria-disabled:hover:border-foreground/70 not-disabled:not-data-disabled:not-aria-disabled:hover:bg-paper",
26:         outline:
27:           "border-border-strong bg-transparent text-foreground forced-colors:border-[ButtonText] not-disabled:not-data-disabled:not-aria-disabled:hover:border-foreground/70 not-disabled:not-data-disabled:not-aria-disabled:hover:bg-paper",
28:         ghost:
29:           "border-transparent bg-transparent text-foreground not-disabled:not-data-disabled:not-aria-disabled:hover:bg-paper forced-colors:not-disabled:not-data-disabled:not-aria-disabled:hover:border-[ButtonText]",
30:       },
31:       size: {
32:         sm: "min-h-9 gap-1.5 rounded-lg px-3.5 py-1.5 text-sm",
33:         md: "min-h-10 gap-2 rounded-xl px-5 py-2 text-sm",
34:         lg: "min-h-11 gap-2 rounded-xl px-6 py-2.5 text-base",
35:         "icon-sm": "size-9 shrink-0 rounded-lg p-0 text-sm",
36:         icon: "size-10 shrink-0 rounded-xl p-0 text-sm",
37:         "icon-lg": "size-11 shrink-0 rounded-xl p-0 text-base",
38:       },
39:       static: {
40:         false:
41:           "motion-safe:not-disabled:not-data-disabled:not-aria-disabled:active:scale-[0.96]",
42:         true: "",
43:       },
44:     },
45:     defaultVariants: {
46:       variant: "primary",
47:       size: "md",
48:       static: false,
49:     },
50:   },
51: );
52: 
53: type ButtonVariantProps = VariantProps<typeof buttonVariants>;
54: 
55: export type ButtonVariant = NonNullable<ButtonVariantProps["variant"]>;
56: export type ButtonSize = NonNullable<ButtonVariantProps["size"]>;
57: 
58: export type ButtonProps = ComponentProps<typeof ButtonPrimitive> &
59:   ButtonVariantProps;
60: 
61: export function Button({
62:   className,
63:   variant,
64:   size,
65:   static: isStatic,
66:   ...props
67: }: ButtonProps) {
68:   const variantClasses = buttonVariants({
69:     variant,
70:     size,
71:     static: isStatic,
72:   });
73: 
74:   const resolvedClassName =
75:     typeof className === "function"
76:       ? (state: ButtonPrimitive.State) => cn(variantClasses, className(state))
77:       : cn(variantClasses, className);
78: 
79:   return (
80:     <ButtonPrimitive
81:       data-slot="button"
82:       className={resolvedClassName}
83:       {...props}
84:     />
85:   );
86: }
```

## File: src/components/home-auth-card.tsx
```typescript
  1: import {
  2:   AlertCircleIcon,
  3:   CheckmarkCircle02Icon,
  4:   LogInIcon,
  5: } from "@hugeicons/core-free-icons";
  6: import Image from "next/image";
  7: import Link from "next/link";
  8: 
  9: import { SignOutButton } from "@/auth/components/sign-out-button";
 10: import { getServerSession } from "@/auth/lib/get-server-session";
 11: import { buttonVariants } from "@/components/ui/button";
 12: import { Icon } from "@/components/ui/icon";
 13: 
 14: function formatExpiry(date: Date): string {
 15:   return `${new Intl.DateTimeFormat("en-US", {
 16:     dateStyle: "medium",
 17:     timeStyle: "short",
 18:     timeZone: "UTC",
 19:   }).format(new Date(date))} UTC`;
 20: }
 21: 
 22: function getUserInitial(name: string, email: string): string {
 23:   const source = name.trim() || email.trim();
 24:   return source ? source[0].toUpperCase() : "?";
 25: }
 26: 
 27: export async function HomeAuthCard() {
 28:   const session = await getServerSession();
 29: 
 30:   if (!session) {
 31:     return (
 32:       <article
 33:         aria-labelledby="home-auth-heading"
 34:         className="w-full rounded-2xl border border-border bg-card p-6"
 35:       >
 36:         <header className="space-y-1.5">
 37:           <h2
 38:             id="home-auth-heading"
 39:             className="text-balance text-lg font-semibold tracking-tight text-foreground"
 40:           >
 41:             Not signed in
 42:           </h2>
 43:           <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
 44:             Sign in with Google or GitHub to preview your active session
 45:             details.
 46:           </p>
 47:         </header>
 48: 
 49:         <footer className="mt-5 flex flex-wrap items-center gap-3">
 50:           <Link
 51:             href="/auth"
 52:             className={buttonVariants({ variant: "primary", size: "md" })}
 53:           >
 54:             <Icon icon={LogInIcon} size={18} strokeWidth={2} />
 55:             <span>Sign in</span>
 56:           </Link>
 57:         </footer>
 58:       </article>
 59:     );
 60:   }
 61: 
 62:   const { user, session: activeSession } = session;
 63:   const expiresLabel = formatExpiry(activeSession.expiresAt);
 64:   const initial = getUserInitial(user.name, user.email);
 65: 
 66:   return (
 67:     <article
 68:       aria-labelledby="home-auth-heading"
 69:       className="w-full rounded-2xl border border-border bg-card p-6"
 70:     >
 71:       <header className="flex flex-wrap items-start justify-between gap-4">
 72:         <div className="flex min-w-0 items-center gap-3.5">
 73:           {user.image ? (
 74:             <Image
 75:               src={user.image}
 76:               alt=""
 77:               width={44}
 78:               height={44}
 79:               unoptimized
 80:               referrerPolicy="no-referrer"
 81:               className="size-11 shrink-0 rounded-full object-cover outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
 82:             />
 83:           ) : (
 84:             <span
 85:               aria-hidden="true"
 86:               className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-paper text-sm font-semibold text-foreground"
 87:             >
 88:               {initial}
 89:             </span>
 90:           )}
 91: 
 92:           <div className="min-w-0 space-y-0.5">
 93:             <h2
 94:               id="home-auth-heading"
 95:               className="wrap-break-word text-base font-semibold tracking-tight text-foreground"
 96:             >
 97:               {user.name}
 98:             </h2>
 99:             <p className="break-all text-sm text-muted-foreground">
100:               <bdi>{user.email}</bdi>
101:             </p>
102:           </div>
103:         </div>
104: 
105:         <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-2.5 py-1 text-xs font-medium text-foreground">
106:           <Icon
107:             icon={user.emailVerified ? CheckmarkCircle02Icon : AlertCircleIcon}
108:             size={14}
109:             strokeWidth={2}
110:             className={user.emailVerified ? "text-foreground" : "text-accent"}
111:           />
112:           <span>{user.emailVerified ? "Verified" : "Unverified"}</span>
113:         </span>
114:       </header>
115: 
116:       <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
117:         <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
118:           <dt className="text-xs font-medium text-muted-foreground">User ID</dt>
119:           <dd className="break-all font-mono text-xs text-foreground">
120:             <bdi>{user.id}</bdi>
121:           </dd>
122:         </div>
123: 
124:         <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
125:           <dt className="text-xs font-medium text-muted-foreground">
126:             Session ID
127:           </dt>
128:           <dd className="break-all font-mono text-xs text-foreground">
129:             <bdi>{activeSession.id}</bdi>
130:           </dd>
131:         </div>
132: 
133:         <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
134:           <dt className="text-xs font-medium text-muted-foreground">Expires</dt>
135:           <dd className="text-xs text-foreground tabular-nums">
136:             {expiresLabel}
137:           </dd>
138:         </div>
139: 
140:         <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
141:           <dt className="text-xs font-medium text-muted-foreground">
142:             Active organization
143:           </dt>
144:           <dd className="break-all font-mono text-xs text-foreground">
145:             <bdi>{activeSession.activeOrganizationId ?? "None"}</bdi>
146:           </dd>
147:         </div>
148:       </dl>
149: 
150:       <footer className="mt-6">
151:         <SignOutButton />
152:       </footer>
153:     </article>
154:   );
155: }
156: 
157: export function HomeAuthCardFallback() {
158:   return (
159:     <section
160:       aria-busy="true"
161:       aria-label="Loading session details"
162:       className="w-full rounded-2xl border border-border bg-card p-6"
163:     >
164:       <div className="flex items-center gap-3.5">
165:         <div className="size-11 shrink-0 rounded-full bg-paper" />
166:         <div className="flex-1 space-y-2">
167:           <div className="h-4 w-36 rounded-md bg-paper" />
168:           <div className="h-3.5 w-48 max-w-full rounded-md bg-paper" />
169:         </div>
170:       </div>
171: 
172:       <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
173:         <div className="h-14 rounded-xl bg-paper" />
174:         <div className="h-14 rounded-xl bg-paper" />
175:       </div>
176:     </section>
177:   );
178: }
```

## File: src/components/max-width-wrapper.tsx
```typescript
 1: import type { ComponentPropsWithoutRef } from "react";
 2: 
 3: import { cn } from "@/lib/utils";
 4: 
 5: type MaxWidthWrapperProps = ComponentPropsWithoutRef<"div"> & {
 6:   as?: "div" | "main" | "section";
 7: };
 8: 
 9: export function MaxWidthWrapper({
10:   as = "div",
11:   children,
12:   className,
13:   ...props
14: }: MaxWidthWrapperProps) {
15:   const Component = as;
16: 
17:   return (
18:     <Component
19:       className={cn("relative mx-auto max-w-screen-2xl", className)}
20:       {...props}
21:     >
22:       {children}
23:     </Component>
24:   );
25: }
```

## File: src/components/theme-switcher.tsx
```typescript
 1: "use client";
 2: 
 3: import * as React from "react";
 4: 
 5: import { cn } from "@/lib/utils";
 6: import { useThemeToggle } from "@/providers/theme-provider-wrapper";
 7: 
 8: export function ThemeSwitcher({
 9:   className,
10:   onClick,
11:   ...props
12: }: React.ComponentPropsWithoutRef<"button">) {
13:   const { isDark, toggleTheme } = useThemeToggle();
14:   const [mounted, setMounted] = React.useState(false);
15: 
16:   React.useEffect(() => {
17:     setMounted(true);
18:   }, []);
19: 
20:   const renderIsDark = mounted ? isDark : false;
21: 
22:   return (
23:     <button
24:       type="button"
25:       role="switch"
26:       aria-checked={renderIsDark}
27:       onClick={(e) => {
28:         onClick?.(e);
29:         if (!e.defaultPrevented) {
30:           toggleTheme();
31:         }
32:       }}
33:       className={cn(
34:         "flex w-full cursor-pointer items-center gap-3 rounded-md border border-border bg-card px-3 py-2.5 text-start [-webkit-tap-highlight-color:transparent] transition-colors duration-150 ease-out hover:border-border-strong hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-50",
35:         className,
36:       )}
37:       {...props}
38:     >
39:       <span className="flex-1 text-sm font-medium text-foreground">
40:         Dark mode
41:       </span>
42: 
43:       <span
44:         aria-hidden="true"
45:         className={cn(
46:           "flex h-5 w-9 shrink-0 items-center rounded-full border px-0.5 forced-colors:border-[ButtonText]",
47:           mounted &&
48:             "transition-[background-color,border-color] duration-150 ease-out motion-reduce:transition-none",
49:           renderIsDark
50:             ? "border-transparent bg-primary"
51:             : "border-border-strong bg-paper",
52:         )}
53:       >
54:         <span
55:           className={cn(
56:             "size-3.5 rounded-full forced-colors:bg-[ButtonText]",
57:             mounted &&
58:               "transition-transform duration-150 ease-out motion-reduce:transition-none",
59:             renderIsDark
60:               ? "translate-x-4 rtl:-translate-x-4 bg-primary-foreground"
61:               : "translate-x-0 bg-foreground",
62:           )}
63:         />
64:       </span>
65:     </button>
66:   );
67: }
```

## File: src/features/auth/components/auth-panel.tsx
```typescript
  1: "use client";
  2: 
  3: import { AlertCircleIcon } from "@hugeicons/core-free-icons";
  4: import { useSearchParams } from "next/navigation";
  5: 
  6: import {
  7:   getAuthErrorMessage,
  8:   SOCIAL_PROVIDERS,
  9:   sanitizeCallbackURL,
 10: } from "@/auth/lib/providers";
 11: import { useSocialSignIn } from "@/auth/lib/use-client-session";
 12: import { Button } from "@/components/ui/button";
 13: import { Icon } from "@/components/ui/icon";
 14: 
 15: export function AuthPanel() {
 16:   const searchParams = useSearchParams();
 17:   const {
 18:     mutate: signInWithProvider,
 19:     isRedirecting,
 20:     variables,
 21:     error: mutationError,
 22:     reset,
 23:   } = useSocialSignIn();
 24: 
 25:   const callbackURL = sanitizeCallbackURL(searchParams.get("callbackURL"));
 26:   const errorMessage = getAuthErrorMessage(
 27:     searchParams.get("error"),
 28:     mutationError,
 29:   );
 30:   const activeProvider = isRedirecting ? variables?.provider : undefined;
 31: 
 32:   return (
 33:     <section aria-labelledby="auth-heading" className="w-full space-y-6">
 34:       <header className="space-y-2">
 35:         <h1
 36:           id="auth-heading"
 37:           className="text-balance text-2xl font-semibold tracking-tight text-foreground"
 38:         >
 39:           Welcome to SketchBoard
 40:         </h1>
 41:         <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
 42:           Sign in with Google or GitHub to open your workspace.
 43:         </p>
 44:       </header>
 45: 
 46:       <div className="flex flex-col gap-3">
 47:         {SOCIAL_PROVIDERS.map(({ id, label, icon }) => {
 48:           const isCurrent = activeProvider === id;
 49: 
 50:           return (
 51:             <Button
 52:               key={id}
 53:               type="button"
 54:               variant="secondary"
 55:               size="lg"
 56:               className="w-full justify-center gap-2.5"
 57:               disabled={isRedirecting}
 58:               focusableWhenDisabled
 59:               onClick={() => {
 60:                 if (isRedirecting) {
 61:                   return;
 62:                 }
 63:                 reset();
 64:                 signInWithProvider({ provider: id, callbackURL });
 65:               }}
 66:             >
 67:               {isCurrent ? (
 68:                 <span
 69:                   aria-hidden="true"
 70:                   className="size-4 shrink-0 animate-spin rounded-full border-2 border-current/25 border-t-current motion-reduce:[animation-duration:6s]"
 71:                 />
 72:               ) : (
 73:                 <Icon icon={icon} size={18} strokeWidth={2} />
 74:               )}
 75:               <span>{label}</span>
 76:             </Button>
 77:           );
 78:         })}
 79:       </div>
 80: 
 81:       <output className="sr-only">
 82:         {activeProvider
 83:           ? `Redirecting to ${activeProvider === "google" ? "Google" : "GitHub"}…`
 84:           : ""}
 85:       </output>
 86: 
 87:       <div role="alert" aria-atomic="true">
 88:         {errorMessage ? (
 89:           <div className="flex items-start gap-2.5 rounded-xl border border-accent bg-card px-3.5 py-2.5 text-sm leading-relaxed text-foreground">
 90:             <Icon
 91:               icon={AlertCircleIcon}
 92:               size={18}
 93:               className="mt-0.5 shrink-0 text-accent"
 94:             />
 95:             <span>{errorMessage}</span>
 96:           </div>
 97:         ) : null}
 98:       </div>
 99:     </section>
100:   );
101: }
102: 
103: export function AuthPanelFallback() {
104:   return (
105:     <section
106:       aria-busy="true"
107:       aria-label="Loading sign-in options"
108:       className="w-full space-y-6"
109:     >
110:       <div className="space-y-2">
111:         <div className="h-8 w-56 rounded-md bg-paper" />
112:         <div className="h-5 w-72 max-w-full rounded-md bg-paper" />
113:       </div>
114: 
115:       <div className="flex flex-col gap-3">
116:         <div className="h-11 w-full rounded-xl border border-border bg-card" />
117:         <div className="h-11 w-full rounded-xl border border-border bg-card" />
118:       </div>
119:     </section>
120:   );
121: }
```

## File: src/features/auth/components/sign-out-button.tsx
```typescript
 1: "use client";
 2: 
 3: import { AlertCircleIcon, Logout01Icon } from "@hugeicons/core-free-icons";
 4: import { useRouter } from "next/navigation";
 5: 
 6: import { useSignOut } from "@/auth/lib/use-client-session";
 7: import { Button } from "@/components/ui/button";
 8: import { Icon } from "@/components/ui/icon";
 9: 
10: export function SignOutButton() {
11:   const router = useRouter();
12:   const { mutate: signOutUser, isPending, error, reset } = useSignOut();
13: 
14:   return (
15:     <div className="flex flex-col items-start gap-2.5">
16:       <Button
17:         type="button"
18:         variant="secondary"
19:         size="md"
20:         disabled={isPending}
21:         focusableWhenDisabled
22:         onClick={() => {
23:           if (isPending) {
24:             return;
25:           }
26:           reset();
27:           signOutUser(undefined, {
28:             onSuccess: () => {
29:               router.refresh();
30:             },
31:           });
32:         }}
33:       >
34:         {isPending ? (
35:           <span
36:             aria-hidden="true"
37:             className="size-4 shrink-0 animate-spin rounded-full border-2 border-current/25 border-t-current motion-reduce:[animation-duration:6s]"
38:           />
39:         ) : (
40:           <Icon icon={Logout01Icon} size={18} strokeWidth={2} />
41:         )}
42:         <span>Sign out</span>
43:       </Button>
44: 
45:       <output className="sr-only">
46:         {isPending ? "Signing out of SketchBoard…" : ""}
47:       </output>
48: 
49:       <div role="alert" aria-atomic="true">
50:         {error ? (
51:           <div className="flex items-start gap-2 rounded-xl border border-accent bg-paper px-3 py-2 text-xs leading-relaxed text-foreground">
52:             <Icon
53:               icon={AlertCircleIcon}
54:               size={16}
55:               className="mt-0.5 shrink-0 text-accent"
56:             />
57:             <span>Unable to sign out. Try again.</span>
58:           </div>
59:         ) : null}
60:       </div>
61:     </div>
62:   );
63: }
```

## File: src/features/auth/lib/auth-client.ts
```typescript
 1: import {
 2:   inferAdditionalFields,
 3:   organizationClient,
 4: } from "better-auth/client/plugins";
 5: import { createAuthClient } from "better-auth/react";
 6: 
 7: import type { Auth } from "@/auth/lib/auth";
 8: 
 9: export const authClient = createAuthClient({
10:   plugins: [inferAdditionalFields<Auth>(), organizationClient()],
11: });
12: 
13: export const { signIn, signOut, useSession, getSession } = authClient;
14: 
15: export type ClientSession = typeof authClient.$Infer.Session;
16: export type ClientUser = ClientSession["user"];
17: export type SocialSignInInput = Parameters<typeof authClient.signIn.social>[0];
18: export type SocialSignInResult = Awaited<
19:   ReturnType<typeof authClient.signIn.social>
20: >;
```

## File: src/features/auth/lib/get-server-session.ts
```typescript
 1: import "server-only";
 2: 
 3: import { headers } from "next/headers";
 4: import { cache } from "react";
 5: 
 6: import { type AuthSession, auth } from "@/auth/lib/auth";
 7: 
 8: export const getServerSession = cache(
 9:   async (): Promise<AuthSession | null> =>
10:     auth.api.getSession({ headers: await headers() }),
11: );
12: 
13: export type ServerSession = AuthSession | null;
```

## File: src/features/auth/lib/providers.ts
```typescript
 1: import { GithubIcon, GoogleIcon } from "@hugeicons/core-free-icons";
 2: 
 3: import type { AuthSocialProvider } from "@/auth/lib/auth";
 4: import type { IconType } from "@/components/ui/icon";
 5: 
 6: export const DEFAULT_AUTH_CALLBACK_URL = "/";
 7: export const AUTH_ERROR_CALLBACK_URL = "/auth?error=oauth";
 8: 
 9: export interface SocialProviderItem {
10:   id: AuthSocialProvider;
11:   label: string;
12:   icon: IconType;
13: }
14: 
15: export const SOCIAL_PROVIDERS: readonly SocialProviderItem[] = [
16:   {
17:     id: "google",
18:     label: "Continue with Google",
19:     icon: GoogleIcon,
20:   },
21:   {
22:     id: "github",
23:     label: "Continue with GitHub",
24:     icon: GithubIcon,
25:   },
26: ] as const;
27: 
28: export function takeFirstQueryValue(
29:   value: string | string[] | undefined,
30: ): string | undefined {
31:   return Array.isArray(value) ? value[0] : value;
32: }
33: 
34: export function sanitizeCallbackURL(raw?: string | null): string {
35:   if (!raw) {
36:     return DEFAULT_AUTH_CALLBACK_URL;
37:   }
38: 
39:   const trimmed = raw.trim();
40:   if (
41:     !trimmed.startsWith("/") ||
42:     trimmed.startsWith("//") ||
43:     trimmed.startsWith("/\\")
44:   ) {
45:     return DEFAULT_AUTH_CALLBACK_URL;
46:   }
47: 
48:   try {
49:     const parsed = new URL(trimmed, "http://localhost");
50:     if (parsed.origin !== "http://localhost") {
51:       return DEFAULT_AUTH_CALLBACK_URL;
52:     }
53: 
54:     return `${parsed.pathname}${parsed.search}${parsed.hash}`;
55:   } catch {
56:     return DEFAULT_AUTH_CALLBACK_URL;
57:   }
58: }
59: 
60: export function getAuthErrorMessage(
61:   errorCode?: string | null,
62:   mutationError?: Error | null,
63: ): string | null {
64:   if (mutationError) {
65:     return "Unable to start sign-in. Check your connection and try again.";
66:   }
67: 
68:   if (!errorCode) {
69:     return null;
70:   }
71: 
72:   switch (errorCode) {
73:     case "access_denied":
74:       return "Sign-in was canceled. Choose a provider to try again.";
75:     case "account_not_linked":
76:       return "This email is linked to a different provider. Sign in with that provider instead.";
77:     case "unable_to_create_user":
78:       return "Unable to finish setting up your account. Try again.";
79:     default:
80:       return "Unable to sign in. Choose a provider to try again.";
81:   }
82: }
```

## File: src/features/auth/lib/use-client-session.ts
```typescript
  1: "use client";
  2: 
  3: import {
  4:   queryOptions,
  5:   useMutation,
  6:   useQuery,
  7:   useQueryClient,
  8: } from "@tanstack/react-query";
  9: import * as React from "react";
 10: 
 11: import type { AuthSocialProvider } from "@/auth/lib/auth";
 12: import {
 13:   type ClientSession,
 14:   getSession,
 15:   type SocialSignInInput,
 16:   signIn,
 17:   signOut,
 18: } from "@/auth/lib/auth-client";
 19: import {
 20:   AUTH_ERROR_CALLBACK_URL,
 21:   sanitizeCallbackURL,
 22: } from "@/auth/lib/providers";
 23: 
 24: export const authKeys = {
 25:   all: ["auth"] as const,
 26:   session: () => [...authKeys.all, "session"] as const,
 27: };
 28: 
 29: export function sessionQueryOptions() {
 30:   return queryOptions<ClientSession | null>({
 31:     queryKey: authKeys.session(),
 32:     queryFn: async () => {
 33:       const response = await getSession();
 34:       if (response.error) {
 35:         throw new Error(
 36:           response.error.message ?? "Unable to load active session.",
 37:         );
 38:       }
 39: 
 40:       return response.data ?? null;
 41:     },
 42:   });
 43: }
 44: 
 45: export type SocialSignInVariables = Omit<
 46:   SocialSignInInput,
 47:   "provider" | "callbackURL" | "errorCallbackURL"
 48: > & {
 49:   provider: AuthSocialProvider;
 50:   callbackURL?: string;
 51: };
 52: 
 53: export function useClientSession() {
 54:   const { data, isPending, error, refetch } = useQuery(sessionQueryOptions());
 55: 
 56:   return React.useMemo(
 57:     () => ({
 58:       session: data?.session ?? null,
 59:       user: data?.user ?? null,
 60:       isAuthenticated: Boolean(data?.session),
 61:       isPending,
 62:       error,
 63:       refetch,
 64:     }),
 65:     [data, isPending, error, refetch],
 66:   );
 67: }
 68: 
 69: export function useSocialSignIn() {
 70:   const mutation = useMutation({
 71:     mutationFn: async ({
 72:       provider,
 73:       callbackURL,
 74:       ...rest
 75:     }: SocialSignInVariables) => {
 76:       const response = await signIn.social({
 77:         ...rest,
 78:         provider,
 79:         callbackURL: sanitizeCallbackURL(callbackURL),
 80:         errorCallbackURL: AUTH_ERROR_CALLBACK_URL,
 81:       });
 82: 
 83:       if (response.error) {
 84:         throw new Error(
 85:           response.error.message ?? "Unable to initiate social sign-in.",
 86:         );
 87:       }
 88: 
 89:       return response.data;
 90:     },
 91:   });
 92: 
 93:   const resetMutation = mutation.reset;
 94: 
 95:   React.useEffect(() => {
 96:     const handlePageShow = (event: PageTransitionEvent) => {
 97:       if (event.persisted) {
 98:         resetMutation();
 99:       }
100:     };
101: 
102:     window.addEventListener("pageshow", handlePageShow);
103:     return () => window.removeEventListener("pageshow", handlePageShow);
104:   }, [resetMutation]);
105: 
106:   const isRedirecting =
107:     mutation.isPending ||
108:     Boolean(mutation.data?.redirect && mutation.data?.url);
109: 
110:   return {
111:     ...mutation,
112:     isRedirecting,
113:   };
114: }
115: 
116: export function useSignOut() {
117:   const queryClient = useQueryClient();
118: 
119:   return useMutation({
120:     mutationFn: async () => {
121:       const response = await signOut();
122:       if (response.error) {
123:         throw new Error(response.error.message ?? "Unable to sign out.");
124:       }
125: 
126:       return response.data;
127:     },
128:     onSuccess: async () => {
129:       queryClient.setQueryData(authKeys.session(), null);
130:       await queryClient.invalidateQueries({ queryKey: authKeys.all });
131:     },
132:   });
133: }
```

## File: src/lib/fonts.ts
```typescript
 1: import { Geist, Geist_Mono } from "next/font/google";
 2: 
 3: const geistSans = Geist({
 4:   variable: "--font-geist-sans",
 5:   subsets: ["latin"],
 6:   style: ["normal", "italic"],
 7: });
 8: 
 9: const geistMono = Geist_Mono({
10:   variable: "--font-geist-mono",
11:   subsets: ["latin"],
12: });
13: 
14: export { geistSans, geistMono };
```

## File: src/providers/query-provider.tsx
```typescript
 1: "use client";
 2: 
 3: import {
 4:   environmentManager,
 5:   QueryClient,
 6:   QueryClientProvider,
 7: } from "@tanstack/react-query";
 8: import type { ReactNode } from "react";
 9: 
10: function makeQueryClient() {
11:   return new QueryClient({
12:     defaultOptions: {
13:       queries: {
14:         staleTime: 60 * 1000,
15:         retry: false,
16:       },
17:     },
18:   });
19: }
20: 
21: let browserQueryClient: QueryClient | undefined;
22: 
23: function getQueryClient() {
24:   if (environmentManager.isServer()) {
25:     return makeQueryClient();
26:   }
27: 
28:   if (!browserQueryClient) {
29:     browserQueryClient = makeQueryClient();
30:   }
31: 
32:   return browserQueryClient;
33: }
34: 
35: export function QueryProvider({ children }: { children: ReactNode }) {
36:   const queryClient = getQueryClient();
37: 
38:   return (
39:     <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
40:   );
41: }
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

## File: AGENTS.md
```markdown
1: <!-- NEXT-AGENTS-MD-START -->[Next.js Docs Index]|root: ./node_modules/next/dist/docs|STOP. What you remember about Next.js is WRONG for this project. Always search docs and read before any task.|If docs missing, run this command from this file's directory: npx @next/codemod agents-md --output AGENTS.md|01-app:{04-glossary.md}|01-app/01-getting-started:{01-installation.md,02-project-structure.md,03-layouts-and-pages.md,04-linking-and-navigating.md,05-server-and-client-components.md,06-fetching-data.md,07-mutating-data.md,08-caching.md,09-revalidating.md,10-error-handling.md,11-css.md,12-images.md,13-fonts.md,14-metadata-and-og-images.md,15-route-handlers.md,16-proxy.md,17-deploying.md,18-upgrading.md}|01-app/02-guides:{adopting-partial-prefetching.md,ai-agents.md,analytics.md,authentication-with-cache-components.md,authentication.md,backend-for-frontend.md,building.md,caching-without-cache-components.md,cdn-caching.md,ci-build-caching.md,content-security-policy.md,css-in-js.md,custom-server.md,data-security.md,debugging.md,deploying-to-platforms.md,draft-mode.md,environment-variables.md,forms.md,how-revalidation-works.md,incremental-static-regeneration-cache-components.md,incremental-static-regeneration.md,instant-navigation.md,instrumentation.md,interactive-apps.md,internationalization.md,json-ld.md,keeping-pages-static.md,lazy-loading.md,local-development.md,mcp.md,mdx.md,memory-usage.md,migrating-to-cache-components.md,multi-tenant.md,multi-zones.md,offline-support.md,open-telemetry.md,optimizing-prefetching.md,optimizing-the-static-shell.md,package-bundling.md,ppr-platform-guide.md,prefetching.md,preserving-ui-state.md,preventing-flash-before-hydration.md,production-checklist.md,progressive-web-apps.md,public-static-pages.md,redirecting.md,rendering-philosophy.md,sass.md,scripts.md,self-hosting.md,server-actions.md,server-and-client-boundary.md,single-page-applications.md,static-exports.md,streaming.md,tailwind-v3-css.md,third-party-libraries.md,videos.md,view-transitions.md}|01-app/02-guides/client-side-data-fetching:{swr.md,tanstack-query.md}|01-app/02-guides/migrating:{app-router-migration.md,from-create-react-app.md,from-vite.md}|01-app/02-guides/testing:{cypress.md,jest.md,playwright.md,vitest.md}|01-app/02-guides/upgrading:{agent-upgrade.md,codemods.md,version-14.md,version-15.md,version-16.md}|01-app/03-api-reference:{07-edge.md,08-turbopack.md}|01-app/03-api-reference/01-directives:{use-cache-private.md,use-cache-remote.md,use-cache.md,use-client.md,use-server.md}|01-app/03-api-reference/02-components:{font.md,form.md,image.md,link.md,script.md}|01-app/03-api-reference/03-file-conventions/01-metadata:{app-icons.md,manifest.md,opengraph-image.md,robots.md,sitemap.md}|01-app/03-api-reference/03-file-conventions/02-route-segment-config:{dynamicParams.md,ensureStatic.md,instant.md,maxDuration.md,preferredRegion.md,prefetch.md,runtime.md}|01-app/03-api-reference/03-file-conventions:{default.md,dynamic-routes.md,error.md,forbidden.md,instrumentation-client.md,instrumentation.md,intercepting-routes.md,layout.md,loading.md,mdx-components.md,middleware.md,not-found.md,page.md,parallel-routes.md,proxy.md,public-folder.md,route-groups.md,route.md,src-folder.md,template.md,unauthorized.md}|01-app/03-api-reference/04-functions:{after.md,cacheLife.md,cacheTag.md,catchError.md,connection.md,cookies.md,draft-mode.md,fetch.md,forbidden.md,generate-image-metadata.md,generate-metadata.md,generate-sitemaps.md,generate-static-params.md,generate-viewport.md,headers.md,image-response.md,io.md,navigation.md,next-request.md,next-response.md,next-root-params.md,not-found.md,permanentRedirect.md,prefetch.md,redirect.md,refresh.md,revalidatePath.md,revalidateTag.md,unauthorized.md,unstable_cache.md,unstable_noStore.md,unstable_rethrow.md,updateTag.md,use-link-status.md,use-offline.md,use-params.md,use-pathname.md,use-report-web-vitals.md,use-router.md,use-search-params.md,use-selected-layout-segment.md,use-selected-layout-segments.md,use-server-inserted-html.md,userAgent.md}|01-app/03-api-reference/05-config/01-next-config-js:{adapterPath.md,agentFeedback.md,agentRules.md,agentUpgrade.md,allowedDevOrigins.md,appDir.md,assetPrefix.md,authInterrupts.md,basePath.md,cacheComponents.md,cacheHandlers.md,cacheLife.md,cacheMaxMemorySize.md,compress.md,crossOrigin.md,cssChunking.md,deploymentId.md,devIndicators.md,distDir.md,enablePrerenderSourceMaps.md,env.md,expireTime.md,exportPathMap.md,exposeTestingApiInProductionBuild.md,generateBuildId.md,generateEtags.md,headers.md,htmlLimitedBots.md,httpAgentOptions.md,images.md,incrementalCacheHandlerPath.md,inlineCss.md,instrumentationClientInject.md,logging.md,mdxRs.md,onDemandEntries.md,optimizePackageImports.md,output.md,outputHashSalt.md,pageExtensions.md,partialPrefetching.md,poweredByHeader.md,prefetchInlining.md,productionBrowserSourceMaps.md,proxyClientMaxBodySize.md,reactCompiler.md,reactMaxHeadersLength.md,reactStrictMode.md,redirects.md,rewrites.md,sassOptions.md,serverActions.md,serverComponentsHmrCache.md,serverExternalPackages.md,skipProxyUrlNormalize.md,skipTrailingSlashRedirect.md,staleTimes.md,staticGeneration.md,supportsImmutableAssets.md,taint.md,trailingSlash.md,transpilePackages.md,turbopack.md,turbopackChunking.md,turbopackFileSystemCache.md,turbopackGc.md,turbopackIgnoreIssue.md,turbopackLazyDynamicImports.md,turbopackLazyDynamicImportsSSR.md,turbopackLocalPostcssConfig.md,turbopackMemoryEviction.md,turbopackPluginRuntimeStrategy.md,turbopackRustReactCompiler.md,typedRoutes.md,typescript.md,urlImports.md,useLightningcss.md,useOffline.md,useTypeScriptCli.md,webVitalsAttribution.md,webpack.md}|01-app/03-api-reference/05-config:{02-typescript.md,03-eslint.md}|01-app/03-api-reference/06-cli:{create-next-app.md,next.md}|01-app/03-api-reference/07-adapters:{01-configuration.md,02-creating-an-adapter.md,03-api-reference.md,04-testing-adapters.md,05-routing-with-next-routing.md,06-implementing-ppr-in-an-adapter.md,07-runtime-integration.md,08-invoking-entrypoints.md,09-output-types.md,10-routing-information.md,11-use-cases.md,12-immutable-static-assets.md}|02-pages/01-getting-started:{01-installation.md,02-project-structure.md,04-images.md,05-fonts.md,06-css.md,11-deploying.md}|02-pages/02-guides:{analytics.md,authentication.md,babel.md,ci-build-caching.md,content-security-policy.md,css-in-js.md,custom-server.md,debugging.md,draft-mode.md,environment-variables.md,forms.md,incremental-static-regeneration.md,instrumentation.md,internationalization.md,lazy-loading.md,mdx.md,multi-zones.md,open-telemetry.md,package-bundling.md,post-css.md,preview-mode.md,production-checklist.md,redirecting.md,sass.md,scripts.md,self-hosting.md,static-exports.md,tailwind-v3-css.md,third-party-libraries.md}|02-pages/02-guides/migrating:{app-router-migration.md,from-create-react-app.md,from-vite.md}|02-pages/02-guides/testing:{cypress.md,jest.md,playwright.md,vitest.md}|02-pages/02-guides/upgrading:{codemods.md,version-10.md,version-11.md,version-12.md,version-13.md,version-14.md,version-15.md,version-16.md,version-9.md}|02-pages/03-building-your-application/01-routing:{01-pages-and-layouts.md,02-dynamic-routes.md,03-linking-and-navigating.md,05-custom-app.md,06-custom-document.md,07-api-routes.md,08-custom-error.md}|02-pages/03-building-your-application/02-rendering:{01-server-side-rendering.md,02-static-site-generation.md,04-automatic-static-optimization.md,05-client-side-rendering.md}|02-pages/03-building-your-application/03-data-fetching:{01-get-static-props.md,02-get-static-paths.md,03-get-server-side-props.md,05-client-side.md}|02-pages/03-building-your-application/06-configuring:{12-error-handling.md}|02-pages/04-api-reference:{06-edge.md,08-turbopack.md}|02-pages/04-api-reference/01-components:{font.md,form.md,head.md,image-legacy.md,image.md,link.md,script.md}|02-pages/04-api-reference/02-file-conventions:{instrumentation.md,proxy.md,public-folder.md,src-folder.md}|02-pages/04-api-reference/03-functions:{catchError.md,get-initial-props.md,get-server-side-props.md,get-static-paths.md,get-static-props.md,next-request.md,next-response.md,use-params.md,use-report-web-vitals.md,use-router.md,use-search-params.md,userAgent.md}|02-pages/04-api-reference/04-config/01-next-config-js:{adapterPath.md,allowedDevOrigins.md,assetPrefix.md,basePath.md,bundlePagesRouterDependencies.md,compress.md,crossOrigin.md,deploymentId.md,devIndicators.md,distDir.md,enablePrerenderSourceMaps.md,env.md,exportPathMap.md,generateBuildId.md,generateEtags.md,headers.md,httpAgentOptions.md,images.md,logging.md,onDemandEntries.md,optimizePackageImports.md,output.md,pageExtensions.md,poweredByHeader.md,productionBrowserSourceMaps.md,proxyClientMaxBodySize.md,reactStrictMode.md,redirects.md,rewrites.md,serverExternalPackages.md,skipProxyUrlNormalize.md,skipTrailingSlashRedirect.md,trailingSlash.md,transpilePackages.md,turbopack.md,turbopackChunking.md,typescript.md,urlImports.md,useLightningcss.md,useTypeScriptCli.md,webVitalsAttribution.md,webpack.md}|02-pages/04-api-reference/04-config:{01-typescript.md,02-eslint.md}|02-pages/04-api-reference/05-cli:{create-next-app.md,next.md}|02-pages/04-api-reference/06-adapters:{01-configuration.md,02-creating-an-adapter.md,03-api-reference.md,04-testing-adapters.md,05-routing-with-next-routing.md,06-runtime-integration.md,07-invoking-entrypoints.md,08-output-types.md,09-routing-information.md,10-use-cases.md}|03-architecture:{accessibility.md,fast-refresh.md,nextjs-compiler.md,supported-browsers.md}|04-community:{01-contribution-guide.md,02-rspack.md}<!-- NEXT-AGENTS-MD-END -->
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
 14: const SKIP_DIRS = new Set([".git", ".context"]);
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

## File: src/app/api/auth/[...all]/route.ts
```typescript
1: import { toNextJsHandler } from "better-auth/next-js";
2: 
3: import { auth } from "@/auth/lib/auth";
4: 
5: export const { POST, GET } = toNextJsHandler(auth);
```

## File: src/components/ui/logo.tsx
```typescript
 1: import { cva, type VariantProps } from "class-variance-authority";
 2: import Link from "next/link";
 3: import type { ComponentProps } from "react";
 4: 
 5: import { cn } from "@/lib/utils";
 6: 
 7: const logoVariants = cva("flex w-fit items-center gap-2.5", {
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
25:         "rounded-xs border border-primary/25 bg-primary/10 p-1.5 text-primary",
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
37:     href?: ComponentProps<typeof Link>["href"];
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
51:       className="inline-flex w-fit rounded-[5px] border border-transparent p-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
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
64:               <path d="M4.10785e-06 14.2908C4.10785e-06 19.3706 4.10785e-06 19.2674 4.10785e-06 19.2674L4.76299 23.9817L9.64112 23.9941L9.63893 19.2428L4.83829 19.2528L4.87266 14.2961L4.10785e-06 14.2908Z" />
65:               <path d="M0.10474 9.70496C0.10474 4.62521 0.10474 4.7284 0.10474 4.7284L4.86772 0.0140815L9.74586 0.00170898L9.74366 4.75303L4.94303 4.74297L4.97739 9.69966L0.104736 9.70496H0.10474Z" />
66:               <path d="M24 9.70325C24 4.62351 24 4.72669 24 4.72669L19.237 0.0123726L14.3589 0L14.3611 4.75132L19.1617 4.74126L19.1274 9.69795L24 9.70325Z" />
67:               <path d="M23.8965 14.2968C23.8965 19.3765 23.8965 19.2733 23.8965 19.2733L19.1335 23.9876L14.2554 24L14.2576 19.2487L19.0582 19.2587L19.0238 14.3021L23.8965 14.2968Z" />
68:               <path d="M6.72168 11.8789L12.0534 6.57391L17.3889 11.8825L12.0273 17.2412L6.72168 11.8789Z" />
69:             </svg>
70:           </span>
71:         )}
72: 
73:         <span className="flex flex-col leading-none">
74:           <span className="font-semibold tracking-tight">Sketch</span>
75:           <span className="text-xs text-muted-foreground">Board</span>
76:         </span>
77:       </div>
78:     </Link>
79:   );
80: }
```

## File: src/components/ui/status.tsx
```typescript
  1: import type { ComponentProps, CSSProperties } from "react";
  2: 
  3: import { cn } from "@/lib/utils";
  4: 
  5: const SPLIT_MASK_STYLE: CSSProperties = {
  6:   maskImage:
  7:     "linear-gradient(to bottom, black 0%, black 44%, transparent 44%, transparent 56%, black 56%, black 100%)",
  8:   WebkitMaskImage:
  9:     "linear-gradient(to bottom, black 0%, black 44%, transparent 44%, transparent 56%, black 56%, black 100%)",
 10: };
 11: 
 12: const DOTS_BACKGROUND_STYLE: CSSProperties = {
 13:   backgroundImage:
 14:     "radial-gradient(circle, currentColor 1.25px, transparent 1.25px)",
 15:   backgroundSize: "24px 24px",
 16:   maskImage:
 17:     "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0, 0, 0, 0.35) 0%, black 55%, transparent 100%)",
 18:   WebkitMaskImage:
 19:     "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0, 0, 0, 0.35) 0%, black 55%, transparent 100%)",
 20: };
 21: 
 22: export type StatusActionVariant = "primary" | "secondary";
 23: 
 24: export function getErrorDigest(error: unknown): string | undefined {
 25:   if (
 26:     typeof error === "object" &&
 27:     error !== null &&
 28:     "digest" in error &&
 29:     typeof error.digest === "string"
 30:   ) {
 31:     return error.digest;
 32:   }
 33: 
 34:   return undefined;
 35: }
 36: 
 37: export function statusActionClass(
 38:   variant: StatusActionVariant = "primary",
 39:   className?: string,
 40: ) {
 41:   const base =
 42:     "inline-flex cursor-pointer items-center justify-center rounded-full px-7 py-3 text-sm font-medium [-webkit-tap-highlight-color:transparent] transition-[color,background-color,border-color,scale] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground not-disabled:active:scale-[0.96] motion-reduce:transition-colors motion-reduce:not-disabled:active:scale-100 disabled:cursor-not-allowed disabled:opacity-50";
 43: 
 44:   const variants: Record<StatusActionVariant, string> = {
 45:     primary:
 46:       "bg-accent text-accent-foreground hover:bg-accent-hover focus-visible:bg-accent-hover",
 47:     secondary:
 48:       "border border-border bg-card text-foreground hover:border-border-strong hover:bg-paper focus-visible:border-border-strong focus-visible:bg-paper",
 49:   };
 50: 
 51:   return cn(base, variants[variant], className);
 52: }
 53: 
 54: export function Status({ className, ...props }: ComponentProps<"main">) {
 55:   return (
 56:     <main
 57:       data-slot="status"
 58:       className={cn(
 59:         "relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-background px-6 py-16 text-foreground",
 60:         className,
 61:       )}
 62:       {...props}
 63:     />
 64:   );
 65: }
 66: 
 67: export function StatusDots({
 68:   className,
 69:   style,
 70:   ...props
 71: }: ComponentProps<"div">) {
 72:   return (
 73:     <div
 74:       data-slot="status-dots"
 75:       aria-hidden="true"
 76:       style={{ ...DOTS_BACKGROUND_STYLE, ...style }}
 77:       className={cn(
 78:         "pointer-events-none absolute inset-0 text-border-strong/40",
 79:         className,
 80:       )}
 81:       {...props}
 82:     />
 83:   );
 84: }
 85: 
 86: export function StatusToolbar({ className, ...props }: ComponentProps<"div">) {
 87:   return (
 88:     <div
 89:       data-slot="status-toolbar"
 90:       className={cn("absolute top-6 inset-e-6 z-20", className)}
 91:       {...props}
 92:     />
 93:   );
 94: }
 95: 
 96: export function StatusContent({ className, ...props }: ComponentProps<"div">) {
 97:   return (
 98:     <div
 99:       data-slot="status-content"
100:       className={cn(
101:         "relative z-10 flex w-full max-w-lg flex-col items-center text-center",
102:         className,
103:       )}
104:       {...props}
105:     />
106:   );
107: }
108: 
109: export function StatusVisual({ className, ...props }: ComponentProps<"div">) {
110:   return (
111:     <div
112:       data-slot="status-visual"
113:       className={cn(
114:         "status-enter mb-6 flex items-center justify-center",
115:         className,
116:       )}
117:       {...props}
118:     />
119:   );
120: }
121: 
122: export function StatusTitle({ className, ...props }: ComponentProps<"h1">) {
123:   return (
124:     <h1
125:       data-slot="status-title"
126:       className={cn(
127:         "status-enter [animation-delay:100ms] text-balance text-3xl tracking-tight sm:text-4xl",
128:         className,
129:       )}
130:       {...props}
131:     />
132:   );
133: }
134: 
135: export function StatusPrefix({ className, ...props }: ComponentProps<"span">) {
136:   return (
137:     <span
138:       data-slot="status-prefix"
139:       className={cn("font-bold text-foreground", className)}
140:       {...props}
141:     />
142:   );
143: }
144: 
145: export function StatusHighlight({
146:   className,
147:   ...props
148: }: ComponentProps<"span">) {
149:   return (
150:     <span
151:       data-slot="status-highlight"
152:       className={cn("font-normal italic text-accent", className)}
153:       {...props}
154:     />
155:   );
156: }
157: 
158: export function StatusDescription({
159:   className,
160:   ...props
161: }: ComponentProps<"p">) {
162:   return (
163:     <p
164:       data-slot="status-description"
165:       className={cn(
166:         "status-enter [animation-delay:200ms] mt-3 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground",
167:         className,
168:       )}
169:       {...props}
170:     />
171:   );
172: }
173: 
174: export function StatusMeta({ className, ...props }: ComponentProps<"p">) {
175:   return (
176:     <p
177:       data-slot="status-meta"
178:       className={cn(
179:         "status-enter [animation-delay:200ms] mt-4 max-w-full break-all rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground",
180:         className,
181:       )}
182:       {...props}
183:     />
184:   );
185: }
186: 
187: export function StatusActions({ className, ...props }: ComponentProps<"div">) {
188:   return (
189:     <div
190:       data-slot="status-actions"
191:       className={cn(
192:         "status-enter [animation-delay:300ms] mt-8 flex flex-wrap items-center justify-center gap-3",
193:         className,
194:       )}
195:       {...props}
196:     />
197:   );
198: }
199: 
200: interface StatusButtonProps extends ComponentProps<"button"> {
201:   variant?: StatusActionVariant;
202: }
203: 
204: export function StatusButton({
205:   variant = "primary",
206:   type = "button",
207:   className,
208:   ...props
209: }: StatusButtonProps) {
210:   return (
211:     <button
212:       data-slot="status-button"
213:       type={type}
214:       className={statusActionClass(variant, className)}
215:       {...props}
216:     />
217:   );
218: }
219: 
220: interface SplitDisplayCodeProps extends ComponentProps<"div"> {
221:   left: string;
222:   center: string;
223:   right: string;
224: }
225: 
226: export function SplitDisplayCode({
227:   left,
228:   center,
229:   right,
230:   className,
231:   ...props
232: }: SplitDisplayCodeProps) {
233:   return (
234:     <div
235:       data-slot="split-display-code"
236:       dir="ltr"
237:       aria-hidden="true"
238:       className={cn(
239:         "flex select-none items-center justify-center gap-1 text-[clamp(6.5rem,20vw,10.5rem)] leading-none font-black tracking-[-0.04em]",
240:         className,
241:       )}
242:       {...props}
243:     >
244:       <span className="text-foreground">{left}</span>
245:       <span style={SPLIT_MASK_STYLE} className="inline-block text-accent">
246:         {center}
247:       </span>
248:       <span className="text-foreground">{right}</span>
249:     </div>
250:   );
251: }
252: 
253: export function SplitCrashMark({ className, ...props }: ComponentProps<"svg">) {
254:   return (
255:     <svg
256:       data-slot="split-crash-mark"
257:       aria-hidden="true"
258:       viewBox="0 0 112 132"
259:       className={cn(
260:         "h-28 w-24 sm:h-36 sm:w-32 forced-colors:[&_path]:stroke-[Highlight] forced-colors:[&_rect]:fill-[CanvasText] forced-colors:[&_circle]:fill-[CanvasText]",
261:         className,
262:       )}
263:       fill="none"
264:       {...props}
265:     >
266:       <path
267:         d="M 20 57 L 20 48 A 36 34 0 0 1 92 48 L 92 57"
268:         stroke="var(--accent)"
269:         strokeWidth="20"
270:         strokeLinecap="butt"
271:       />
272:       <path
273:         d="M 92 75 L 92 84 A 36 34 0 0 1 20 84 L 20 75"
274:         stroke="var(--accent)"
275:         strokeWidth="20"
276:         strokeLinecap="butt"
277:       />
278:       <rect
279:         x="50"
280:         y="38"
281:         width="12"
282:         height="34"
283:         rx="6"
284:         fill="var(--foreground)"
285:       />
286:       <circle cx="56" cy="87" r="6.5" fill="var(--foreground)" />
287:     </svg>
288:   );
289: }
290: 
291: export function SplitLoadingMark({
292:   className,
293:   ...props
294: }: ComponentProps<"svg">) {
295:   return (
296:     <svg
297:       data-slot="split-loading-mark"
298:       aria-hidden="true"
299:       viewBox="0 0 112 112"
300:       className={cn(
301:         "size-24 animate-spin [animation-duration:1.4s] motion-reduce:[animation-duration:6s] sm:size-28 forced-colors:[&_path:first-of-type]:stroke-[Highlight] forced-colors:[&_path:last-of-type]:stroke-[CanvasText]",
302:         className,
303:       )}
304:       fill="none"
305:       {...props}
306:     >
307:       <path
308:         d="M 19.13 46.81 A 38 38 0 0 1 92.87 46.81"
309:         stroke="var(--accent)"
310:         strokeWidth="18"
311:         strokeLinecap="butt"
312:       />
313:       <path
314:         d="M 92.87 65.19 A 38 38 0 0 1 19.13 65.19"
315:         stroke="var(--foreground)"
316:         strokeWidth="18"
317:         strokeLinecap="butt"
318:       />
319:     </svg>
320:   );
321: }
```

## File: src/providers/theme-provider-wrapper.tsx
```typescript
  1: "use client";
  2: 
  3: import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
  4: import * as React from "react";
  5: 
  6: export const META_THEME_COLORS = {
  7:   light: "#ffffff",
  8:   dark: "#0a0a0a",
  9: } as const;
 10: 
 11: export function useThemeToggle() {
 12:   const { resolvedTheme, systemTheme, setTheme } = useTheme();
 13:   const isDark = resolvedTheme === "dark";
 14: 
 15:   const toggleTheme = React.useCallback(() => {
 16:     const target = isDark ? "light" : "dark";
 17:     setTheme(target === systemTheme ? "system" : target);
 18:   }, [isDark, setTheme, systemTheme]);
 19: 
 20:   return { isDark, toggleTheme };
 21: }
 22: 
 23: export function ThemeProviderWrapper({
 24:   children,
 25:   ...props
 26: }: React.ComponentProps<typeof NextThemesProvider>) {
 27:   return (
 28:     <NextThemesProvider
 29:       attribute="class"
 30:       defaultTheme="system"
 31:       enableSystem
 32:       disableTransitionOnChange
 33:       enableColorScheme
 34:       {...props}
 35:     >
 36:       <ThemeSync />
 37:       <ThemeShortcut />
 38:       {children}
 39:     </NextThemesProvider>
 40:   );
 41: }
 42: 
 43: function ThemeSync() {
 44:   const { theme, resolvedTheme } = useTheme();
 45: 
 46:   React.useEffect(() => {
 47:     const activeTheme = resolvedTheme === "dark" ? "dark" : "light";
 48:     const isSystem = !theme || theme === "system";
 49: 
 50:     for (const meta of document.querySelectorAll('meta[name="color-scheme"]')) {
 51:       meta.setAttribute("content", isSystem ? "light dark" : activeTheme);
 52:     }
 53: 
 54:     for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
 55:       const media = meta.getAttribute("media");
 56: 
 57:       if (isSystem && media?.includes("light")) {
 58:         meta.setAttribute("content", META_THEME_COLORS.light);
 59:       } else if (isSystem && media?.includes("dark")) {
 60:         meta.setAttribute("content", META_THEME_COLORS.dark);
 61:       } else {
 62:         meta.setAttribute("content", META_THEME_COLORS[activeTheme]);
 63:       }
 64:     }
 65:   }, [resolvedTheme, theme]);
 66: 
 67:   return null;
 68: }
 69: 
 70: function ThemeShortcut() {
 71:   const { toggleTheme } = useThemeToggle();
 72: 
 73:   React.useEffect(() => {
 74:     const down = (e: KeyboardEvent) => {
 75:       if (e.defaultPrevented || e.repeat || e.isComposing) {
 76:         return;
 77:       }
 78: 
 79:       if (
 80:         (e.key === "d" || e.key === "D" || e.code === "KeyD") &&
 81:         e.altKey &&
 82:         e.shiftKey &&
 83:         !e.metaKey &&
 84:         !e.ctrlKey
 85:       ) {
 86:         if (
 87:           e.target instanceof HTMLInputElement ||
 88:           e.target instanceof HTMLTextAreaElement ||
 89:           e.target instanceof HTMLSelectElement ||
 90:           (e.target instanceof HTMLElement &&
 91:             (e.target.isContentEditable ||
 92:               e.target.closest('[role="textbox"]') !== null))
 93:         ) {
 94:           return;
 95:         }
 96: 
 97:         e.preventDefault();
 98:         toggleTheme();
 99:       }
100:     };
101: 
102:     document.addEventListener("keydown", down);
103:     return () => document.removeEventListener("keydown", down);
104:   }, [toggleTheme]);
105: 
106:   return null;
107: }
```

## File: src/lib/database.ts
```typescript
 1: import { env } from "@env";
 2: import { PrismaPg } from "@prisma/adapter-pg";
 3: 
 4: import { PrismaClient } from "@/generated/client";
 5: import { IS_PRODUCTION } from "@/utils/app-constants";
 6: 
 7: declare global {
 8:   var sketchboardPrismaClient: PrismaClient | undefined;
 9: }
10: 
11: function createPrismaClient(): PrismaClient {
12:   const adapter = new PrismaPg({
13:     connectionString: env.DATABASE_URL,
14:   });
15: 
16:   return new PrismaClient({ adapter });
17: }
18: 
19: export const database =
20:   globalThis.sketchboardPrismaClient ?? createPrismaClient();
21: 
22: if (!IS_PRODUCTION) {
23:   globalThis.sketchboardPrismaClient = database;
24: }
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
14:     "useGitignore": true,
15:     "useDefaultPatterns": true,
16:     "customPatterns": [
17:       ".agents/**",
18:       ".claude/**",
19:       ".context/**",
20:       "dump/**",
21:       "docs/**",
22:       "todo.md",
23:       "skills-lock.json"
24:     ]
25:   },
26:   "security": {
27:     "enableSecurityCheck": true
28:   },
29:   "tokenCount": {
30:     "encoding": "o200k_base"
31:   }
32: }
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
10: export function Icon({
11:   size = 18,
12:   strokeWidth = 1.5,
13:   absoluteStrokeWidth = true,
14:   "aria-hidden": ariaHidden,
15:   role,
16:   ...props
17: }: IconProps) {
18:   const hasAccessibleName = Boolean(
19:     props["aria-label"] || props["aria-labelledby"],
20:   );
21: 
22:   return (
23:     <HugeiconsIcon
24:       size={size}
25:       strokeWidth={strokeWidth}
26:       absoluteStrokeWidth={absoluteStrokeWidth}
27:       color="currentColor"
28:       aria-hidden={ariaHidden ?? (hasAccessibleName ? undefined : true)}
29:       role={role ?? (hasAccessibleName ? "img" : undefined)}
30:       {...props}
31:     />
32:   );
33: }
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
16:       "!.claude",
17:       "!.grok",
18:       "!.agents",
19:       "!src/generated"
20:     ]
21:   },
22:   "formatter": {
23:     "enabled": true,
24:     "indentStyle": "space",
25:     "indentWidth": 2
26:   },
27:   "css": {
28:     "parser": {
29:       "tailwindDirectives": true
30:     }
31:   },
32:   "linter": {
33:     "enabled": true,
34:     "rules": {
35:       "recommended": true
36:     },
37:     "domains": {
38:       "next": "recommended",
39:       "react": "recommended"
40:     }
41:   },
42:   "assist": {
43:     "enabled": true,
44:     "actions": {
45:       "source": {
46:         "organizeImports": {
47:           "level": "on",
48:           "options": {
49:             "groups": [
50:               ":NODE:",
51:               ":BLANK_LINE:",
52:               ":PACKAGE:",
53:               ":BLANK_LINE:",
54:               ":ALIAS:",
55:               ":BLANK_LINE:",
56:               ":PATH:"
57:             ]
58:           }
59:         }
60:       }
61:     }
62:   }
63: }
```

## File: README.md
```markdown
1: ## Getting Started SketchBoard
2: 
3: Check changes
```

## File: src/app/error.tsx
```typescript
 1: "use client";
 2: 
 3: import Link from "next/link";
 4: import { useEffect } from "react";
 5: 
 6: import {
 7:   getErrorDigest,
 8:   SplitDisplayCode,
 9:   Status,
10:   StatusActions,
11:   StatusButton,
12:   StatusContent,
13:   StatusDescription,
14:   StatusDots,
15:   StatusHighlight,
16:   StatusMeta,
17:   StatusPrefix,
18:   StatusTitle,
19:   StatusVisual,
20:   statusActionClass,
21: } from "@/components/ui/status";
22: 
23: interface ErrorPageProps {
24:   error: unknown;
25:   retry: () => void;
26: }
27: 
28: export default function ErrorPage({ error, retry }: ErrorPageProps) {
29:   const digest = getErrorDigest(error);
30: 
31:   useEffect(() => {
32:     console.error(error);
33:   }, [error]);
34: 
35:   return (
36:     <Status>
37:       <StatusDots />
38: 
39:       <StatusContent>
40:         <StatusVisual>
41:           <SplitDisplayCode left="5" center="0" right="0" />
42:         </StatusVisual>
43: 
44:         <div role="alert" className="flex flex-col items-center">
45:           <StatusTitle>
46:             <StatusPrefix>Unable to load</StatusPrefix>{" "}
47:             <StatusHighlight>this board</StatusHighlight>
48:           </StatusTitle>
49: 
50:           <StatusDescription>
51:             An error interrupted rendering for this board. Reload the board or
52:             return to your workspace.
53:           </StatusDescription>
54:         </div>
55: 
56:         {digest ? <StatusMeta>Ref: {digest}</StatusMeta> : null}
57: 
58:         <StatusActions>
59:           <StatusButton variant="primary" onClick={() => retry()}>
60:             Reload board
61:           </StatusButton>
62:           <Link href="/" className={statusActionClass("secondary")}>
63:             Back to workspace
64:           </Link>
65:         </StatusActions>
66:       </StatusContent>
67:     </Status>
68:   );
69: }
```

## File: src/app/global-error.tsx
```typescript
 1: "use client";
 2: 
 3: import { useEffect } from "react";
 4: import "@/styles/globals.css";
 5: 
 6: import {
 7:   getErrorDigest,
 8:   SplitCrashMark,
 9:   Status,
10:   StatusActions,
11:   StatusButton,
12:   StatusContent,
13:   StatusDescription,
14:   StatusDots,
15:   StatusHighlight,
16:   StatusMeta,
17:   StatusPrefix,
18:   StatusTitle,
19:   StatusVisual,
20:   statusActionClass,
21: } from "@/components/ui/status";
22: import { geistMono, geistSans } from "@/lib/fonts";
23: import { cn } from "@/lib/utils";
24: import { ThemeProviderWrapper } from "@/providers/theme-provider-wrapper";
25: 
26: interface GlobalErrorProps {
27:   error: unknown;
28:   retry: () => void;
29: }
30: 
31: export default function GlobalError({ error, retry }: GlobalErrorProps) {
32:   const digest = getErrorDigest(error);
33: 
34:   useEffect(() => {
35:     console.error(error);
36:   }, [error]);
37: 
38:   return (
39:     <html
40:       lang="en"
41:       className={cn("antialiased", geistSans.variable, geistMono.variable)}
42:       suppressHydrationWarning
43:     >
44:       <body className="m-0 bg-background font-sans text-foreground antialiased">
45:         <title>Critical error | SketchBoard</title>
46:         <ThemeProviderWrapper>
47:           <Status>
48:             <StatusDots />
49:             <StatusContent>
50:               <StatusVisual>
51:                 <SplitCrashMark />
52:               </StatusVisual>
53: 
54:               <div role="alert" className="flex flex-col items-center">
55:                 <StatusTitle>
56:                   <StatusPrefix>SketchBoard</StatusPrefix>{" "}
57:                   <StatusHighlight>couldn’t load</StatusHighlight>
58:                 </StatusTitle>
59: 
60:                 <StatusDescription>
61:                   An unexpected error interrupted SketchBoard. Reload the page
62:                   or return to your workspace.
63:                 </StatusDescription>
64:               </div>
65: 
66:               {digest ? <StatusMeta>Ref: {digest}</StatusMeta> : null}
67: 
68:               <StatusActions>
69:                 <StatusButton variant="primary" onClick={() => retry()}>
70:                   Reload SketchBoard
71:                 </StatusButton>
72:                 <a href="/" className={statusActionClass("secondary")}>
73:                   Back to workspace
74:                 </a>
75:               </StatusActions>
76:             </StatusContent>
77:           </Status>
78:         </ThemeProviderWrapper>
79:       </body>
80:     </html>
81:   );
82: }
```

## File: src/app/(root)/page.tsx
```typescript
 1: import { Suspense } from "react";
 2: 
 3: import {
 4:   HomeAuthCard,
 5:   HomeAuthCardFallback,
 6: } from "@/components/home-auth-card";
 7: import { ThemeSwitcher } from "@/components/theme-switcher";
 8: import { Logo } from "@/components/ui/logo";
 9: import { PwaStatusCard } from "@/pwa/components/pwa-status-card";
10: 
11: export default function Home() {
12:   return (
13:     <main className="flex min-h-dvh w-full flex-col items-center justify-center bg-background px-6 py-12">
14:       <div className="w-full max-w-lg space-y-6">
15:         <header className="space-y-3">
16:           <Logo variant="boxed" />
17:           <div className="space-y-1">
18:             <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
19:               Auth status preview
20:             </h1>
21:             <p className="text-pretty text-sm text-muted-foreground">
22:               Temporary home view for verifying Better Auth session state.
23:             </p>
24:           </div>
25:         </header>
26: 
27:         <ThemeSwitcher />
28: 
29:         <Suspense fallback={<HomeAuthCardFallback />}>
30:           <HomeAuthCard />
31:         </Suspense>
32: 
33:         <PwaStatusCard />
34:       </div>
35:     </main>
36:   );
37: }
```

## File: src/app/loading.tsx
```typescript
 1: import {
 2:   SplitLoadingMark,
 3:   Status,
 4:   StatusContent,
 5:   StatusDescription,
 6:   StatusDots,
 7:   StatusHighlight,
 8:   StatusPrefix,
 9:   StatusTitle,
10:   StatusVisual,
11: } from "@/components/ui/status";
12: import { OfflineLoadingDescription } from "@/pwa/components/offline-loading-description";
13: 
14: export default function Loading() {
15:   return (
16:     <Status>
17:       <StatusDots />
18: 
19:       <StatusContent>
20:         <progress aria-label="Loading workspace" className="sr-only" />
21: 
22:         <StatusVisual>
23:           <SplitLoadingMark />
24:         </StatusVisual>
25: 
26:         <StatusTitle>
27:           <StatusPrefix>Preparing</StatusPrefix>{" "}
28:           <StatusHighlight>your workspace</StatusHighlight>
29:         </StatusTitle>
30: 
31:         <StatusDescription>
32:           <OfflineLoadingDescription />
33:         </StatusDescription>
34:       </StatusContent>
35:     </Status>
36:   );
37: }
```

## File: src/app/not-found.tsx
```typescript
 1: import type { Metadata } from "next";
 2: import Link from "next/link";
 3: 
 4: import {
 5:   SplitDisplayCode,
 6:   Status,
 7:   StatusActions,
 8:   StatusContent,
 9:   StatusDescription,
10:   StatusDots,
11:   StatusHighlight,
12:   StatusPrefix,
13:   StatusTitle,
14:   StatusVisual,
15:   statusActionClass,
16: } from "@/components/ui/status";
17: 
18: export const metadata: Metadata = {
19:   title: "Board not found",
20: };
21: 
22: export default function NotFound() {
23:   return (
24:     <Status>
25:       <StatusDots />
26: 
27:       <StatusContent>
28:         <StatusVisual>
29:           <SplitDisplayCode left="4" center="0" right="4" />
30:         </StatusVisual>
31: 
32:         <StatusTitle>
33:           <StatusPrefix>Board</StatusPrefix>{" "}
34:           <StatusHighlight>not found</StatusHighlight>
35:         </StatusTitle>
36: 
37:         <StatusDescription>
38:           This board doesn’t exist on SketchBoard. It may have been deleted,
39:           moved, or the URL may be incorrect.
40:         </StatusDescription>
41: 
42:         <StatusActions>
43:           <Link href="/" className={statusActionClass("primary")}>
44:             Back to workspace
45:           </Link>
46:         </StatusActions>
47:       </StatusContent>
48:     </Status>
49:   );
50: }
```

## File: src/styles/globals.css
```css
 1: @import "tailwindcss";
 2: 
 3: @custom-variant dark (&:where(.dark, .dark *));
 4: 
 5: :root {
 6:   color-scheme: light;
 7:   --background: #ffffff;
 8:   --foreground: #171717;
 9:   --card: #fafafa;
10:   --paper: #f4f4f4;
11:   --border: #e8e8e8;
12:   --border-strong: #858585;
13:   --primary: #171717;
14:   --primary-foreground: #ffffff;
15:   --muted-foreground: #6b6b6b;
16:   --accent: #d43b12;
17:   --accent-hover: #b8320e;
18:   --accent-foreground: #ffffff;
19:   --grid-line: rgba(23, 23, 23, 0.055);
20:   accent-color: var(--accent);
21:   scrollbar-color: var(--muted-foreground) transparent;
22: }
23: 
24: .dark {
25:   color-scheme: dark;
26:   --background: #0a0a0a;
27:   --foreground: #ededed;
28:   --card: #121212;
29:   --paper: #171717;
30:   --border: #232323;
31:   --border-strong: #707070;
32:   --primary: #ededed;
33:   --primary-foreground: #171717;
34:   --muted-foreground: #b5b5b5;
35:   --accent: #f45b30;
36:   --accent-hover: #ff6e45;
37:   --accent-foreground: #0a0a0a;
38:   --grid-line: rgba(237, 237, 237, 0.06);
39: }
40: 
41: @theme inline {
42:   --color-background: var(--background);
43:   --color-foreground: var(--foreground);
44:   --color-card: var(--card);
45:   --color-paper: var(--paper);
46:   --color-border: var(--border);
47:   --color-border-strong: var(--border-strong);
48:   --color-primary: var(--primary);
49:   --color-primary-foreground: var(--primary-foreground);
50:   --color-muted-foreground: var(--muted-foreground);
51:   --color-accent: var(--accent);
52:   --color-accent-hover: var(--accent-hover);
53:   --color-accent-foreground: var(--accent-foreground);
54:   --color-grid-line: var(--grid-line);
55:   --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
56:   --font-mono: var(--font-geist-mono), ui-monospace, monospace;
57: }
58: 
59: @keyframes fade-in {
60:   from {
61:     opacity: 0;
62:   }
63: }
64: 
65: @keyframes screen-in {
66:   from {
67:     opacity: 0;
68:     transform: translateY(12px);
69:     filter: blur(4px);
70:   }
71: }
72: 
73: .status-enter {
74:   animation: fade-in 300ms ease-out both;
75: }
76: 
77: @media (prefers-reduced-motion: no-preference) {
78:   .status-enter {
79:     animation-name: screen-in;
80:   }
81: }
82: 
83: ::selection {
84:   background-color: var(--accent);
85:   color: var(--accent-foreground);
86: }
87: 
88: body {
89:   background: var(--background);
90:   color: var(--foreground);
91: }
```

## File: next.config.ts
```typescript
 1: import type { NextConfig } from "next";
 2: 
 3: import "@env";
 4: 
 5: import { getPwaHeaders } from "@/pwa/lib/headers";
 6: 
 7: const nextConfig: NextConfig = {
 8:   cacheComponents: true,
 9:   partialPrefetching: true,
10:   reactCompiler: true,
11:   typedRoutes: true,
12:   experimental: {
13:     optimizePackageImports: ["@hugeicons/core-free-icons", "@hugeicons/react"],
14:     useOffline: true,
15:   },
16:   turbopack: {
17:     rules: {
18:       "*.css": {
19:         condition: { not: "foreign" },
20:         loaders: ["@tailwindcss/turbopack"],
21:         as: "*.css",
22:       },
23:     },
24:   },
25:   headers() {
26:     return getPwaHeaders();
27:   },
28: };
29: 
30: export default nextConfig;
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
23:       "@env": ["./env.ts"],
24:       "@/auth/*": ["./src/features/auth/*"],
25:       "@/pwa/*": ["./src/features/pwa/*"]
26:     }
27:   },
28:   "include": [
29:     "next-env.d.ts",
30:     "**/*.ts",
31:     "**/*.tsx",
32:     ".next/types/**/*.ts",
33:     ".next/dev/types/**/*.ts",
34:     "**/*.mts"
35:   ],
36:   "exclude": ["node_modules", ".next", "dump"]
37: }
```

## File: src/app/layout.tsx
```typescript
 1: import type { Metadata, Viewport } from "next";
 2: 
 3: import "@/styles/globals.css";
 4: 
 5: import { geistMono, geistSans } from "@/lib/fonts";
 6: import { cn } from "@/lib/utils";
 7: import { QueryProvider } from "@/providers/query-provider";
 8: import {
 9:   META_THEME_COLORS,
10:   ThemeProviderWrapper,
11: } from "@/providers/theme-provider-wrapper";
12: import { OfflineBanner } from "@/pwa/components/offline-banner";
13: import { PwaProvider } from "@/pwa/components/pwa-provider";
14: import { PwaUpdateBanner } from "@/pwa/components/pwa-update-banner";
15: import { PWA_METADATA, PWA_VIEWPORT } from "@/pwa/lib/manifest";
16: 
17: export const metadata: Metadata = {
18:   ...PWA_METADATA,
19:   title: {
20:     default: "SketchBoard",
21:     template: "%s | SketchBoard",
22:   },
23:   description:
24:     "Infinite-canvas workspace for diagrams, architecture, and rough ideas.",
25:   other: {
26:     "text-scale": "scale",
27:   },
28: };
29: 
30: export const viewport: Viewport = {
31:   ...PWA_VIEWPORT,
32:   colorScheme: "light dark",
33:   themeColor: [
34:     { media: "(prefers-color-scheme: light)", color: META_THEME_COLORS.light },
35:     { media: "(prefers-color-scheme: dark)", color: META_THEME_COLORS.dark },
36:   ],
37: };
38: 
39: export default function RootLayout({ children }: LayoutProps<"/">) {
40:   return (
41:     <html
42:       lang="en"
43:       className={cn("antialiased", geistSans.variable, geistMono.variable)}
44:       suppressHydrationWarning
45:     >
46:       <body>
47:         <ThemeProviderWrapper>
48:           <QueryProvider>
49:             <PwaProvider>
50:               <OfflineBanner />
51:               <PwaUpdateBanner />
52:               {children}
53:             </PwaProvider>
54:           </QueryProvider>
55:         </ThemeProviderWrapper>
56:       </body>
57:     </html>
58:   );
59: }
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
22:     "@base-ui/react": "^1.9.0",
23:     "@hugeicons/core-free-icons": "^4.4.0",
24:     "@hugeicons/react": "^1.1.10",
25:     "@prisma/adapter-pg": "7.10.1",
26:     "@prisma/client": "7.10.1",
27:     "@t3-oss/env-nextjs": "0.13.11",
28:     "@tanstack/react-query": "^5.108.4",
29:     "axis-logger": "1.0.0",
30:     "better-auth": "^1.7.29",
31:     "class-variance-authority": "^0.7.1",
32:     "cn": "^0.5.2",
33:     "dotenv": "18.0.10",
34:     "loading-dev": "^0.3.8",
35:     "next": "16.4.6",
36:     "next-themes": "^0.4.6",
37:     "react": "19.3.0",
38:     "react-dom": "19.3.0",
39:     "zod": "4.6.7"
40:   },
41:   "devDependencies": {
42:     "@biomejs/biome": "2.4.2",
43:     "@tailwindcss/turbopack": "4.3.3",
44:     "@types/cross-spawn": "6.0.6",
45:     "@types/node": "20",
46:     "@types/react": "19",
47:     "@types/react-dom": "19",
48:     "babel-plugin-react-compiler": "1.0.0",
49:     "cross-spawn": "8.0.0",
50:     "prisma": "7.10.1",
51:     "repomix": "1.19.0",
52:     "tailwindcss": "4.3.3",
53:     "tsx": "^4.23.15",
54:     "typescript": "5"
55:   },
56:   "packageManager": "pnpm@12.5.1"
57: }
```
