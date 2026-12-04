import {
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  LogInIcon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SignOutButton } from "@/features/auth/components/sign-out-button";
import { getServerSession } from "@/features/auth/lib/get-server-session";

function formatExpiry(date: Date): string {
  return `${new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(date))} UTC`;
}

function getUserInitial(name: string, email: string): string {
  const source = name.trim() || email.trim();
  return source ? source[0].toUpperCase() : "?";
}

export async function HomeAuthCard() {
  const session = await getServerSession();

  if (!session) {
    return (
      <article
        aria-labelledby="home-auth-heading"
        className="w-full rounded-2xl border border-border bg-card p-6"
      >
        <header className="space-y-1.5">
          <h2
            id="home-auth-heading"
            className="text-balance text-lg font-semibold tracking-tight text-foreground"
          >
            Not signed in
          </h2>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            Sign in with Google or GitHub to preview your active session
            details.
          </p>
        </header>

        <footer className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href="/auth"
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            <Icon icon={LogInIcon} size={18} strokeWidth={2} />
            <span>Sign in</span>
          </Link>
        </footer>
      </article>
    );
  }

  const { user, session: activeSession } = session;
  const expiresLabel = formatExpiry(activeSession.expiresAt);
  const initial = getUserInitial(user.name, user.email);

  return (
    <article
      aria-labelledby="home-auth-heading"
      className="w-full rounded-2xl border border-border bg-card p-6"
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          {user.image ? (
            <Image
              src={user.image}
              alt=""
              width={44}
              height={44}
              unoptimized
              referrerPolicy="no-referrer"
              className="size-11 shrink-0 rounded-full object-cover outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
            />
          ) : (
            <span
              aria-hidden="true"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-paper text-sm font-semibold text-foreground"
            >
              {initial}
            </span>
          )}

          <div className="min-w-0 space-y-0.5">
            <h2
              id="home-auth-heading"
              className="wrap-break-word text-base font-semibold tracking-tight text-foreground"
            >
              {user.name}
            </h2>
            <p className="break-all text-sm text-muted-foreground">
              <bdi>{user.email}</bdi>
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-2.5 py-1 text-xs font-medium text-foreground">
          <Icon
            icon={user.emailVerified ? CheckmarkCircle02Icon : AlertCircleIcon}
            size={14}
            strokeWidth={2}
            className={user.emailVerified ? "text-foreground" : "text-accent"}
          />
          <span>{user.emailVerified ? "Verified" : "Unverified"}</span>
        </span>
      </header>

      <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
          <dt className="text-xs font-medium text-muted-foreground">User ID</dt>
          <dd className="break-all font-mono text-xs text-foreground">
            <bdi>{user.id}</bdi>
          </dd>
        </div>

        <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
          <dt className="text-xs font-medium text-muted-foreground">
            Session ID
          </dt>
          <dd className="break-all font-mono text-xs text-foreground">
            <bdi>{activeSession.id}</bdi>
          </dd>
        </div>

        <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
          <dt className="text-xs font-medium text-muted-foreground">Expires</dt>
          <dd className="text-xs text-foreground tabular-nums">
            {expiresLabel}
          </dd>
        </div>

        <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
          <dt className="text-xs font-medium text-muted-foreground">
            Active organization
          </dt>
          <dd className="break-all font-mono text-xs text-foreground">
            <bdi>{activeSession.activeOrganizationId ?? "None"}</bdi>
          </dd>
        </div>
      </dl>

      <footer className="mt-6">
        <SignOutButton />
      </footer>
    </article>
  );
}

export function HomeAuthCardFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading session details"
      className="w-full rounded-2xl border border-border bg-card p-6"
    >
      <div className="flex items-center gap-3.5">
        <div className="size-11 shrink-0 rounded-full bg-paper" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-36 rounded-md bg-paper" />
          <div className="h-3.5 w-48 max-w-full rounded-md bg-paper" />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="h-14 rounded-xl bg-paper" />
        <div className="h-14 rounded-xl bg-paper" />
      </div>
    </section>
  );
}
