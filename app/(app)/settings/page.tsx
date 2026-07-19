import Link from "next/link";
import { Card } from "@/components/ui/card";

const SETTINGS_LINKS = [
  { href: "/settings/account", label: "Account", description: "Update your display name." },
  {
    href: "/settings/notifications",
    label: "Notifications",
    description: "Choose which community emails you receive.",
  },
];

export default function SettingsPage() {
  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16 sm:py-24">
      <h1 className="text-3xl text-ink-900">Settings</h1>

      <div className="flex flex-col gap-3">
        {SETTINGS_LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="p-6 shadow-sm transition-colors hover:ring-brand-300">
              <p className="text-lg text-ink-900">{link.label}</p>
              <p className="text-sm text-ink-600">{link.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
