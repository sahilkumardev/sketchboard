"use client";

import "@excalidraw/excalidraw/index.css";
import "@/styles/whiteboard.css";

import { Excalidraw, MainMenu } from "@excalidraw/excalidraw";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

import { signOut, useSession } from "@/lib/auth-client";

const GITHUB_URL = "https://github.com/sahilkumardev/sketchspace";
const CONTACT_URL = "https://github.com/sahilkumardev";

export default function WhiteboardCanvas() {
  const router = useRouter();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { data: session, isPending } = useSession();

  const excalidrawTheme = resolvedTheme === "light" ? "light" : "dark";
  const menuTheme = theme === "light" || theme === "dark" ? theme : "system";

  async function handleSignOut() {
    await signOut();
    router.refresh();
  }

  return (
    <div className="h-screen w-full">
      <Excalidraw theme={excalidrawTheme}>
        {/* Passing our own children replaces Excalidraw's default menu list,
            so Excalidraw+, Socials, Discord and its sign-in are gone. */}
        <MainMenu>
          <MainMenu.DefaultItems.LoadScene />
          <MainMenu.DefaultItems.Export />
          <MainMenu.DefaultItems.SaveAsImage />
          <MainMenu.DefaultItems.ClearCanvas />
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
            <MainMenu.Item onSelect={() => router.push("/auth")}>
              Sign in
            </MainMenu.Item>
          ) : null}
        </MainMenu>
      </Excalidraw>
    </div>
  );
}
