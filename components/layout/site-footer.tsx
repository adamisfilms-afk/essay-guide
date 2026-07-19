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
        <div className="flex items-center">
          <Image
            src="/logo-wide.png"
            alt="The Essay Guide"
            width={320}
            height={64}
            className="h-14 w-auto"
          />
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-600 transition-colors hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://www.instagram.com/thegamsatguide"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-ink-600 transition-colors hover:text-brand-700"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </nav>

        <p className="text-sm text-ink-400">
          &copy; {new Date().getFullYear()} The Essay Guide
        </p>
      </div>
    </footer>
  );
}
