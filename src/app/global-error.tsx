"use client"

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center bg-[#F7F6F3] p-6 font-sans text-[#18181B]">
        <section className="w-full max-w-sm border border-[#E5E5E5] bg-white p-6">
          <h1 className="text-sm font-semibold tracking-tight">
            Application error
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#525252]">
            SketchSpace encountered an unexpected error. Reload to restore your
            workspace.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 bg-[#B84A39] px-3.5 py-2 text-xs font-medium text-white outline-none hover:bg-[#9E3C2D]"
          >
            Reload Application
          </button>
        </section>
      </body>
    </html>
  )
}
