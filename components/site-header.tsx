import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "#about", label: "About" },
  { href: "#events", label: "Events" },
  { href: "#benefits", label: "Benefits" },
  { href: "#join", label: "Join" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight text-primary"
        >
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-sm font-extrabold text-accent">
            F
          </span>
          FBLA Chapter
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#join"
          className={buttonVariants({ size: "lg", className: "px-4" })}
        >
          Join FBLA
        </a>
      </div>
    </header>
  );
}
