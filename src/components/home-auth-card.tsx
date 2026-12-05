import {
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  LogInIcon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";

import { SignOutButton } from "@/auth/components/sign-out-button";
import { getWorkspaceContext } from "@/auth/lib/server-session";
import { EntityAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DetailItem,
  DetailList,
} from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Separator } from "@/components/ui/separator";
import { OrganizationSwitcher } from "@/organization/components/organization-switcher";

function formatExpiry(date: Date): string {
  return `${new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(date))} UTC`;
}

export async function HomeAuthCard() {
  const { session, workspace } = await getWorkspaceContext();

  if (!session) {
    return (
      <Card aria-labelledby="home-auth-heading" className="w-full">
        <CardHeader>
          <CardTitle>
            <h2
              id="home-auth-heading"
              className="text-balance text-lg font-semibold tracking-tight text-foreground"
            >
              Not signed in
            </h2>
          </CardTitle>
          <CardDescription>
            Sign in with Google or GitHub to preview your active session
            details.
          </CardDescription>
        </CardHeader>

        <CardFooter className="flex-wrap gap-3">
          <Link
            href="/auth"
            className={buttonVariants({ variant: "default", size: "default" })}
          >
            <Icon icon={LogInIcon} size={18} strokeWidth={2} />
            <span>Sign in</span>
          </Link>
        </CardFooter>
      </Card>
    );
  }

  const { user, session: activeSession } = session;
  const { activeOrganization } = workspace;
  const expiresLabel = formatExpiry(activeSession.expiresAt);

  return (
    <Card aria-labelledby="home-auth-heading" className="w-full">
      <CardHeader className="gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <EntityAvatar
            src={user.image}
            name={user.name}
            fallbackText={user.email}
            shape="circle"
            size="lg"
          />

          <div className="min-w-0 space-y-0.5">
            <CardTitle>
              <h2
                id="home-auth-heading"
                className="text-balance wrap-break-word text-base font-semibold tracking-tight text-foreground"
              >
                {user.name}
              </h2>
            </CardTitle>
            <CardDescription className="break-all text-sm">
              <bdi>{user.email}</bdi>
            </CardDescription>
          </div>
        </div>

        <CardAction>
          <Badge variant="secondary">
            <Icon
              icon={
                user.emailVerified ? CheckmarkCircle02Icon : AlertCircleIcon
              }
              size={14}
              strokeWidth={2}
              className={user.emailVerified ? "text-foreground" : "text-accent"}
            />
            <span>{user.emailVerified ? "Verified" : "Unverified"}</span>
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-6">
        <DetailList>
          <DetailItem label="User ID">
            <span className="break-all font-mono">
              <bdi>{user.id}</bdi>
            </span>
          </DetailItem>

          <DetailItem label="Session ID">
            <span className="break-all font-mono">
              <bdi>{activeSession.id}</bdi>
            </span>
          </DetailItem>

          <DetailItem label="Expires">
            <span className="tabular-nums">{expiresLabel}</span>
          </DetailItem>

          <DetailItem label="Active organization">
            {activeOrganization ? (
              <span className="flex flex-col gap-0.5">
                <span className="truncate font-medium">
                  {activeOrganization.name}
                </span>
                <span className="break-all font-mono text-[11px] text-muted-foreground">
                  <bdi>{activeOrganization.id}</bdi>
                </span>
              </span>
            ) : (
              <span className="font-mono">None</span>
            )}
          </DetailItem>
        </DetailList>

        <Separator />

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              Switch organization
            </p>
            <Link
              href="/organization"
              className="text-xs font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Manage workspace
            </Link>
          </div>

          <OrganizationSwitcher
            workspace={workspace}
            surface="paper"
            align="start"
          />
        </div>
      </CardContent>

      <CardFooter className="flex-wrap items-start justify-between gap-3">
        <SignOutButton />
        <Link
          href="/create-organization"
          className={buttonVariants({ variant: "outline", size: "default" })}
        >
          <Icon icon={PlusSignIcon} size={16} strokeWidth={2} />
          <span>New organization</span>
        </Link>
      </CardFooter>
    </Card>
  );
}
