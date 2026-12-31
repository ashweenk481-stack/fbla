import {
  Code2,
  Landmark,
  Megaphone,
  Presentation,
  Scale,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const categories = [
  {
    icon: Landmark,
    title: "Finance & Accounting",
    examples: "Accounting, Financial Analysis, Personal Finance",
  },
  {
    icon: Megaphone,
    title: "Marketing & Sales",
    examples: "Marketing, Sports & Entertainment Management, Sales Presentation",
  },
  {
    icon: Code2,
    title: "Technology",
    examples: "Computer Problem Solving, Cybersecurity, Website Design",
  },
  {
    icon: Presentation,
    title: "Presentation Events",
    examples: "Business Plan, Impromptu Speaking, Public Speaking",
  },
  {
    icon: Scale,
    title: "Business Law & Ethics",
    examples: "Business Law, Securities & Investments, Mock Trial",
  },
  {
    icon: Users,
    title: "Leadership & Management",
    examples: "Management Decision Making, Human Resources, Entrepreneurship",
  },
];

export function Events() {
  return (
    <section id="events" className="scroll-mt-16 bg-secondary py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Competitive events"
          title="Find the event that fits how you work"
          description="Compete as an individual or on a team in objective tests, role plays, presentations, and projects judged by real business professionals."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ icon: Icon, title, examples }) => (
            <li
              key={title}
              className="flex gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-ring"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-bold text-primary">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {examples}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground">
          Event names and availability vary by division and year. Check the
          current guidelines on fbla.org before you register.
        </p>
      </div>
    </section>
  );
}
