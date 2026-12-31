import { Award, HandHeart, Users } from "lucide-react";

const pillars = [
  {
    icon: Award,
    title: "Competitive events",
    description:
      "Test your skills in business, technology, and presentation events at regional, state, and national conferences.",
  },
  {
    icon: Users,
    title: "Leadership",
    description:
      "Run chapter meetings, lead projects, and build the confidence to take charge in school and beyond.",
  },
  {
    icon: HandHeart,
    title: "Community service",
    description:
      "Partner with local organizations and give back through chapter service projects throughout the year.",
  },
];

export function Pillars() {
  return (
    <>
      <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-8 px-6 py-20">
        <div className="flex flex-col gap-12">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl">
              What our chapter does
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              FBLA is the largest career and technical student organization in the world. Here is
              how members take part.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex flex-col gap-4 bg-card p-8">
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="font-heading text-xl font-semibold">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="get-involved" className="scroll-mt-8 border-t border-border bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-16">
          <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
            Want to join?
          </h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Talk to your chapter adviser or stop by a meeting. Membership details, meeting times,
            and event sign-ups will be posted here soon.
          </p>
        </div>
      </section>
    </>
  );
}
