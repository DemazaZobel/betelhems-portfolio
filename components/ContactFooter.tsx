
"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
} from "lucide-react";

const EMAIL = "bettyseleshit@gmail.com";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/DemazaZobel",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/betelhem-seleshi-42b555359/",
  },
  {
    label: "Blog",
    href: "https://betelhem-s-blog.vercel.app/",
  },
];

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto max-w-6xl px-6 pb-8 pt-24 sm:px-8 md:pt-32"
    >
      {/* Section label */}
      <div className="mb-8 flex items-center justify-between border-t border-[#DFD8CE] pt-5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B86343]">
          Get in touch
        </span>
      </div>

      {/* Main closing section */}
      <div className="relative overflow-hidden bg-[#211F1C] px-7 py-12 text-[#F3EFEA] sm:px-12 sm:py-16 md:px-16 md:py-20">
        <div className="grid gap-14 md:grid-cols-[1.5fr_0.7fr] md:gap-12">
          {/* Headline */}
          <div>
            <p className="mb-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#B7AFA3]">
              <span className="h-px w-7 bg-[#B86343]" />
              The conversation starts here
            </p>

            <h2
              className="max-w-3xl text-[clamp(3.5rem,8vw,7rem)] leading-[0.91] tracking-[-0.065em]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Let's build
              <br />
              <span className="text-[#C77A5B]">what's next.</span>
            </h2>

            <p className="mt-9 max-w-md text-sm leading-7 text-[#B7AFA3] sm:text-base sm:leading-8">
              Good ideas begin with good conversations. If you're working on
              something interesting, exploring an opportunity, or simply want
              to connect, I'd love to hear from you.
            </p>
          </div>

          {/* Contact details */}
          <div className="flex flex-col justify-end md:pb-2">
            <div className="mb-8 border-t border-white/15 pt-5">
              <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#A39A8E]">
                Write me an email
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-2 break-all text-base font-medium text-[#F3EFEA] transition-colors hover:text-[#D88A6D] sm:text-lg"
              >
                {EMAIL}
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-5 inline-flex items-center gap-2 text-xs text-[#A39A8E] transition-colors hover:text-[#F3EFEA]"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#9BB49A]" />
                    Email copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy email address
                  </>
                )}
              </button>
            </div>

            <div className="border-t border-white/15 pt-5">
              <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#A39A8E]">
                Find me elsewhere
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-[#D2CBC0] transition-colors hover:text-[#D88A6D]"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom signature */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/15 pt-5 sm:mt-20 sm:flex-row sm:items-center">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#A39A8E]">
            Software · AI · Ideas
          </span>

          <span className="text-[10px] tracking-wide text-[#A39A8E]">
            Addis Ababa, Ethiopia
          </span>
        </div>
      </div>

      {/* Final footer line */}
      <div className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center">
        <p className="text-[10px] tracking-wide text-[#92897D]">
          © {year ?? "2026"} Betelhem Seleshi. All rights reserved.
        </p>

        <a
          href="#top"
          className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#777066] transition-colors hover:text-[#B86343]"
        >
          Back to top
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </footer>
  );
}
