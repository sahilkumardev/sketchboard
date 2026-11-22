"use client"

import { useSession } from "@/lib/auth-client"

export default function Home() {
  const session = useSession()

  return (
    <main>
      Sketch space
      {session.data ? (
        <div>{session.data.user.name}</div>
      ) : (
        <div>
          <p>Not logged in</p>
        </div>
      )}
    </main>
  )
}
