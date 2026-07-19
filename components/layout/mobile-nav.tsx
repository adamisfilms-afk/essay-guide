"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type NavLink = { href: string; label: string };

export function MobileNav({
  links,
  session,
  signOutAction,
}: {
  links: NavLink[];
  session?: { role: string } | null;
  signOutAction?: () => Promise<void>;
}) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="lg:hidden" />
        }
      >
        <MenuIcon />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>
      <SheetContent side="right" className="w-3/4 gap-0">
        <SheetHeader>
          <SheetTitle className="font-display text-lg">
            The Essay Guide
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 p-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2 py-2.5 text-base text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}

          {session && (
            <>
              <div className="my-2 border-t border-line" />
              {session.role === "admin" && (
                <Link
                  href="/admin"
                  className="rounded-md px-2 py-2.5 text-base text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
                >
                  Admin
                </Link>
              )}
              <Link
                href="/dashboard"
                className="rounded-md px-2 py-2.5 text-base text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                Dashboard
              </Link>
              <Link
                href="/settings"
                className="rounded-md px-2 py-2.5 text-base text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                Settings
              </Link>
              {signOutAction && (
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="w-full rounded-md px-2 py-2.5 text-left text-base text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
                  >
                    Sign out
                  </button>
                </form>
              )}
            </>
          )}

          {session === null && (
            <>
              <div className="my-2 border-t border-line" />
              <Link
                href="/login"
                className="rounded-md px-2 py-2.5 text-base text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                Sign in
              </Link>
            </>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
