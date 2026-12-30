
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const PHOTOS = [
  {
    src: "/scene/caterpillar.png",
    alt: "A peaceful natural landscape",
    caption: "Somewhere along the way.",
  },
  {
    src: "/scene/addis.jpeg",
    alt: "A beautiful landscape",
    caption: "A view worth remembering.",
  },
  {
    src: "/scene/lalibela.jpeg",
    alt: "A scenic view surrounded by nature",
    caption: "Finding beauty in the little things.",
  },
  {
    src: "/scene/water.jpeg",
    alt: "A beautiful moment in nature",
    caption: "A moment I wanted to keep.",
  },
];

const AUTOPLAY_INTERVAL = 4000;

export default function AboutMe() {
  const [activePhoto, setActivePhoto] = useState(0);

  const changePhoto = (direction: number) => {
    setActivePhoto(
      (current) => (current + direction + PHOTOS.length) % PHOTOS.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePhoto((current) => (current + 1) % PHOTOS.length);
    }, AUTOPLAY_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about-me"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-8 md:py-32"
    >
      <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
        {/* Automatic photography carousel */}
        <div className="min-w-0">
          <div className="relative aspect-[5/4] overflow-hidden bg-[#E8E2D8]">
            {PHOTOS.map((photo, index) => (
              <div
                key={photo.src}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  activePhoto === index
                    ? "z-10 opacity-100"
                    : "z-0 pointer-events-none opacity-0"
                }`}
                aria-hidden={activePhoto !== index}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Caption and controls */}
          <div className="mt-4 flex items-center justify-between">
            <p
              className="text-sm italic text-[#716A60]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {PHOTOS[activePhoto].caption}
            </p>

            <div className="flex items-center gap-4">
              <span className="text-xs tabular-nums text-[#8A8176]">
                {String(activePhoto + 1).padStart(2, "0")} /{" "}
                {String(PHOTOS.length).padStart(2, "0")}
              </span>

              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => changePhoto(-1)}
                  aria-label="Previous photo"
                  className="flex h-8 w-8 items-center justify-center text-[#716A60] transition-colors hover:text-[#B86343]"
                >
                  <ArrowLeft size={17} strokeWidth={1.4} />
                </button>

                <button
                  type="button"
                  onClick={() => changePhoto(1)}
                  aria-label="Next photo"
                  className="flex h-8 w-8 items-center justify-center text-[#716A60] transition-colors hover:text-[#B86343]"
                >
                  <ArrowRight size={17} strokeWidth={1.4} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Personal story */}
        <div className="md:py-5">
          <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#A39A8E]">
            Beyond what I do
          </p>

          <h2
            className="mb-8 text-5xl leading-[1.12] tracking-[-0.045em] text-[#211F1C] sm:text-6xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            More to life
            <br />
            than <span className="italic text-[#B86343]">work.</span>
          </h2>

          <div className="space-y-5 text-[15px] leading-[1.9] text-[#716A60]">
            <p>
              I'm someone who finds happiness in the little things: a good
              movie, a game of tennis, discovering somewhere new, and
              spending hours having meaningful conversations with friends.
            </p>

            <p>
              I love capturing beautiful scenery, listening to music,
              exploring different foods, and spending time in the kitchen
              trying out something new. I'm also a dog lover, an
              enthusiastic traveller, and someone who believes there's
              always room for another adventure.
            </p>

            <p>
              My faith is an important part of who I am. I'm still growing
              in it, learning along the way, and trying to become a better
              person every day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
