
"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  AudioLines,
  Check,
  Code2,
  Database,
  Eye,
  FileText,
  GitBranch,
  Layers3,
  Network,
  Sparkles,
  Workflow,
} from "lucide-react";

interface TechItem {
  name: string;
  icon: ReactNode;
}

interface ProjectItem {
  index: string;
  title: string;
  year: string;
  category: string;
  description: string;
  howItsBuilt: string;
  pipeline: string[];
  stack: TechItem[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
}

const Icons = {
  Python: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H5.9S3 6.2 3 10.7s2.5 4.3 2.5 4.3h1.5v-2.1s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.2V4.4S16.3 2 11.9 2zm-2.3 1.4c.4 0 .8.3.8.8s-.3.8-.8.8-.8-.3-.8-.8-.4-.8.8-.8zm2.5 18.6c4.5 0 4.2-1.9 4.2-1.9v-2h-4.3v-.6h6.1s2.9.3 2.9-4.2-2.5-4.3-2.5-4.3h-1.5v2.1s.1 2.5-2.4 2.5h-4.2s-2.3 0-2.3 2.2v3.8S7.7 22 12.1 22zm2.3-1.4c-.4 0-.8-.3-.8-.8s.3-.8.8-.8.8.3.8.8-.4.8-.8.8z" />
    </svg>
  ),
  LangChain: <GitBranch className="h-4 w-4" />,
  Chroma: <Database className="h-4 w-4" />,
  Jina: <Network className="h-4 w-4" />,
  Whisper: <AudioLines className="h-4 w-4" />,
  Gradio: <Sparkles className="h-4 w-4" />,
  Next: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.9 14.6L9.8 8.7v6.8H8.4V7.2h1.5l6.1 7.9V7.2h1.4v9.4z" />
    </svg>
  ),
  TypeScript: <Code2 className="h-4 w-4" />,
  PostgreSQL: <Database className="h-4 w-4" />,
  NLP: <Workflow className="h-4 w-4" />,
  OpenSource: <GitBranch className="h-4 w-4" />,
};

const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    title: "GrantPilot",
    year: "2026",
    category: "AI Engineering / RAG",
    description:
      "An AI-powered grant compliance and proposal intelligence system designed to help nonprofit teams navigate complex donor requirements through grounded, context-aware answers.",
    howItsBuilt:
      "Processes donor rulebooks and organizational documents with Docling, embeds content using Jina, and indexes it in ChromaDB. LangChain orchestrates retrieval, query rewriting, and reranking to improve context quality before generating grounded responses. A dedicated evaluation workflow measures retrieval and answer quality.",
    pipeline: [
      "PDF & Document Ingestion",
      "Docling Markdown Processing",
      "Jina Embedding Generation",
      "ChromaDB Vector Retrieval",
      "Query Rewrite & Reranking",
      "Grounded AI Response",
    ],
    stack: [
      { name: "Python", icon: Icons.Python },
      { name: "LangChain", icon: Icons.LangChain },
      { name: "ChromaDB", icon: Icons.Chroma },
      { name: "Jina AI", icon: Icons.Jina },
    ],
    image: "/grantpilot.png",
    githubUrl: "https://github.com/DemazaZobel/GrantPilot",
  },
  {
    index: "02",
    title: "AudioBrief",
    year: "2025",
    category: "AI Engineering / Speech",
    description:
      "An AI-powered audio intelligence tool that transforms lengthy lectures and meetings into searchable transcripts and concise, structured summaries.",
    howItsBuilt:
      "Uses OpenAI Whisper large-v3-turbo for automatic speech recognition and a Gradio interface for audio uploads and results. The workflow separates transcription from summarization, turning unstructured recordings into useful written briefs.",
    pipeline: [
      "Audio Upload",
      "Audio Preprocessing",
      "Whisper Speech Recognition",
      "Transcript Generation",
      "LLM Summarization",
      "Structured Brief Output",
    ],
    stack: [
      { name: "Python", icon: Icons.Python },
      { name: "Whisper", icon: Icons.Whisper },
      { name: "Gradio", icon: Icons.Gradio },
    ],
    image: "/audiobrief.png",
    githubUrl: "https://github.com/DemazaZobel/AudioBrief",
  },
  {
    index: "03",
    title: "Ethio-Intl",
    year: "2025",
    category: "JavaScript SDK / Open Source",
    description:
      "A collaborative JavaScript SDK designed for Ethiopian web applications, bringing essential Ethiopian language and localization utilities into one developer-friendly toolkit.",
    howItsBuilt:
      "Provides reusable JavaScript utilities for Amharic transliteration, Ethiopian calendar conversion, Geez numeral processing, and multilingual support. Developed as a group project to simplify localization and make Ethiopian-specific functionality easier to integrate into web applications.",
    pipeline: [
      "JavaScript Application",
      "SDK Integration",
      "Language & Text Processing",
      "Ethiopian Calendar Conversion",
      "Geez Numeral Utilities",
      "Localized Application Output",
    ],
    stack: [
      { name: "JavaScript", icon: Icons.TypeScript },
      { name: "Multilingual NLP", icon: Icons.NLP },
      { name: "Open Source", icon: Icons.OpenSource },
    ],
    image: "/ethiointel.png",
    githubUrl: "https://github.com/BeamSol/Ethio-Intl",
  },
  {
    index: "04",
    title: "Personal Blog & CMS",
    year: "2026",
    category: "Full-Stack Development",
    description:
      "A personal editorial platform built to publish technical writing, development notes, and reflections through a custom-designed publishing experience.",
    howItsBuilt:
      "Built with Next.js App Router, TypeScript, Tailwind CSS, and Supabase. Includes an administrative publishing workflow, database-backed content, image storage, search, category filtering, and a responsive editorial interface.",
    pipeline: [
      "Content Authoring",
      "Supabase Database",
      "Next.js App Router",
      "Server-Side Rendering",
      "Editorial Web Experience",
    ],
    stack: [
      { name: "Next.js", icon: Icons.Next },
      { name: "TypeScript", icon: Icons.TypeScript },
      { name: "Supabase", icon: Icons.PostgreSQL },
    ],
    image: "/blog.png",
    githubUrl: "https://github.com/DemazaZobel/Betelhem-s-Blog",
    liveUrl: "https://betelhem-s-blog.vercel.app",
  },
];

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function ArchitectureDiagram({ project }: { project: ProjectItem }) {
  return (
    <div className="flex h-full min-h-[390px] flex-col justify-center bg-[#EAE4D9] px-5 py-8 transition-colors duration-300 dark:bg-[#201E1A] sm:px-9">
      <div className="mb-8 flex items-center justify-between border-b border-[#D4CABC] pb-4 dark:border-[#3B3630]">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#82786C] dark:text-[#A69D91]">
            System architecture
          </p>
          <h3 className="mt-1 text-lg font-medium text-[#29241F] dark:text-[#EDE9DF]">
            {project.title}
          </h3>
        </div>
        <Network className="h-5 w-5 text-[#B86343] dark:text-[#E07A5F]" />
      </div>

      <div className="mx-auto w-full max-w-md">
        {project.pipeline.map((step, idx) => (
          <div key={`${project.index}-${step}`}>
            <div className="group flex items-center gap-4 border border-[#D5CBBE] bg-[#F7F3EB] px-4 py-3 transition-all duration-300 hover:border-[#B86343] hover:shadow-[0_5px_18px_rgba(80,55,35,0.07)] dark:border-[#423C34] dark:bg-[#292620] dark:hover:border-[#E07A5F]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#D8C6B5] font-mono text-[10px] text-[#B86343] transition-colors group-hover:bg-[#B86343] group-hover:text-white dark:border-[#665044] dark:text-[#E07A5F] dark:group-hover:bg-[#E07A5F] dark:group-hover:text-[#211F1C]">
                {String(idx + 1).padStart(2, "0")}
              </span>

              <span className="text-[12px] font-medium tracking-wide text-[#38312B] dark:text-[#E1DBD1]">
                {step}
              </span>

              {idx === project.pipeline.length - 1 && (
                <Check className="ml-auto h-4 w-4 shrink-0 text-[#B86343] dark:text-[#E07A5F]" />
              )}
            </div>

            {idx !== project.pipeline.length - 1 && (
              <div className="flex h-7 items-center pl-[29px]">
                <div className="h-full border-l border-dashed border-[#B86343]/60 dark:border-[#E07A5F]/50" />
                <ArrowDownRight className="-ml-[5px] h-3 w-3 text-[#B86343] dark:text-[#E07A5F]" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-[#D4CABC] pt-4 font-mono text-[9px] uppercase tracking-[0.15em] text-[#887E72] dark:border-[#3B3630] dark:text-[#A69D91]">
        <span>Input → Processing → Output</span>
        <span>{project.pipeline.length} stages</span>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"preview" | "blueprint">("preview");

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="projects"
      className="border-b border-[#DFD8CE] bg-[#F3EFEA] px-6 py-20 transition-colors duration-500 dark:border-[#34312C] dark:bg-[#141413] md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#211F1C] transition-colors duration-300 dark:text-[#EDE9DF] sm:text-5xl">
              Systems &amp;{" "}
              <span
                className="font-normal italic text-[#B86343] dark:text-[#E07A5F]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                architecture.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#777067] dark:text-[#A69D91]">
              A selection of things I&apos;ve built, explored, and engineered.
            </p>
          </div>

          <Link
            href="https://github.com/DemazaZobel"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 border-b border-[#CFC5B9] pb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5F5850] transition-colors hover:border-[#B86343] hover:text-[#B86343] dark:border-[#454039] dark:text-[#B6ADA2] dark:hover:border-[#E07A5F] dark:hover:text-[#E07A5F]"
          >
            All repositories
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Main split layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Project index */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[#958B80] dark:text-[#8F8579]">
              
              <span>Selected projects</span>
            </div>

            <div className="border-y border-[#DAD1C6] dark:border-[#34312C]">
              {PROJECTS.map((project, idx) => {
                const isSelected = idx === activeIndex;

                return (
                  <button
                    key={project.index}
                    type="button"
                    aria-pressed={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => {
                      setActiveIndex(idx);
                      setViewMode("preview");
                    }}
                    className={`group block w-full border-b border-[#DFD8CE] py-7 text-left outline-none transition-all duration-300 last:border-b-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B86343] dark:border-[#34312C] ${
                      isSelected
                        ? "bg-[#EBE5DC] px-4 dark:bg-[#24221E]"
                        : "px-2 hover:bg-[#EEE9E1] dark:hover:bg-[#1D1C19]"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`pt-1 font-mono text-[11px] transition-colors ${
                          isSelected
                            ? "text-[#B86343] dark:text-[#E07A5F]"
                            : "text-[#A39A8F] dark:text-[#82796F]"
                        }`}
                      >
                        /{project.index}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h3
                            className={`text-xl tracking-[-0.035em] transition-colors sm:text-2xl ${
                              isSelected
                                ? "font-semibold text-[#211F1C] dark:text-[#EDE9DF]"
                                : "font-medium text-[#716A61] group-hover:text-[#211F1C] dark:text-[#A69D91] dark:group-hover:text-[#EDE9DF]"
                            }`}
                          >
                            {project.title}
                          </h3>

                          <ArrowUpRight
                            className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                              isSelected
                                ? "translate-x-0 text-[#B86343] opacity-100 dark:text-[#E07A5F]"
                                : "-translate-x-1 text-[#9C9287] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                            }`}
                          />
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#A07860] dark:text-[#D18A70]">
                            {project.category}
                          </span>

                          <span className="text-[#C4B9AC] dark:text-[#514A41]">/</span>

                          
                        </div>

                        {/* Expanded project information */}
                        <div
                          className={`grid transition-all duration-500 ease-in-out ${
                            isSelected
                              ? "mt-5 grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="max-w-md text-[12px] leading-7 text-[#716A61] dark:text-[#B6ADA2]">
                              {project.description}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech.name}
                                  className="inline-flex items-center gap-2 border border-[#D9CFC3] bg-[#F6F2EB] px-2.5 py-1.5 font-mono text-[9px] text-[#645D54] transition-colors hover:border-[#B86343] hover:text-[#B86343] dark:border-[#423C34] dark:bg-[#292620] dark:text-[#C0B7AA] dark:hover:border-[#E07A5F] dark:hover:text-[#E07A5F]"
                                >
                                  {tech.icon}
                                  {tech.name}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.13em] text-[#A0978D] dark:text-[#8F8579]">
              <span>Four selected projects</span>
              
            </div>
          </div>

          {/* RIGHT: Sticky specimen panel */}
          <div className="lg:sticky lg:top-28 lg:col-span-7">
            <div
              className="relative border border-[#DAD1C6] bg-[#F8F5EF] p-3 shadow-[0_15px_50px_rgba(50,40,25,0.045)] transition-colors duration-300 dark:border-[#34312C] dark:bg-[#1B1A17] dark:shadow-[0_15px_50px_rgba(0,0,0,0.18)] sm:p-5"
              aria-live="polite"
            >
              {/* Corner registration marks */}
              <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-[#B86343] dark:border-[#E07A5F]" />
              <span className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r border-t border-[#B86343] dark:border-[#E07A5F]" />
              <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#B86343] dark:border-[#E07A5F]" />
              <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#B86343] dark:border-[#E07A5F]" />

              {/* Specimen header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E0D8CD] px-1 pb-4 dark:border-[#39352E]">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A07860] dark:text-[#D18A70]">
                    Specimen / {activeProject.index}
                  </p>

                  <h3 className="mt-1 text-sm font-semibold tracking-tight text-[#29241F] dark:text-[#EDE9DF]">
                    {activeProject.title}
                  </h3>
                </div>

                {/* View switch */}
                <div className="flex items-center gap-1 border border-[#E0D8CD] bg-[#F1ECE4] p-1 dark:border-[#3B3630] dark:bg-[#25231F]">
                  <button
                    type="button"
                    onClick={() => setViewMode("preview")}
                    aria-pressed={viewMode === "preview"}
                    className={`flex items-center gap-1.5 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-all duration-200 ${
                      viewMode === "preview"
                        ? "bg-[#28241F] text-[#F8F5EF] dark:bg-[#E07A5F] dark:text-[#211F1C]"
                        : "text-[#71685E] hover:text-[#B86343] dark:text-[#A69D91] dark:hover:text-[#E07A5F]"
                    }`}
                  >
                    <Eye className="h-3 w-3" />
                    Visual
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewMode("blueprint")}
                    aria-pressed={viewMode === "blueprint"}
                    className={`flex items-center gap-1.5 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-all duration-200 ${
                      viewMode === "blueprint"
                        ? "bg-[#B86343] text-white dark:bg-[#E07A5F] dark:text-[#211F1C]"
                        : "text-[#71685E] hover:text-[#B86343] dark:text-[#A69D91] dark:hover:text-[#E07A5F]"
                    }`}
                  >
                    <Layers3 className="h-3 w-3" />
                    Architecture
                  </button>
                </div>
              </div>

              {/* Preview / Blueprint viewport */}
              <div
                className="relative mt-4 overflow-hidden border border-[#E0D8CD] bg-[#EAE4D9] transition-colors duration-300 dark:border-[#39352E] dark:bg-[#201E1A]"
                key={`${activeProject.index}-${viewMode}`}
              >
                {viewMode === "preview" ? (
                  <div className="group relative h-[220px] w-full overflow-hidden sm:h-[260px] lg:h-[280px]">
                    <Image
                      src={activeProject.image}
                      alt={`${activeProject.title} project interface`}
                      fill
                      priority={activeIndex === 0}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="scale-[1.08] object-contain p-1 transition-all duration-700 ease-out group-hover:scale-[1.12] sm:p-2"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211F1C]/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 bg-[#F8F5EF]/90 px-3 py-2 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 dark:bg-[#1B1A17]/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B86343] dark:bg-[#E07A5F]" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#51483F] dark:text-[#E1DBD1]">
                        Project preview
                      </span>
                    </div>
                  </div>
                ) : (
                  <ArchitectureDiagram project={activeProject} />
                )}
              </div>

              {/* Viewport footer */}
              <div className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-[#988E83] dark:text-[#8F8579]">
                <span>
                  {viewMode === "preview"
                    ? "Interface / Visual documentation"
                    : "Engineering / System dataflow"}
                </span>

                <span>Fig. {activeProject.index}</span>
              </div>

              {/* Engineering note */}
              <div className="mt-6 border-t border-[#E0D8CD] pt-5 dark:border-[#39352E]">
                <div className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 text-[#B86343] dark:text-[#E07A5F]" />

                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A07860] dark:text-[#D18A70]">
                    How it&apos;s built
                  </span>
                </div>

                <p className="mt-3 max-w-2xl text-[12px] leading-7 text-[#625B52] dark:text-[#B6ADA2] sm:text-[13px]">
                  {activeProject.howItsBuilt}
                </p>
              </div>

              {/* Project actions */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E0D8CD] pt-5 dark:border-[#39352E]">
                <div className="flex flex-wrap items-center gap-4">
                  {activeProject.githubUrl && (
                    <Link
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-[#504940] transition-colors hover:text-[#B86343] dark:text-[#C0B7AA] dark:hover:text-[#E07A5F]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      Source code
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  )}

                  {activeProject.liveUrl && (
                    <Link
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-[#B86343] transition-colors hover:text-[#8E432D] dark:text-[#E07A5F] dark:hover:text-[#F09A81]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Live website
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  )}
                </div>

                <span className="font-mono text-[9px] text-[#A49A8F] dark:text-[#8F8579]">
                  {activeProject.year}
                </span>
              </div>
            </div>

            {/* Specimen identification */}
            <div className="mt-4 flex items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#A49A8F] dark:text-[#8F8579]">
              <span>Independent engineering practice</span>
              <span>End of specimen / {activeProject.index}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
