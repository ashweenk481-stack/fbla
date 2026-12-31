import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const questions = [
  {
    q: "Do I need to plan on a business career to join?",
    a: "No. FBLA skills such as public speaking, teamwork, and problem solving help in any field, and members go on to study everything from engineering to health care.",
  },
  {
    q: "How much time does FBLA take?",
    a: "It is flexible. Most chapters meet regularly during or after school, and you decide how deeply to prepare for competitions and how many conferences to attend.",
  },
  {
    q: "Can I compete as part of a team?",
    a: "Yes. Many events are team-based, and others are individual. Your adviser can help you find the right match.",
  },
  {
    q: "Is there a program for middle school or college students?",
    a: "Yes. FBLA has a middle school division, and Phi Beta Lambda serves college students.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 py-20">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Questions students ask" />
        <div className="flex flex-col gap-3">
          {questions.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-xl border border-border bg-card px-5 py-4 open:border-ring"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-semibold text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown
                  className="size-5 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
