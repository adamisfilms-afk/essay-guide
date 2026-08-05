import { createAdminClient } from "@/lib/supabase/admin";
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

export default async function Home() {
  const db = createAdminClient();
  const { data: products } = await db
    .from("products")
    .select("slug, name, price_aud_cents, feedback_credits, grants_mock_exam, active")
    .eq("active", true)
    .order("price_aud_cents", { ascending: true });

  return (
    <>
      <Hero />
      <PricingSection products={products ?? []} />
      <VideoSection />
      <StatsRow />
      <ValueProps />
      <CurriculumAccordion />
      <BioSection />
      <TestimonialsSection />
      <FaqAccordion />
      <FinalCta />
    </>
  );
}
