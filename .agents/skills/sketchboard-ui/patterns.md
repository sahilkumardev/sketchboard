# SketchBoard UI Patterns

## Status Utility Screens

Used by `/offline`, `not-found.tsx`, `error.tsx`, and `loading.tsx`.

- Root frame: `<Status>` (`min-h-dvh`, centered, `bg-background`) with `<StatusDots />` backdrop.
- Optional corner utility: `<StatusToolbar>` (e.g., `<Logo variant="boxed" size="sm" />` at `inset-s-6` and `<ThemeSwitcher />` or status pill at `inset-e-6`) kept uncluttered so the central message owns the viewport.
- Visual anchor: Either `<SplitDisplayCode />`, `<SplitCrashMark />`, `<SplitLoadingMark />`, or a `rounded-3xl border border-border bg-card shadow-xs` icon badge (`size-24 sm:size-28`).
- Diagnostic / telemetry details: When the page provides state details (such as service worker cache status, retry state, or a reference digest), place a compact `rounded-2xl border border-border bg-card p-4` card with `rounded-xl border border-border bg-paper px-3.5 py-2.5` `<dl>` cells *below* the primary actions or secondary to the main message so the primary action stays immediately scannable.
- Live status announcements: Mount a persistent `<output className="sr-only">` or visible `role="status"` element before state text changes.

## Editorial / Legal Layout

Used by `/privacy` and future long-form trust, help, or documentation routes.

- **Header**: Top bar with `<Logo variant="boxed" size="sm" />` on the leading edge and compact actions (`<ThemeSwitcher />` or compact link back to `/`) on the trailing edge. Include a visually hidden `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` before the header.
- **Hero band**: Clean typographic header inside `max-w-5xl` (`px-6 pt-12 pb-10`), with a subtle monospace metadata line (`Last updated`, `Applies to`), a balanced `<h1>` (`text-3xl font-bold tracking-tight sm:text-4xl`), and a concise `text-pretty` summary (`max-w-[65ch]`).
- **At-a-glance summary strip**: A 2–4 item `<dl>` or card grid (`rounded-2xl border border-border bg-card p-5`) summarizing the key facts before deep prose—so readers get the gist in 5 seconds.
- **Two-column reading layout on `lg:`**:
  - `lg:grid lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-12`
  - Leading column (`<nav aria-label="On this page">`): Sticky section index (`lg:sticky lg:top-8 lg:self-start`) with clear `scroll-mt-24` on every target `<h2>` section. On smaller viewports, render a compact horizontal wrap or top index list so it stays accessible without hiding content.
  - Main reading column (`min-w-0 max-w-[65ch]`): Clean prose sections (`space-y-10`) with generous vertical rhythm (`space-y-4` inside sections), plain-language headings, structured `bg-card` / `bg-paper` callout/data tables where helpful, and `border-t border-border` section dividers only between major chapters.
- **Footer**: Calm closing band with links back to workspace (`/`), sign-in (`/auth`), and offline mode (`/offline`).

## Surface & Radius Pairing

- Outer container card: `rounded-2xl border border-border bg-card p-6` (or `p-5`).
- Nested detail tile: `rounded-xl border border-border bg-paper px-3.5 py-2.5`.
- Pill status badge: `inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-3 py-1 text-xs font-medium`.
- Link underline style: `underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground`.
