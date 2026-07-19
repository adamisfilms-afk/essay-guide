import Link from "next/link";

const ADMIN_LINKS = [
  { href: "/admin", label: "Chapters" },
  { href: "/admin/forum", label: "Forum" },
  { href: "/admin/students", label: "Students" },
];

export function AdminNav() {
  return (
    <nav className="border-b border-line bg-surface-2">
      <div className="mx-auto flex max-w-[1120px] gap-1 px-4 sm:px-6">
        {ADMIN_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="border-b-2 border-transparent px-3 py-3 text-sm font-medium text-ink-600 transition-colors hover:text-brand-700"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
