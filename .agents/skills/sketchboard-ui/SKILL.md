---
name: sketchboard-ui
description: Design and build SketchBoard UI pages and components using its monochrome-and-vermilion token system, Geist typography, Hugeicons, Base UI controls, and accessible motion. Use when creating or upgrading routes, status/offline screens, editorial/legal pages, or cards in SketchBoard.
---

# SketchBoard UI

Author SketchBoard interfaces that feel cohesive across every route: crisp monochrome drafting-paper surfaces, high-contrast Geist typography, single-vermilion emphasis, and calm, accessible interactions.

For concrete JSX/Tailwind recipes across status screens, editorial pages, cards, and interactive states, read [`patterns.md`](patterns.md).

## 1. Ground in the project tokens

Read `src/styles/globals.css` and use semantic Tailwind tokens (`bg-background`, `bg-card`, `bg-paper`, `text-foreground`, `text-muted-foreground`, `border-border`, `border-border-strong`, `bg-accent`, `text-accent`, `bg-primary`). Keep hex literals out of component files.

- **Palette discipline**: Monochrome (`--background`, `--card`, `--paper`, `--foreground`, `--muted-foreground`) carries structure and reading comfort; `--accent` (`#d43b12` light / `#f45b30` dark) marks a single primary action, an inline highlight, or an urgent/offline indicator.
- **Drafting-surface texture**: Status/focused utility routes use `<StatusDots />` (`24px` radial dot grid masked smoothly toward the edges). Editorial/long-form routes may use subtle grid/dot framing in the header band while keeping the reading column clean on `bg-background`.
- **Two-tone headline voice**: Pair strong upright `StatusPrefix` (`font-bold text-foreground`) with `StatusHighlight` (`font-normal italic text-accent`) on full-bleed status views; use `font-semibold tracking-tight text-balance` for standard `<h1>`/`<h2>` headings.

## 2. Choose the route archetype

Pick the archetype that matches the user's intent before writing markup:

| Archetype | Use for | Layout frame | Reference |
| --- | --- | --- | --- |
| **Status utility** | `/offline`, `not-found`, `error`, `loading` | Full-viewport centered `<Status>` with `<StatusDots />`, `<StatusToolbar />` (optional), visual mark, two-tone title, concise description, pill `<StatusMeta>`, pill actions | `src/components/ui/status.tsx` |
| **Editorial / Legal** | `/privacy`, terms, docs, release notes | Sticky/clean top bar (`Logo` + subtle utility nav/theme switcher), `60ch–65ch` primary reading column (`max-w-3xl` container with `max-w-[65ch]` prose), optional sticky section index on `lg:`, structured summary cards (`bg-card` + `bg-paper` cells) | [`patterns.md`](patterns.md#editorial-legal-layout) |
| **Workspace / Card** | Auth, PWA status, account panels | `rounded-2xl border border-border bg-card p-6` outer surface with `rounded-xl border border-border bg-paper px-3.5 py-2.5` inner detail cells | `src/features/pwa/components/pwa-status-card.tsx` |

## 3. Enforce typography, layout, and UI polish

- **Type & measure**: Set `font-sans` (`Geist`) for UI and prose, `font-mono` (`Geist Mono`) for IDs, paths, timestamps, and status pills. Apply `tabular-nums` to changing numbers or dates, `<bdi>` around emails/IDs/paths, `text-balance` on headings, `text-pretty` on paragraphs, and `max-w-[65ch]` with unitless `leading-relaxed` (`1.625`) on long-form prose.
- **Typographic punctuation**: Use real `’`, `—`, `–`, and `…` in rendered UI copy; keep straight quotes in code blocks or monospace identifiers.
- **Spacing & nesting**: Separate groups by at least 2× the intra-group gap (`gap-3` inside, `space-y-6` or `mt-8` between). Keep nested radii concentric (`outer = inner + padding`, e.g., `rounded-2xl` card with `p-3` wrapping `rounded-xl` tiles).
- **Icons & controls**: Import icons from `@hugeicons/core-free-icons` and render via `<Icon />` (`src/components/ui/icon.tsx`) matching stroke weight to nearby text (`1.5`–`2`). Use `<Button />` or `buttonVariants()` (`src/components/ui/button.tsx`) for standard UI actions, and `StatusButton` / `statusActionClass` for pill actions inside `<Status>`.
- **Logical CSS**: Use `ms-*`, `me-*`, `ps-*`, `pe-*`, `inset-s-*`, `inset-e-*`, `text-start`, and `rtl:` mirror utilities for direction-dependent layout.

## 4. Build accessibility and motion into the first draft

- **Landmarks & headings**: Expose one `<main>` landmark, one `<h1>` per page, sequential `h1 → h2 → h3` headings, and a skip link (`Skip to content`) whenever a header or nav precedes `<main>`.
- **Native semantics**: Use `<a href>` / Next `<Link>` for navigation and `<button type="button">` for actions. Use `<dl>` / `<dt>` / `<dd>` for key-value metadata grids.
- **Accessible states & live updates**: Announce connectivity or async status changes in a persistent `<output>` or `role="status"` region mounted before its text updates; reserve `role="alert"` for errors. Keep hit targets ≥ `40px` (`min-h-10` / `size-10`) and visible `:focus-visible` outlines (`outline-2 outline-offset-2 outline-foreground`).
- **Reduced-motion gate**: Wrap entrance translations/blurs (`status-enter` or custom reveals) in `@media (prefers-reduced-motion: no-preference)`. Keep transitions explicit (`transition-[color,background-color,border-color,scale] duration-150 ease-out`) and press feedback at `active:scale-[0.96]` on enabled controls.
- **Next.js 16 compatibility**: Keep pages compatible with `cacheComponents: true` and `typedRoutes: true`. Push client-only hooks (`useOffline`, `usePwa`, `useThemeToggle`) into leaf `"use client"` components while keeping `page.tsx` as a Server Component exporting `metadata`.

## 5. Verify before finishing

1. Inspect both light and dark token pairs (`bg-background`, `bg-card`, `bg-paper`, `text-foreground`, `text-muted-foreground`, `text-accent`) and forced-colors borders.
2. Check mobile (`320px`+) reflow, `min-w-0` on flex/grid children, and `scroll-mt-*` / `scroll-padding-top` on anchored headings under sticky headers.
3. Run `pnpm check` (Biome lint + format) and `pnpm typecheck` (`tsc --noEmit`), plus `pnpm build` when routes or Server/Client boundaries change.
