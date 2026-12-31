import { ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Find your chapter",
    text: "Ask your school's business teacher or counselor if there is an FBLA chapter, or look up your state office on fbla.org.",
  },
  {
    title: "Register and pay dues",
    text: "Your chapter adviser will walk you through membership registration and the annual dues for your state.",
  },
  {
    title: "Choose an event",
    text: "Pick a competitive event, find a partner if it is a team event, and start preparing with your adviser.",
  },
];

export function Join() {
  return (
    <section
      id="join"
      className="scroll-mt-16 bg-primary py-20 text-primary-foreground"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Get started
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Joining takes three steps
          </h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-accent font-heading font-bold text-accent-foreground">
                {index + 1}
              </span>
              <h3 className="font-heading text-xl font-bold">{step.title}</h3>
              <p className="leading-relaxed text-primary-foreground/75">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
        <div>
          <a
            href="https://www.fbla.org"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 bg-accent px-5 text-base text-accent-foreground hover:bg-accent/85",
            )}
          >
            Visit fbla.org
            <ExternalLink data-icon="inline-end" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
