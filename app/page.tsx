import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-col items-start gap-6 px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="max-w-2xl text-4xl text-ink-900 sm:text-5xl">
        Master the Essay and Score 70+ in Section II.
      </h1>
      <p className="max-w-xl text-lg text-ink-600">
        The GAMSAT Section II essay course is moving to a brand new home.
        This page is a foundation build &mdash; the full marketing page
        lands next.
      </p>
      <div className="flex gap-3">
        <Button
          size="lg"
          nativeButton={false}
          render={
            <Link href="/checkout">
              Enrol Now <span aria-hidden="true">&rarr;</span>
            </Link>
          }
        />
        <Button variant="outline" size="lg">
          See what&apos;s inside
        </Button>
      </div>

      <Card className="mt-8 w-full max-w-md p-6 text-sm text-ink-600 shadow-sm">
        Design system + data model foundation (M1) is in place. Landing
        page content, checkout, LMS, and community come in the next
        milestones.
      </Card>
    </section>
  );
}
