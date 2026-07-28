import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const CHAPTERS = [
  {
    title: "1. Start Here",
    lessons: ["Welcome to The Essay Guide", "What is the GAMSAT?", "Exam Day"],
  },
  {
    title: "2. Success in Section II",
    lessons: ["Understanding Section II", "How to Prepare", "Task A vs Task B"],
  },
  {
    title: "3. Writing a 70+ Essay",
    lessons: [
      "Planning Your Essays",
      "Essay Structure",
      "Introduction",
      "Body Paragraphs",
      "Body Paragraphs – Structure",
      "Body Paragraphs – Content",
      "Using Examples",
      "Conclusion",
    ],
  },
  {
    title: "4. Writing the Perfect Essay",
    lessons: ["Exam Strategy", "Example Essay Themes", "Quote Bank", "TheEssayGuide Community"],
  },
];

export function CurriculumAccordion() {
  return (
    <section id="curriculum" data-ga-section="curriculum" className="bg-surface-2">
      <div className="mx-auto max-w-[720px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">
            4 Chapters &middot; 18 Lessons &middot; 2 Live Workshops
          </h2>
          <p className="mt-3 text-ink-600">
            A complete, structured path through Section II - from the
            basics to the exact strategy for a 70+ essay, plus 2 live
            workshops to practise what you&apos;ve learned.
          </p>
        </div>

        <Accordion className="mt-10 rounded-xl border border-line bg-surface px-6" multiple>
          {CHAPTERS.map((chapter) => (
            <AccordionItem key={chapter.title} value={chapter.title}>
              <AccordionTrigger className="items-center text-base text-ink-900">
                <span className="flex w-full items-center justify-between pr-2">
                  <span>{chapter.title}</span>
                  <span className="text-sm font-normal text-ink-600">
                    {chapter.lessons.length} lessons
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="flex flex-col gap-2 pl-1 text-ink-600">
                  {chapter.lessons.map((lesson) => (
                    <li key={lesson}>{lesson}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
