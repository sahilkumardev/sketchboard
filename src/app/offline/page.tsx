// Static on purpose (no session, no data): it is precached by the service
// worker and shown when a page is requested offline and was never opened
// before.
export default function OfflinePage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-xl font-semibold">You are offline</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        This page has not been opened on this device before, so it is not
        available without a connection. Pages you have used already open
        offline.
      </p>
      {/* A plain link on purpose: it must do a full page load. */}
      <a
        href="/"
        className="text-sm text-muted-foreground underline-offset-4 hover:underline"
      >
        Go to the default canvas
      </a>
    </div>
  )
}
