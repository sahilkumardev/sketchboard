"use client";

// Must stay the first import: it sets where Excalidraw loads its fonts from.
// import "./excalidraw-assets";
import "@excalidraw/excalidraw/index.css";
import "@/styles/whiteboard.css";

import { Excalidraw, MainMenu } from "@excalidraw/excalidraw";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useState } from "react";

import { SyncIndicator } from "@/components/sync-indicator";
import { useScenePersistence } from "@/hooks/use-scene-persistence";
import { useWorkspaceSync } from "@/hooks/use-workspace-sync";
import { signOut, useSession } from "@/lib/auth-client";

// import { clearOfflinePages } from "@/lib/pwa";

// Update these two before shipping. Contact can be an email (mailto:), a
// WhatsApp link, or a profile page.
const GITHUB_URL = "https://github.com/sahilkumardev/sketchspace";
const CONTACT_URL = "https://github.com/sahilkumardev";

interface WhiteboardCanvasProps {
  sceneId: string;
  /** null on the default canvas, which is local-only and never syncs. */
  workspaceSlug: string | null;
}

export default function WhiteboardCanvas({
  sceneId,
  workspaceSlug,
}: WhiteboardCanvasProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { data: session, isPending } = useSession();
  const { initialData, onChange } = useScenePersistence(sceneId);
  const [api, setApi] = useState<ExcalidrawImperativeAPI | null>(null);
  const { status, syncNow } = useWorkspaceSync({
    slug: workspaceSlug,
    sceneId,
    api,
  });

  // One theme source (next-themes) drives the app's `dark` class AND Excalidraw.
  const excalidrawTheme = resolvedTheme === "light" ? "light" : "dark";
  const menuTheme = theme === "light" || theme === "dark" ? theme : "system";
  const signInHref = `/auth?callbackUrl=${encodeURIComponent(pathname)}`;

  async function handleSignOut() {
    await signOut();
    // Do not leave this user's pages cached for the next person offline.
    // await clearOfflinePages();
    // Re-renders the server page: a workspace becomes the locked screen.
    router.refresh();
  }

  return (
    <div className="h-screen w-full">
      <Excalidraw
        theme={excalidrawTheme}
        initialData={initialData}
        onChange={onChange}
        excalidrawAPI={setApi}
        renderTopRightUI={() =>
          workspaceSlug ? (
            <SyncIndicator
              status={status}
              onSyncNow={() => void syncNow()}
              onSignIn={() => router.push(signInHref)}
            />
          ) : null
        }
      >
        {/* Passing our own children replaces Excalidraw's default menu list,
            so Excalidraw+, Socials, Discord and its sign-in are gone. */}
        <MainMenu>
          <MainMenu.DefaultItems.LoadScene />
          <MainMenu.DefaultItems.Export />
          <MainMenu.DefaultItems.SaveAsImage />
          <MainMenu.DefaultItems.ClearCanvas />
          {workspaceSlug ? (
            <MainMenu.Item onSelect={() => void syncNow()}>
              Sync now
            </MainMenu.Item>
          ) : null}
          <MainMenu.Separator />
          <MainMenu.DefaultItems.ToggleTheme
            allowSystemTheme
            theme={menuTheme}
            onSelect={setTheme}
          />
          <MainMenu.ItemLink href={GITHUB_URL}>GitHub</MainMenu.ItemLink>
          <MainMenu.ItemLink href={CONTACT_URL}>Contact</MainMenu.ItemLink>
          <MainMenu.Separator />
          {!isPending && session ? (
            <MainMenu.Item onSelect={() => void handleSignOut()}>
              Sign out
            </MainMenu.Item>
          ) : null}
          {!isPending && !session ? (
            <MainMenu.Item onSelect={() => router.push(signInHref)}>
              Sign in
            </MainMenu.Item>
          ) : null}
        </MainMenu>
      </Excalidraw>
    </div>
  );
}
