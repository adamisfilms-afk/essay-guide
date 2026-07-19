import { Card } from "@/components/ui/card";
import {
  WalletIcon,
  ListChecksIcon,
  UsersIcon,
  FileCheckIcon,
  PresentationIcon,
  GraduationCapIcon,
} from "lucide-react";

const VALUE_PROPS = [
  {
    icon: WalletIcon,
    title: "Affordable",
    description: "One clear price for the full course, with feedback and mock exams as optional add-ons.",
  },
  {
    icon: ListChecksIcon,
    title: "Structured curriculum",
    description: "4 chapters, 18 lessons, built around a repeatable essay-writing system for Section II.",
  },
  {
    icon: PresentationIcon,
    title: "Live workshops",
    description: "2 hands-on live workshops to practise the system in real time, not just watch it.",
  },
  {
    icon: UsersIcon,
    title: "Community",
    description: "A forum to ask questions, share drafts, and see how other students are approaching the exam.",
  },
  {
    icon: FileCheckIcon,
    title: "Personalised Feedback",
    description: "Submit your essays and get direct feedback on what's holding your score back.",
  },
  {
    icon: GraduationCapIcon,
    title: "Mock Exams",
    description: "Simulated exam conditions so you know exactly what to expect on the day.",
  },
];

export function ValueProps() {
  return (
    <section id="features" className="mx-auto max-w-[1120px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">Everything you need for Section II</h2>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VALUE_PROPS.map(({ icon: Icon, title, description }) => (
          <Card key={title} className="flex flex-col gap-3 p-6 shadow-sm">
            <div className="flex size-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
              <Icon className="size-5" />
            </div>
            <h3 className="text-lg text-ink-900">{title}</h3>
            <p className="text-sm text-ink-600">{description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
