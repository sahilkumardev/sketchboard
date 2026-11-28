import { getServerSession } from "@/features/auth/server/get-server-session"
import { GuestEditorShell } from "@/features/canvas/components/guest-editor-shell"

interface HomePageProps {
  searchParams: Promise<{ importGuest?: string }>
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const [session, resolvedSearchParams] = await Promise.all([
    getServerSession(),
    searchParams,
  ])

  return (
    <GuestEditorShell
      isAuthenticated={session !== null}
      shouldPromptImport={resolvedSearchParams.importGuest === "1"}
    />
  )
}
