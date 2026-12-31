
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { num: "01", label: "PROJECTS", href: "#projects" },
  { num: "02", label: "ABOUT", href: "#about" },
  { num: "03", label: "CONTACT", href: "#contact" },
];

export default function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        {/* Left: Monogram + Name */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-border-strong font-mono text-xs font-medium text-foreground transition-colors group-hover:border-accent group-hover:text-accent">
            B
          </span>

          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-foreground transition-colors">
            Betelhem Seleshi
          </span>
        </Link>

        {/* Right: Navigation + Theme */}
        <div className="flex items-center gap-4 sm:gap-7">
          <nav
            aria-label="Primary"
            className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.12em] sm:gap-7 sm:text-[11px]"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-1.5 text-muted transition-colors duration-300 hover:text-accent"
              >
                <span className="hidden text-muted-light sm:inline">
                  {item.num}/
                </span>

                <span>{item.label}</span>
              </Link>
            ))}

            <Link
              href="https://github.com/DemazaZobel"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 text-muted transition-colors duration-300 hover:text-accent md:inline-flex"
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </nav>

          {/* Theme selector */}
          <div className="shrink-0 border-l border-border pl-3 sm:pl-5">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
