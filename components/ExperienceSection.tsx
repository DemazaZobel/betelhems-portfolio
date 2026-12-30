
"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";

interface ExperienceEntry {
  index: string;
  role: string;
  company: string;
  logo?: string;
  note: string;
  story: string;
  tags: string[];
  type: string;
}

const EXPERIENCES: ExperienceEntry[] = [
  {
    index: "01",
    role: "Software Engineering Intern",
    company: "IE Network Solutions",
    logo: "/ie-networks.png",
    note: "Building digital experiences",
    type: "Engineering",
    story:
      "Contributed to the development of an e-commerce platform, building responsive user interfaces and connecting frontend workflows with backend APIs. Worked with state management and data-fetching tools to create more predictable and seamless user experiences.",
    tags: ["React", "Redux", "React Query", "Express.js"],
  },
  {
    index: "02",
    role: "API Testing Intern",
    company: "Tela Health Insurance",
    note: "Quality behind the interface",
    type: "API Testing",
    story:
     "Tested backend APIs, identified bugs and edge cases, and helped improve web service reliability.",
    tags: ["API Testing", "Quality Assurance"],
  },
];

export default function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState<string | null>("01");

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-[#DFD8CE] bg-[#F3EFEA] px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
          <div>
           

            <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#211F1C] sm:text-5xl">
              Work &amp;{" "}
              <span
                className="font-normal italic text-[#B86343]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                experience.
              </span>
            </h2>

            
          </div>

          
        </div>

        {/* Experience index */}

        <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[#A0978D]">
          <span>Selected experience</span>
          <span>01 — 02</span>
        </div>

        <div className="border-y border-[#DAD1C6]">
          {EXPERIENCES.map((item) => {
            const isActive = activeIndex === item.index;

            return (
              <article
                key={item.index}
                onMouseEnter={() => setActiveIndex(item.index)}
                onMouseLeave={() => setActiveIndex(null)}
                className={`group relative border-b border-[#DFD8CE] transition-colors duration-500 last:border-b-0 ${
                  isActive ? "bg-[#EBE5DC]" : "bg-transparent"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() =>
                    setActiveIndex(isActive ? null : item.index)
                  }
                  onFocus={() => setActiveIndex(item.index)}
                  className="block w-full px-3 py-8 text-left outline-none transition-all duration-300 sm:px-6 sm:py-10"
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start md:gap-8">

                    {/* Company identity */}

                    <div className="md:col-span-5">
                      <div className="flex items-start gap-4">

                        <span
                          className={`pt-1 font-mono text-[11px] transition-colors duration-300 ${
                            isActive
                              ? "text-[#B86343]"
                              : "text-[#A39A8F]"
                          }`}
                        >
                          
                        </span>

                        {/* Company logo */}

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-[#DDD3C7] bg-[#F8F5EF] p-2 transition-all duration-500 group-hover:border-[#B86343]/40">
                          {item.logo ? (
                            <Image
                              src={item.logo}
                              alt={`${item.company} logo`}
                              width={48}
                              height={48}
                              sizes="48px"
                              className="h-full w-full object-contain transition-all duration-500"
                            />
                          ) : (
                            <BriefcaseBusiness className="h-5 w-5 text-[#B86343]" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-semibold tracking-[-0.035em] text-[#25211D] sm:text-xl">
                              {item.company}
                            </h3>
                          </div>

                          <p
                            className="mt-1 text-lg text-[#A07860]"
                            style={{
                              fontFamily: "var(--font-serif)",
                              fontStyle: "italic",
                            }}
                          >
                            {item.note}
                          </p>

                          <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.13em] text-[#95897D]">
                            <span className="h-1 w-1 rounded-full bg-[#B86343]" />
                            {item.type}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Role and summary */}

                    <div className="md:col-span-7">
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#82786D]">
                          {item.role}
                        </p>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-300 ${
                            isActive
                              ? "rotate-45 border-[#B86343] bg-[#B86343] text-white"
                              : "border-[#D9CFC3] text-[#8E8377] group-hover:border-[#B86343] group-hover:text-[#B86343]"
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      {/* Expandable information */}

                      <div
                        className={`grid transition-all duration-500 ease-in-out ${
                          isActive
                            ? "mt-5 grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-2xl text-[13px] leading-7 text-[#6E665D]">
                            {item.story}
                          </p>

                          {/* Skills */}

                          <div className="mt-6">
                            <div className="mb-3 flex items-center gap-2">
                              <Code2 className="h-3.5 w-3.5 text-[#B86343]" />

                              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#95897D]">
                                Technologies &amp; skills
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="border border-[#D9CFC3] bg-[#F7F3EC] px-3 py-1.5 font-mono text-[9px] text-[#655D54] transition-colors duration-200 hover:border-[#B86343] hover:text-[#B86343]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Closing editorial note */}

        
      </div>
    </section>
  );
}
