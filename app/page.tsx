import { Hero } from "@/components/marketing/hero";
import { VideoSection } from "@/components/marketing/video-section";
import { StatsRow } from "@/components/marketing/stats-row";
import { ValueProps } from "@/components/marketing/value-props";
import { CurriculumAccordion } from "@/components/marketing/curriculum-accordion";
import { BioSection } from "@/components/marketing/bio-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { PricingSection } from "@/components/marketing/pricing-section";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { FinalCta } from "@/components/marketing/final-cta";
import { ScrollToPricing } from "@/components/marketing/scroll-to-pricing";
import { ADDON_SLUGS, TIER_SLUGS, getCurrentPrice } from "@/lib/pricing/schedule";
import { getPricingNow, isPricingOverrideAllowed } from "@/lib/pricing/now";
import { pickTrackingParams } from "@/lib/stripe/checkout";

// Prices depend on the current time, so never serve a cached copy.
export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string") search.set(key, value);
  }

  const now = getPricingNow(search.get("pricing_now"));
  const prices = Object.fromEntries(
    [...TIER_SLUGS, ...ADDON_SLUGS].map((slug) => [slug, getCurrentPrice(slug, now)])
  ) as Parameters<typeof PricingSection>[0]["prices"];

  // Carry campaign attribution (and, on previews, the time override) onto
  // the checkout links.
  const buyParams = new URLSearchParams(pickTrackingParams(search));
  const pricingNow = search.get("pricing_now");
  if (pricingNow && isPricingOverrideAllowed()) buyParams.set("pricing_now", pricingNow);
  const buyQuery = buyParams.size ? `?${buyParams.toString()}` : "";

  return (
    <>
      <ScrollToPricing />
      <Hero coursePrice={prices.course} />
      <PricingSection prices={prices} buyQuery={buyQuery} />
      <VideoSection />
      <StatsRow />
      <ValueProps />
      <CurriculumAccordion />
      <BioSection />
      <TestimonialsSection />
      <FaqAccordion />
      <FinalCta coursePrice={prices.course} />
    </>
  );
}
