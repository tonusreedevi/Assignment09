"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  {
    eyebrow: "IDEAVAULT",
    title: "Ideas worth",
    highlight: "building.",
    description:
      "A platform for discovering, sharing, and developing ideas with a community of forward-thinking people.",
    category: "Featured idea",
    idea:
      "A digital platform connecting local businesses with their communities.",
    author: "Community",
    votes: "128",
  },
  {
    eyebrow: "DISCOVER",
    title: "Find what",
    highlight: "comes next.",
    description:
      "Explore emerging ideas across technology, business, education, sustainability, and more.",
    category: "Trending idea",
    idea:
      "An adaptive learning platform designed around how individuals actually learn.",
    author: "Community",
    votes: "96",
  },
  {
    eyebrow: "CONTRIBUTE",
    title: "Your perspective",
    highlight: "matters.",
    description:
      "Publish an idea, receive meaningful feedback, and give your perspective to ideas created by others.",
    category: "Community idea",
    idea:
      "A collaborative platform for turning early concepts into validated opportunities.",
    author: "Community",
    votes: "174",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  const slide = slides[active];

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6]">

      {/* Extremely subtle background grid */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Hero */}

        <div className="grid min-h-[calc(100vh-72px)] items-center gap-20 py-20 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <div className="mb-8 flex items-center gap-3">

              <span className="h-px w-8 bg-red-700" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700">
                {slide.eyebrow}
              </span>

            </div>


            <h1
              key={slide.id}
              className="max-w-2xl text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[72px]"
            >

              {slide.title}

              <br />

              <span className="text-red-700">
                {slide.highlight}
              </span>

            </h1>


            <p className="mt-8 max-w-lg text-[17px] leading-8 text-slate-500">
              {slide.description}
            </p>


            <div className="mt-9 flex items-center gap-3">

              <Link
                href="/ideas"
                className="bg-red-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-800"
              >
                Explore ideas
              </Link>

              <Link
                href="/add-idea"
                className="px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:text-red-700"
              >
                Submit an idea
                <span className="ml-2">→</span>
              </Link>

            </div>


            {/* Minimal information */}

            <div className="mt-14 flex items-center gap-8">

              <div>
                <p className="text-xl font-semibold text-slate-950">
                  1,200+
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Ideas shared
                </p>
              </div>

              <div className="h-8 w-px bg-slate-200" />

              <div>
                <p className="text-xl font-semibold text-slate-950">
                  4.8k+
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Interactions
                </p>
              </div>

              <div className="h-8 w-px bg-slate-200" />

              <div>
                <p className="text-xl font-semibold text-slate-950">
                  24+
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Categories
                </p>
              </div>

            </div>

          </div>


          {/* RIGHT */}

          <div
            key={`card-${slide.id}`}
            className="relative"
          >

            {/* Main interface */}

            <div className="border border-slate-200 bg-white">

              {/* Header */}

              <div className="flex h-14 items-center justify-between border-b border-slate-200 px-6">

                <div className="flex items-center gap-3">

                  <div className="h-2 w-2 bg-red-700" />

                  <span className="text-xs font-semibold tracking-wide text-slate-900">
                    IDEA
                  </span>

                </div>

                <span className="text-xs text-slate-400">
                  {String(active + 1).padStart(2, "0")} / 03
                </span>

              </div>


              {/* Main content */}

              <div className="p-8 lg:p-10">

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-700">
                  {slide.category}
                </p>


                <h2 className="mt-6 text-2xl font-semibold leading-tight tracking-[-0.025em] text-slate-950 lg:text-3xl">
                  {slide.idea}
                </h2>


                <div className="mt-8 space-y-3">

                  <div className="h-2 w-full bg-slate-100" />

                  <div className="h-2 w-[92%] bg-slate-100" />

                  <div className="h-2 w-[78%] bg-slate-100" />

                </div>


                {/* Metadata */}

                <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">

                  <div>

                    <p className="text-xs text-slate-400">
                      Submitted by
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {slide.author}
                    </p>

                  </div>


                  <div className="text-right">

                    <p className="text-xs text-slate-400">
                      Community votes
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {slide.votes}
                    </p>

                  </div>

                </div>


                {/* CTA */}

                <div className="mt-8 border-t border-slate-200 pt-6">

                  <Link
                    href="/ideas"
                    className="text-sm font-semibold text-red-700 transition hover:text-red-800"
                  >
                    Read the full idea
                    <span className="ml-2">→</span>
                  </Link>

                </div>

              </div>

            </div>


            {/* Minimal offset border */}

            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full border border-red-200" />

          </div>

        </div>


        {/* Bottom controls */}

        <div className="flex items-center justify-between border-t border-slate-200 py-6">

          <div className="flex items-center gap-6">

            {slides.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActive(index)}
                className="flex items-center gap-3"
                aria-label={`Slide ${index + 1}`}
              >

                <span
                  className={`h-px transition-all duration-300 ${
                    active === index
                      ? "w-12 bg-red-700"
                      : "w-6 bg-slate-300"
                  }`}
                />

                <span
                  className={`text-xs ${
                    active === index
                      ? "text-slate-900"
                      : "text-slate-400"
                  }`}
                >
                  0{index + 1}
                </span>

              </button>
            ))}

          </div>


          <div className="flex gap-2">

            <button
              onClick={() =>
                setActive(
                  (active - 1 + slides.length) % slides.length
                )
              }
              className="border border-slate-300 px-4 py-2 text-sm text-slate-700 transition hover:border-slate-900"
            >
              ←
            </button>

            <button
              onClick={() =>
                setActive((active + 1) % slides.length)
              }
              className="border border-slate-300 px-4 py-2 text-sm text-slate-700 transition hover:border-slate-900"
            >
              →
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}