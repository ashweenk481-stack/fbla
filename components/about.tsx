import { GraduationCap, HandHeart, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const pillars = [
  {
    icon: HandHeart,
    title: "Service",
    text: "Chapters give back through community projects and partnerships, learning that good business starts with caring about people.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    text: "Workshops, speakers, and hands-on events turn classroom concepts into skills you can use in a real workplace.",
  },
  {
    icon: TrendingUp,
    title: "Progress",
    text: "Set goals, take on officer roles, and measure your growth from chapter meetings all the way to national stages.",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-16 py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <SectionHeading
          eyebrow="About FBLA"
          title="A student organization built around real business skills"
          description="Founded in 1940, Future Business Leaders of America prepares students for careers in business through programs for middle school, high school, and college members."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-xl font-bold text-primary">
                {title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
