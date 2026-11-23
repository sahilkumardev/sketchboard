"use client"

// Must stay the first import: it sets where Excalidraw loads its fonts from.
import "./assets"
import "@excalidraw/excalidraw/index.css"
import "@/styles/whiteboard.css"

import { Excalidraw, MainMenu } from "@excalidraw/excalidraw"
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { type RefObject, useCallback, useEffect, useRef, useState } from "react"

import { SyncIndicator } from "@/components/sync-indicator"
import { useScenePersistence } from "@/hooks/use-scene-persistence"
import { useWorkspaceSync } from "@/hooks/use-workspace-sync"
import { signOut, useSession } from "@/lib/auth-client"
import { clearOfflinePages } from "@/lib/pwa"

const GITHUB_URL = "https://github.com/sahilkumardev/sketchspace"
const CONTACT_URL = "https://github.com/sahilkumardev"

interface WorkspaceSyncUIProps {
  slug: string
  sceneId: string
  api: ExcalidrawImperativeAPI | null
  signInHref: string
  syncNowRef: RefObject<(() => Promise<void>) | null>
}

function WorkspaceSyncUI({
  slug,
  sceneId,
  api,
  signInHref,
  syncNowRef,
}: WorkspaceSyncUIProps) {
  const router = useRouter()
  const { status, syncNow } = useWorkspaceSync({ slug, sceneId, api })

  useEffect(() => {
    syncNowRef.current = syncNow
    return () => {
      syncNowRef.current = null
    }
  }, [syncNow, syncNowRef])

  return (
    <SyncIndicator
      status={status}
      onSyncNow={() => void syncNow()}
      onSignIn={() => router.push(signInHref)}
    />
  )
}

interface WhiteboardCanvasProps {
  sceneId: string
  /** null on the default canvas, which is local-only and never syncs. */
  workspaceSlug: string | null
}

export default function WhiteboardCanvas({
  sceneId,
  workspaceSlug,
}: WhiteboardCanvasProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { theme, resolvedTheme, setTheme } = useTheme()
  const { data: session, isPending } = useSession()
  const { initialData, onChange } = useScenePersistence(sceneId)
  const [api, setApi] = useState<ExcalidrawImperativeAPI | null>(null)
  const syncNowRef = useRef<(() => Promise<void>) | null>(null)

  // One theme source (next-themes) drives the app's `dark` class AND Excalidraw.
  const excalidrawTheme = resolvedTheme === "light" ? "light" : "dark"
  const menuTheme = theme === "light" || theme === "dark" ? theme : "system"
  const signInHref = `/auth?callbackUrl=${encodeURIComponent(pathname)}`

  const renderTopRightUI = useCallback(
    () =>
      workspaceSlug ? (
        <WorkspaceSyncUI
          slug={workspaceSlug}
          sceneId={sceneId}
          api={api}
          signInHref={signInHref}
          syncNowRef={syncNowRef}
        />
      ) : null,
    [workspaceSlug, sceneId, api, signInHref]
  )

  async function handleSignOut() {
    await signOut()
    await clearOfflinePages()
    router.refresh()
  }

  return (
    <div className="h-screen w-full">
      <Excalidraw
        theme={excalidrawTheme}
        initialData={initialData}
        onChange={onChange}
        excalidrawAPI={setApi}
        renderTopRightUI={renderTopRightUI}
      >
        <MainMenu>
          <MainMenu.DefaultItems.LoadScene />
          <MainMenu.DefaultItems.Export />
          <MainMenu.DefaultItems.SaveAsImage />
          <MainMenu.DefaultItems.ClearCanvas />
          {workspaceSlug ? (
            <MainMenu.Item onSelect={() => void syncNowRef.current?.()}>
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
  )
}
