import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const season = [
  {
    stage: "Fall",
    title: "Fall Leadership Conference",
    detail: "Meet other chapters, sharpen your skills, and pick your events.",
  },
  {
    stage: "Winter",
    title: "Regional Competition",
    detail: "Take your event to the judges and qualify for state.",
  },
  {
    stage: "Spring",
    title: "State Leadership Conference",
    detail: "Compete against the best in your state for a national berth.",
  },
  {
    stage: "Summer",
    title: "National Leadership Conference",
    detail: "Represent your chapter on the biggest FBLA stage.",
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-primary text-primary-foreground"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col items-start gap-6">
          <p className="rounded-full border border-accent/40 px-3 py-1 text-sm font-medium text-accent">
            Future Business Leaders of America
          </p>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl">
            Lead like it&apos;s your business. <span className="text-accent">Start now.</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            FBLA gives students real-world experience in business, finance,
            marketing, and technology through competitions, conferences, and
            community service. Build a resume that stands out and friendships
            that last.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#join"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 bg-accent px-5 text-base text-accent-foreground hover:bg-accent/85",
              )}
            >
              How to join
              <ArrowRight data-icon="inline-end" />
            </a>
            <a
              href="#events"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 border-primary-foreground/30 bg-transparent px-5 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
              )}
            >
              Explore events
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-accent">
            The FBLA year
          </h2>
          <p className="mt-1 text-sm text-primary-foreground/70">
            A typical path from first meeting to nationals.
          </p>
          <ol className="mt-6 flex flex-col gap-5">
            {season.map((item) => (
              <li key={item.stage} className="flex gap-4">
                <span className="mt-0.5 flex h-7 w-16 shrink-0 items-center justify-center rounded-md bg-accent text-xs font-bold uppercase tracking-wide text-accent-foreground">
                  {item.stage}
                </span>
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm leading-relaxed text-primary-foreground/70">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
