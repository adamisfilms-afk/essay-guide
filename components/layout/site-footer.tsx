import Link from "next/link";
import Image from "next/image";

const FOOTER_LINKS = [
  { href: "/#curriculum", label: "Course" },
  { href: "/community", label: "Community" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="The Essay Guide"
            width={32}
            height={32}
            className="h-8 w-8"
          />
          <span className="font-display text-lg text-ink-900">
            The Essay Guide
          </span>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-600 transition-colors hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-sm text-ink-400">
          &copy; {new Date().getFullYear()} The Essay Guide
        </p>
      </div>
    </footer>
  );
}
