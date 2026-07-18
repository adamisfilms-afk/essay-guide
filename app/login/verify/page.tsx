import { Card } from "@/components/ui/card";
import { VerifyForm } from "@/app/login/verify/verify-form";

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email = "" } = await searchParams;

  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16 sm:py-24">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl text-ink-900">Enter your code</h1>
        <p className="text-ink-600">
          We sent a 6-digit code to <strong>{email}</strong>. It expires in
          10 minutes.
        </p>
      </div>
      <Card className="p-6 shadow-sm">
        <VerifyForm email={email} />
      </Card>
    </section>
  );
}
