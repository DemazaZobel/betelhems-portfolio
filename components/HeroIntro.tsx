
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function HeroIntro() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#DFD8CE]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:py-28"
      >
        {/* Introduction */}
        <div
          className={`transition-all duration-700 ease-out ${
            mounted
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          {/* Introductory label */}
          <div className="mb-9 flex items-center gap-3">
            <span className="h-px w-8 bg-[#B86343]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#847B70]">
              Software · Applied AI · Ideas
            </span>
          </div>

          {/* Headline */}
          <h1 className="max-w-2xl text-[3.6rem] font-medium leading-[0.99] tracking-[-0.065em] text-[#211F1C] sm:text-7xl lg:text-[5.5rem]">
            Building ideas
            <br />
            into
            <span
              className="block py-1 font-normal italic text-[#B86343]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              intelligent
            </span>
            software<span className="text-[#B86343]">.</span>
          </h1>

          {/* Short divider */}
          <div className="my-9 h-px w-16 bg-[#D3C9BC]" />

          {/* Introduction */}
          <p className="max-w-lg text-[15px] leading-8 text-[#716A60] sm:text-base">
            Hello, I'm{" "}
            <span className="font-semibold text-[#211F1C]">
              Betelhem Seleshi
            </span>
            . A Software Engineer exploring the intersection of technology
            and artificial intelligence, with a passion for building
            thoughtful solutions to meaningful problems.
          </p>

          {/* Links */}
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 border-b border-[#B86343] pb-1.5 text-sm font-medium text-[#211F1C] transition-colors hover:text-[#B86343]"
            >
              Explore my work
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="#about-me"
              className="group inline-flex items-center gap-2 text-sm text-[#847B70] transition-colors hover:text-[#B86343]"
            >
              A little about me
              <ArrowDownRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Portrait */}
        <div
          className={`relative mx-auto w-full max-w-[370px] transition-all delay-150 duration-700 ease-out ${
            mounted
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          {/* Background accent */}
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 h-28 w-28 bg-[#E8D9CB] sm:-right-6 sm:-top-6 sm:h-36 sm:w-36"
          />

          {/* Portrait */}
          <div className="relative z-10 aspect-[4/5] overflow-hidden bg-[#E5DED2]">
            <Image
              src="/stand.png"
              alt="Portrait of Betelhem Seleshi"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 370px"
              className="object-cover transition-transform duration-700 hover:scale-[1.025]"
            />
          </div>

          {/* Bottom caption */}
         
        </div>
      </div>

      
    </section>
  );
}
