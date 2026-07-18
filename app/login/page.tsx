import { Card } from "@/components/ui/card";
import { LoginForm } from "@/app/login/login-form";

export default function LoginPage() {
  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16 sm:py-24">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl text-ink-900">Sign in</h1>
        <p className="text-ink-600">
          Enter the email you purchased with. We&apos;ll send you a one-time
          login code &mdash; no password needed.
        </p>
      </div>
      <Card className="p-6 shadow-sm">
        <LoginForm />
      </Card>
    </section>
  );
}
