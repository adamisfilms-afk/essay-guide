import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "What does the course cover?",
    answer:
      "4 chapters and 18 lessons covering everything from what Section II actually tests to a step-by-step system for planning, structuring, and writing a 70+ essay.",
  },
  {
    question: "How long do I have access?",
    answer:
      "Access to whatever you purchase doesn't expire - once you're enrolled, the course is yours to revisit as often as you like.",
  },
  {
    question: "Is this only for Section II?",
    answer:
      "Yes - this course is built specifically around GAMSAT Section II (the essay section), not the whole exam.",
  },
  {
    question: "What's the difference between the course and essay feedback?",
    answer:
      "The course teaches the system. Essay feedback is a separate add-on where you submit a practice essay and get it reviewed directly - you can buy single, 3-pack, or 5-pack credits.",
  },
  {
    question: "How do I get feedback on my essays?",
    answer:
      "After purchasing a feedback credit, you upload your essay from your dashboard or a confirmation page. It's reviewed and returned, and one credit is used per essay.",
  },
];

export function FaqAccordion() {
  return (
    <section id="faq" data-ga-section="faq" className="mx-auto max-w-[720px] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 sm:pb-24">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">Frequently asked questions</h2>
      </div>

      <Accordion className="mt-10 rounded-xl border border-line bg-surface px-6">
        {FAQS.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="text-base text-ink-900">{faq.question}</AccordionTrigger>
            <AccordionContent>
              <p className="text-ink-600">{faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
