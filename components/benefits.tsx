import { Award, Briefcase, Handshake, Plane } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const benefits = [
  {
    icon: Briefcase,
    title: "Career-ready experience",
    text: "Practice interviews, presentations, and case studies that employers and admissions officers notice.",
  },
  {
    icon: Award,
    title: "Recognition and scholarships",
    text: "Place at conferences to earn awards, and tap into scholarship opportunities for members.",
  },
  {
    icon: Handshake,
    title: "A professional network",
    text: "Meet students, advisers, and business leaders who can mentor you long after graduation.",
  },
  {
    icon: Plane,
    title: "Conferences and travel",
    text: "Attend leadership conferences across your state and the country with your chapter.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-16 py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Why join"
          title="What you take with you"
          description="Every meeting, project, and competition adds something concrete to your skills and your story."
        />
        <ul className="grid gap-8 sm:grid-cols-2">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-bold text-primary">
                {title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
