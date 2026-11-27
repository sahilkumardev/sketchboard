import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center p-5">
      <div className="w-full max-w-md text-center">
        <h1 className="text-9xl font-extrabold tracking-tight text-primary">
          404
        </h1>
        <p className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </p>
        <p className="mt-4 text-base text-muted-foreground">
          Sorry, we couldn’t find the page you’re looking for.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button>
            <Link href="/">Go back home</Link>
          </Button>
          <Button variant="ghost">
            <Link href="/contact">Contact support</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
