import type { Metadata } from "next";
import { Suspense } from "react";

import { getServerSession } from "@/auth/lib/server-session";
import {
  GuestEditorLoadingFallback,
  GuestEditorShell,
} from "@/boards/components/guest-editor-shell";

export const metadata: Metadata = {
  description:
    "Open an infinite Excalidraw canvas on SketchBoard for diagrams, architecture, and rough ideas.",
};

async function HomeContent({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  const [session, resolvedSearchParams] = await Promise.all([
    getServerSession(),
    searchParams,
  ]);

  return (
    <GuestEditorShell
      isAuthenticated={session !== null}
      shouldPromptImport={resolvedSearchParams.importGuest === "1"}
    />
  );
}

export default function Home(props: PageProps<"/">) {
  return (
    <Suspense fallback={<GuestEditorLoadingFallback />}>
      <HomeContent searchParams={props.searchParams} />
    </Suspense>
  );
}
