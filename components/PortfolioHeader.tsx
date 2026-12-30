import Link from "next/link";

const NAV_ITEMS = [
  { num: "01", label: "PROJECTS", href: "#projects" },
  { num: "02", label: "ABOUT", href: "#about" },
  { num: "03", label: "CONTACT", href: "#contact" },
];

export default function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DFD8CE] bg-[#F3EFEA]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        {/* Left: Boxed Monogram + Name */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center border border-[#C6BEB2] font-mono text-xs font-medium text-[#1C1B19] transition-colors group-hover:border-[#B86343] group-hover:text-[#B86343]">
            B
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1C1B19]">
            Betelhem Seleshi
          </span>
        </Link>

        {/* Right: Numbered Links + GitHub */}
        <nav
          aria-label="Primary"
          className="flex items-center gap-5 sm:gap-8 font-mono text-[11px] uppercase tracking-[0.12em]"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[#5C5852] transition-colors hover:text-[#1C1B19]"
            >
              <span className="hidden text-[#9A9389] sm:inline">
                 /{" "}
              </span>
              <span>{item.label}</span>
            </Link>
          ))}

          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 text-[#5C5852] transition-colors hover:text-[#B86343] md:inline-flex"
          >
            <span>GitHub</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
