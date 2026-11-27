import {
  Github01Icon,
  GoogleIcon,
  ReturnRequestFreeIcons,
} from "@hugeicons/core-free-icons";
import Link from "next/link";

import { Icon, type IconType } from "@/components/ui/icons";
import { signInWithSocialProvider } from "@/features/auth/actions/sign-in-with-social-provider";
import { SocialSubmitButton } from "@/features/auth/components/social-submit-button";
import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants";

const SOCIAL_PROVIDERS = [
  { id: "google", name: "Google", icon: GoogleIcon },
  { id: "github", name: "GitHub", icon: Github01Icon },
] as const satisfies ReadonlyArray<{
  id: "google" | "github";
  name: string;
  icon: IconType;
}>;

interface SocialAuthButtonsProps {
  callbackURL?: string;
  hasError?: boolean;
}

export function SocialAuthButtons({
  callbackURL = WORKSPACE_ROOT_PATH,
  hasError = false,
}: SocialAuthButtonsProps) {
  return (
    <section aria-label="Authentication options" className="w-full space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Welcome to SketchBoard
        </h1>
        <p className="text-sm text-muted-foreground">
          Sign in or create an account to access your workspace.
        </p>
      </header>

      <form action={signInWithSocialProvider} className="flex flex-col gap-2.5">
        <input type="hidden" name="callbackURL" value={callbackURL} />
        {SOCIAL_PROVIDERS.map(({ id, name, icon }) => (
          <SocialSubmitButton
            key={id}
            provider={id}
            label={`Continue with ${name}`}
            icon={<Icon icon={icon} className="size-4" />}
          />
        ))}
      </form>

      <p className="text-sm leading-relaxed text-muted-foreground">
        By continuing, you agree to SketchBoard{" "}
        <Link
          href="/terms"
          className="underline underline-offset-4 transition-colors hover:text-foreground"
        >
          Terms
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy"
          className="underline underline-offset-4 transition-colors hover:text-foreground"
        >
          Privacy Policy
        </Link>
        .
      </p>

      {hasError ? (
        <div
          role="alert"
          className="flex items-center gap-2 border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive"
        >
          <Icon icon={ReturnRequestFreeIcons} size={16} />
          <span>Authentication failed. Please try again.</span>
        </div>
      ) : null}
    </section>
  );
}
