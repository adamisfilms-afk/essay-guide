import Link from "next/link";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="bg-brand-900">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-5 px-4 py-16 text-center sm:px-6 sm:py-20">
        <h2 className="max-w-xl text-3xl text-white sm:text-4xl">
          Ready to score 70+ in Section II?
        </h2>
        <p className="text-brand-100">Full course access from $99.</p>
        <Button
          size="xl"
          className="bg-white text-brand-900 hover:bg-white/90"
          nativeButton={false}
          render={
            <Link href="/checkout">
              Enrol Now <span aria-hidden="true">&rarr;</span>
            </Link>
          }
        />
      </div>
    </section>
  );
}
