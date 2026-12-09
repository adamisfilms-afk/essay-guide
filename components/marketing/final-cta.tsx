import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatAud, type CurrentPrice } from "@/lib/pricing/schedule";

export function FinalCta({ coursePrice }: { coursePrice: CurrentPrice }) {
  return (
    <section data-ga-section="final-cta" className="bg-brand-900">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-5 px-4 pt-10 pb-16 text-center sm:px-6 sm:pt-12 sm:pb-20">
        <h2 className="max-w-xl text-3xl text-white sm:text-4xl">
          Ready to score 70+ in Section II?
        </h2>
        <p className="text-brand-100">
          Full course access from{" "}
          {coursePrice.onSale && (
            <>
              <s className="opacity-70">{formatAud(coursePrice.fullAmount)}</s>{" "}
            </>
          )}
          <span className="font-semibold text-white">{formatAud(coursePrice.amount)}</span>
        </p>
        <Button
          size="xl"
          className="bg-white text-brand-900 hover:bg-white/90"
          nativeButton={false}
          render={
            <Link href="#pricing" data-ga-cta="final-cta-enrol">
              Enrol Now <ArrowRightIcon className="size-5" aria-hidden="true" />
            </Link>
          }
        />
      </div>
    </section>
  );
}
