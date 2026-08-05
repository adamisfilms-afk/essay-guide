import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/layout/mobile-nav";
import { getSession } from "@/lib/auth/session";
import { signOut } from "@/app/login/actions";
import { createCheckoutSession } from "@/app/checkout/actions";

const NAV_LINKS = [
  { href: "/#curriculum", label: "Course" },
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Essay Feedback" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/#faq", label: "FAQ" },
];

export async function SiteHeader() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface-2/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo-wide.png"
            alt="The Essay Guide"
            width={200}
            height={40}
            className="h-8 w-auto sm:h-9"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-800 transition-colors hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {session ? (
            <div className="hidden items-center gap-2 lg:flex">
              {session.role === "admin" && (
                <Button variant="ghost" nativeButton={false} render={<Link href="/admin">Admin</Link>} />
              )}
              <Button variant="outline" nativeButton={false} render={<Link href="/dashboard">Dashboard</Link>} />
              <Button variant="ghost" nativeButton={false} render={<Link href="/settings">Settings</Link>} />
              <form action={signOut}>
                <Button variant="ghost" type="submit">
                  Sign out
                </Button>
              </form>
            </div>
          ) : (
            <>
              <Button
                variant="ghost"
                className="hidden lg:inline-flex"
                nativeButton={false}
                render={<Link href="/login">Sign in</Link>}
              />
              <form action={createCheckoutSession}>
                <input type="hidden" name="slug" value="course" />
                <Button
                  type="submit"
                  size="lg"
                  className="shrink-0 px-6"
                  data-ga-cta="navbar-enrol"
                  data-ga-event="begin_checkout"
                >
                  Enrol Now
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </Button>
              </form>
            </>
          )}
          <MobileNav links={NAV_LINKS} session={session} signOutAction={signOut} />
        </div>
      </div>
    </header>
  );
}
