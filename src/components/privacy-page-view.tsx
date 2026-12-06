import {
  ArrowLeft02Icon,
  CookieIcon,
  Database01Icon,
  HardDriveIcon,
  LockPasswordIcon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import type { CSSProperties } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Icon, type IconType } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";

const HEADER_DOTS_STYLE: CSSProperties = {
  backgroundImage:
    "radial-gradient(circle, currentColor 1.25px, transparent 1.25px)",
  backgroundSize: "24px 24px",
  maskImage:
    "linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.5) 55%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.5) 55%, transparent 100%)",
};

interface HighlightItem {
  id: string;
  label: string;
  value: string;
  detail: string;
  icon: IconType;
}

const PRIVACY_HIGHLIGHTS: HighlightItem[] = [
  {
    id: "auth",
    label: "Authentication",
    value: "OAuth only",
    detail: "Sign in with GitHub or Google — no SketchBoard passwords stored.",
    icon: LockPasswordIcon,
  },
  {
    id: "cookies",
    label: "Cookies",
    value: "Essential only",
    detail: "HttpOnly session cookies only; zero ad or behavioral trackers.",
    icon: CookieIcon,
  },
  {
    id: "database",
    label: "OAuth tokens",
    value: "Encrypted at rest",
    detail: "Stored in PostgreSQL with Better Auth token encryption enabled.",
    icon: Database01Icon,
  },
  {
    id: "offline",
    label: "Offline storage",
    value: "On your device",
    detail: "Service worker caches the app shell and icons; clearable anytime.",
    icon: HardDriveIcon,
  },
];

interface TocItem {
  id: string;
  label: string;
}

const TOC_ITEMS: TocItem[] = [
  { id: "overview", label: "1. Overview" },
  { id: "data-collected", label: "2. Information we collect" },
  { id: "cookies-storage", label: "3. Cookies & offline cache" },
  { id: "protection", label: "4. How we protect data" },
  { id: "controls", label: "5. Your controls" },
  { id: "updates", label: "6. Policy updates" },
];

interface StorageRow {
  mechanism: string;
  purpose: string;
  scope: string;
  control: string;
}

const STORAGE_ROWS: StorageRow[] = [
  {
    mechanism: "Session cookie (HttpOnly)",
    purpose: "Keeps your signed-in session active and protects requests.",
    scope: "Essential · compact 5 min cookie cache + session expiry",
    control: "Sign out or clear site cookies",
  },
  {
    mechanism: "Theme preference",
    purpose: "Remembers light, dark, or system appearance without flashing.",
    scope: "Local browser storage only",
    control: "Toggle with Alt+Shift+D or clear site data",
  },
  {
    mechanism: "Service worker cache",
    purpose: "Stores icons, static assets, and the /offline fallback page.",
    scope: "Local cache (sketchboard-shell-v1, sketchboard-assets-v1)",
    control: "Use Reset offline cache or browser storage settings",
  },
  {
    mechanism: "Connectivity HEAD check",
    purpose: "Detects reconnection while offline so pending navigations retry.",
    scope: "Same-origin request only; stops when online",
    control: "Automatic while /offline or offline state is active",
  },
];

export function PrivacyPageView() {
  return (
    <div className="relative min-h-dvh bg-background text-foreground">
      <a
        href="#privacy-title"
        className="sr-only focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-2 focus:outline-offset-2 focus:outline-foreground"
      >
        Skip to privacy policy
      </a>

      <div className="relative">
        <div
          aria-hidden="true"
          style={HEADER_DOTS_STYLE}
          className="pointer-events-none absolute inset-x-0 top-0 h-80 text-border-strong/40"
        />

        <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-5">
          <Logo variant="boxed" size="sm" />

          <div className="flex items-center gap-2.5">
            <Link
              href="/offline"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Offline status
            </Link>
            <Link
              href="/"
              className={buttonVariants({ variant: "secondary", size: "sm" })}
            >
              <Icon icon={ArrowLeft02Icon} size={16} strokeWidth={2} />
              <span>Workspace</span>
            </Link>
          </div>
        </header>
      </div>

      <main id="privacy-content" className="relative z-10">
        <div className="border-b border-border">
          <section
            aria-labelledby="privacy-title"
            className="mx-auto w-full max-w-5xl px-6 pt-8 pb-12 sm:pt-12 sm:pb-14"
          >
            <div className="status-enter inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <Icon
                icon={Shield01Icon}
                size={14}
                strokeWidth={2}
                className="text-accent"
              />
              <span>Privacy &amp; data practices</span>
              <span aria-hidden="true">·</span>
              <time dateTime="2026-12-04" className="font-mono tabular-nums">
                Updated Dec 4, 2026
              </time>
            </div>

            <h1
              id="privacy-title"
              tabIndex={-1}
              className="status-enter [animation-delay:80ms] mt-5 max-w-2xl text-balance text-3xl font-bold tracking-tight text-foreground outline-none sm:text-4xl"
            >
              Your boards stay yours.{" "}
              <span className="font-normal italic text-accent">
                Minimal data, clear boundaries.
              </span>
            </h1>

            <p className="status-enter [animation-delay:160ms] mt-4 max-w-[65ch] text-pretty text-base leading-relaxed text-muted-foreground">
              SketchBoard is an infinite-canvas workspace for diagrams,
              architecture, and rough ideas. This page explains the exact
              account, session, media, and offline data SketchBoard
              handles—without legal filler or hidden tracking.
            </p>

            <dl className="status-enter [animation-delay:240ms] mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PRIVACY_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="min-w-0 rounded-2xl border border-border bg-card p-4"
                >
                  <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <Icon
                      icon={item.icon}
                      size={15}
                      strokeWidth={2}
                      className="shrink-0 text-accent"
                    />
                    <span>{item.label}</span>
                  </dt>
                  <dd className="mt-2 text-sm font-semibold tracking-tight text-foreground">
                    {item.value}
                  </dd>
                  <dd className="mt-1 text-pretty text-xs leading-relaxed text-muted-foreground">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <div className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-12">
            <aside className="min-w-0 lg:sticky lg:top-8 lg:self-start">
              <nav aria-label="On this page" className="space-y-3">
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  On this page
                </p>
                <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                  {TOC_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="inline-flex min-h-9 items-center rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:bg-paper hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground lg:w-full lg:border-transparent lg:bg-transparent lg:px-2.5 lg:text-sm"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <article className="min-w-0 max-w-[65ch] space-y-12 text-base leading-relaxed text-foreground">
              <section id="overview" className="scroll-mt-24 space-y-4">
                <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  1. Overview
                </h2>
                <p className="text-pretty text-muted-foreground">
                  SketchBoard collects only the information needed to
                  authenticate your account, maintain active sessions, manage
                  shared organizations, store uploaded assets, and keep the app
                  reliable when your network drops.
                </p>
                <p className="text-pretty text-muted-foreground">
                  We do not run third-party advertising pixels, sell user
                  records, or share your workspace profile with data brokers.
                </p>
              </section>

              <section
                id="data-collected"
                className="scroll-mt-24 space-y-5 border-t border-border pt-10"
              >
                <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  2. Information we collect
                </h2>

                <div className="space-y-3">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    Account &amp; OAuth profile
                  </h3>
                  <p className="text-pretty text-muted-foreground">
                    Sign-in runs exclusively through Google or GitHub OAuth
                    (email-and-password sign-in is disabled). When you sign in,
                    your provider shares basic profile fields stored in our
                    PostgreSQL database:
                  </p>
                  <ul className="list-disc space-y-2 ps-5 text-pretty text-muted-foreground marker:text-accent">
                    <li>
                      Account identifier, display name, email address, email
                      verification status, and optional avatar image URL.
                    </li>
                    <li>
                      OAuth provider link and encrypted access/refresh tokens so
                      your session can be verified securely.
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    Session &amp; security records
                  </h3>
                  <p className="text-pretty text-muted-foreground">
                    Active sessions record a session token, expiration
                    timestamp, active organization ID, and request metadata such
                    as IP address and browser user agent to support session
                    auditing and rate limiting.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    Organizations &amp; uploaded assets
                  </h3>
                  <p className="text-pretty text-muted-foreground">
                    When you collaborate in an organization, SketchBoard stores
                    organization names, slugs, member roles, and pending email
                    invitations. Media assets uploaded through the workspace are
                    stored in SketchBoard’s configured Cloudinary folder (
                    <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs text-foreground">
                      <bdi>sketchboard</bdi>
                    </code>
                    ).
                  </p>
                </div>
              </section>

              <section
                id="cookies-storage"
                className="scroll-mt-24 space-y-5 border-t border-border pt-10"
              >
                <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  3. Cookies, local storage &amp; offline cache
                </h2>
                <p className="text-pretty text-muted-foreground">
                  SketchBoard uses browser storage strictly for authentication,
                  appearance preferences, and Progressive Web App offline
                  recovery. Optional browser notifications remain off unless you
                  grant permission.
                </p>

                <div className="overflow-x-auto rounded-2xl border border-border bg-card">
                  <table className="w-full min-w-lg border-collapse text-start text-sm">
                    <caption className="sr-only">
                      Cookies and browser storage used by SketchBoard
                    </caption>
                    <thead>
                      <tr className="border-b border-border bg-paper text-xs font-medium text-muted-foreground">
                        <th scope="col" className="px-4 py-3 text-start">
                          Mechanism
                        </th>
                        <th scope="col" className="px-4 py-3 text-start">
                          Purpose
                        </th>
                        <th scope="col" className="px-4 py-3 text-start">
                          Scope &amp; retention
                        </th>
                        <th scope="col" className="px-4 py-3 text-start">
                          Your control
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-xs leading-relaxed">
                      {STORAGE_ROWS.map((row) => (
                        <tr key={row.mechanism} className="align-top">
                          <th
                            scope="row"
                            className="px-4 py-3.5 text-start font-semibold text-foreground"
                          >
                            {row.mechanism}
                          </th>
                          <td className="px-4 py-3.5 text-pretty text-muted-foreground">
                            {row.purpose}
                          </td>
                          <td className="px-4 py-3.5 text-pretty text-muted-foreground">
                            {row.scope}
                          </td>
                          <td className="px-4 py-3.5 text-pretty text-foreground">
                            {row.control}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section
                id="protection"
                className="scroll-mt-24 space-y-4 border-t border-border pt-10"
              >
                <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  4. How we protect data
                </h2>
                <p className="text-pretty text-muted-foreground">
                  Authentication runs server-side with Better Auth using signed{" "}
                  <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs text-foreground">
                    HttpOnly
                  </code>{" "}
                  session cookies, OAuth tokens encrypted at rest, strict
                  trusted origin checks, and built-in rate limiting. External
                  profile images are loaded with{" "}
                  <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs text-foreground">
                    no-referrer
                  </code>{" "}
                  so third-party image hosts do not receive page referrer
                  details.
                </p>
              </section>

              <section
                id="controls"
                className="scroll-mt-24 space-y-4 border-t border-border pt-10"
              >
                <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  5. Your controls
                </h2>
                <ul className="list-disc space-y-2.5 ps-5 text-pretty text-muted-foreground marker:text-accent">
                  <li>
                    <strong className="font-semibold text-foreground">
                      End your session:
                    </strong>{" "}
                    Signing out immediately invalidates your active browser
                    session cookie.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">
                      Revoke OAuth access:
                    </strong>{" "}
                    Remove SketchBoard anytime from your Google Account or
                    GitHub authorized applications settings.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">
                      Clear offline cache:
                    </strong>{" "}
                    Refresh or wipe locally cached app-shell files from the{" "}
                    <Link
                      href="/offline"
                      className="font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    >
                      offline status page
                    </Link>{" "}
                    or your browser’s site storage controls.
                  </li>
                </ul>
              </section>

              <section
                id="updates"
                className="scroll-mt-24 space-y-4 border-t border-border pt-10"
              >
                <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  6. Policy updates
                </h2>
                <p className="text-pretty text-muted-foreground">
                  When SketchBoard adds new storage, analytics, or third-party
                  integrations, this document is updated alongside those changes
                  and marked with a new revision date at the top of the page.
                </p>
              </section>
            </article>
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
          <Logo hideIcon size="sm" />

          <nav aria-label="Footer links" className="flex flex-wrap gap-5">
            <Link
              href="/"
              className="underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Workspace
            </Link>
            <Link
              href="/auth"
              className="underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Sign in
            </Link>
            <Link
              href="/offline"
              className="underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Offline status
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
