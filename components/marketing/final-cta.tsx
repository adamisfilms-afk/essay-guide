import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createCheckoutSession } from "@/app/checkout/actions";

export function FinalCta() {
  return (
    <section data-ga-section="final-cta" className="bg-brand-900">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-5 px-4 pt-10 pb-16 text-center sm:px-6 sm:pt-12 sm:pb-20">
        <h2 className="max-w-xl text-3xl text-white sm:text-4xl">
          Ready to score 70+ in Section II?
        </h2>
        <p className="text-brand-100">
          Full course access from <span className="font-semibold text-white">$99</span>{" "}
          <span className="opacity-70">+ free essay feedback for limited time</span>
        </p>
        <form action={createCheckoutSession}>
          <input type="hidden" name="slug" value="course" />
          <Button
            type="submit"
            size="xl"
            className="bg-white text-brand-900 hover:bg-white/90"
            data-ga-cta="final-cta-enrol"
            data-ga-event="begin_checkout"
          >
            Enrol Now <ArrowRightIcon className="size-5" aria-hidden="true" />
          </Button>
        </form>
      </div>
    </section>
  );
}
