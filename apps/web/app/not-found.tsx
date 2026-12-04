import { Button } from "@blsa/ui";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-ivory px-6 text-center">
      <p className="eyebrow text-gold-deep">404</p>
      <h1 className="mt-4 font-display text-display-lg text-purple-deep">This page could not be found.</h1>
      <p className="mt-4 max-w-md text-stone-strong">The address may have changed, or the page may no longer be published.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button asChild variant="primary">
          <Link href="/">Return home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/events">Upcoming events</Link>
        </Button>
      </div>
    </main>
  );
}
