export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between">
        <p className="font-heading font-bold text-primary">
          FBLA Chapter
        </p>
        <p className="max-w-xl text-pretty">
          This is an independent chapter site. FBLA and Future Business Leaders
          of America are programs of FBLA, Inc. Learn more at{" "}
          <a
            href="https://www.fbla.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline underline-offset-4"
          >
            fbla.org
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
