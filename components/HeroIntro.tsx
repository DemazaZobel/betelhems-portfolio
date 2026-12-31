
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function HeroIntro() {
  const [mounted, setMounted] = useState(false);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    setMousePosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setMousePosition((previous) => ({
      ...previous,
      active: false,
    }));
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group/hero relative isolate overflow-hidden border-b border-[#DFD8CE] bg-[#F3EFE6] transition-colors duration-500 dark:border-[#34312C] dark:bg-[#141413]"
    >
      {/* Background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.17] dark:opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(#9C8D7B 0.65px, transparent 0.65px)",
          backgroundSize: "7px 7px",
        }}
      />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 z-0 h-[500px] w-[500px] rounded-full bg-[#E8D9CB]/50 blur-[110px] dark:bg-[#B86343]/[0.09]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 z-0 h-[450px] w-[450px] rounded-full bg-[#D9BBA7]/30 blur-[110px] dark:bg-[#8E4935]/[0.08]"
      />

      {/* Mouse-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: mousePosition.active ? 1 : 0,
          background: `radial-gradient(
            200px circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(184, 93, 67, 0.16),
            rgba(184, 93, 67, 0.07) 35%,
            transparent 75%
          )`,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:py-20">
        {/* Introduction */}
        <div
          className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
            mounted
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          {/* Introductory label */}
          <div className="mb-9 flex items-center gap-3">
            <span className="h-px w-8 bg-[#B86343] dark:bg-[#E07A5F]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#847B70] dark:text-[#A69D91]">
              Software · Applied AI · Ideas
            </span>
          </div>

          {/* Headline */}
          <h1 className="max-w-2xl text-[2.6rem] font-medium leading-[1.02] tracking-[-0.06em] text-[#211F1C] transition-colors duration-500 sm:text-5xl lg:text-[4.8rem] dark:text-[#EDE9DF]">
            Building  ideas
            <br />
            into
            <span
              className="block py-1 font-normal italic text-[#B86343] dark:text-[#E07A5F]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              intelligent
            </span>
            software<span className="text-[#B86343] dark:text-[#E07A5F]">.</span>
          </h1>

          {/* Divider */}
          <div className="my-9 h-px w-16 bg-[#D3C9BC] dark:bg-[#454039]" />

          {/* Introduction */}
          <p className="max-w-lg text-[15px] leading-8 text-[#716A60] transition-colors duration-500 sm:text-base dark:text-[#A69D91]">
            Hello, I'm{" "}
            <span className="font-semibold text-[#211F1C] dark:text-[#EDE9DF]">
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
              className="group inline-flex items-center gap-2 border-b border-[#B86343] pb-1.5 text-sm font-medium text-[#211F1C] transition-colors duration-300 hover:text-[#B86343] dark:border-[#E07A5F] dark:text-[#EDE9DF] dark:hover:text-[#E07A5F]"
            >
              Explore my work
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="#about-me"
              className="group inline-flex items-center gap-2 text-sm text-[#847B70] transition-colors duration-300 hover:text-[#B86343] dark:text-[#A69D91] dark:hover:text-[#E07A5F]"
            >
              A little about me
              <ArrowDownRight
                size={15}
                className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:translate-y-1 group-hover:rotate-12"
              />
            </Link>
          </div>
        </div>

        {/* Portrait */}
        <div
          className={`relative mx-auto w-full max-w-[370px] transition-all delay-150 duration-700 ease-out motion-reduce:transition-none ${
            mounted
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <div className="group/portrait relative z-10 aspect-[4/6] overflow-hidden">
            <Image
              src="/try3.png"
              alt="Portrait of Betelhem Seleshi"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 370px"
              className="object-cover transition-transform duration-1000 ease-out group-hover/portrait:scale-[1.045]"
            />

            {/* Subtle portrait highlight */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#211F1C]/10 via-transparent to-white/20 opacity-70 dark:from-black/20 dark:to-white/10" />
          </div>

          {/* Decorative corner */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 z-20 h-12 w-12 border-b border-l border-[#B86343]/60 dark:border-[#E07A5F]/60"
          />
        </div>
      </div>

      {/* Bottom decorative line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#B86343]/40 to-transparent dark:via-[#E07A5F]/40"
      />
    </section>
  );
}
