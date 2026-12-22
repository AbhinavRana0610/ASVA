"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useState, type CSSProperties } from "react";
import { Arrow } from "./ui";

const smoke = [
  { left: "10%", t: "16s", delay: "0s", x: "60px", o: 0.16 },
  { left: "38%", t: "13s", delay: "-5s", x: "-40px", o: 0.2 },
  { left: "62%", t: "18s", delay: "-9s", x: "50px", o: 0.14 },
  { left: "25%", t: "15s", delay: "-12s", x: "-30px", o: 0.12 },
];

export type HeroSlide = {
  img: string;
  /** Small line above the title. */
  eyebrow?: string;
  title: string;
  accent: string;
  /** Small bracketed note after the title, e.g. "Upcoming Product". */
  tag?: string;
  /** Larger highlighted line above the text. */
  lead?: string;
  text: string;
  cta: string;
  href: string;
};

const DURATION = 6000;

// Full-bleed image slider with progress bars along the bottom (one per slide).
export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused, slides.length]);

  return (
    <section
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-forest-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => (
        <div
          key={s.img}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? "is-active opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <Image
            src={s.img}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover transition-transform duration-[7000ms] ease-out ${i === index ? "scale-105" : "scale-100"}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-28 sm:px-6 sm:pb-32">
            {s.eyebrow && (
              <p
                className={`mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-saffron transition-all duration-700 sm:text-xs ${
                  i === index ? "translate-y-0 opacity-100 delay-200" : "translate-y-6 opacity-0"
                }`}
              >
                {s.eyebrow}
              </p>
            )}
            <h1 className="font-display text-[2.8rem] leading-[1.05] tracking-tight sm:text-7xl" aria-label={`${s.title.replace(/\n/g, " ")} ${s.accent}${s.tag ? ` (${s.tag})` : ""}`.trim()}>
              {[
                // A "\n" in the title starts a new line; br marks the first word of each later line.
                ...s.title.split("\n").flatMap((line, li) => line.split(" ").filter(Boolean).map((w, j) => ({ w, em: false, br: li > 0 && j === 0 }))),
                ...s.accent.split(" ").filter(Boolean).map((w) => ({ w, em: true, br: false })),
              ].map((part, wi) => (
                <Fragment key={wi}>
                {part.br && <br />}
                <span aria-hidden className="word-mask">
                  <span style={{ "--d": `${250 + wi * 110}ms` } as CSSProperties}>{part.em ? <em>{part.w}</em> : part.w}</span>
                  {" "}
                </span>
                </Fragment>
              ))}
              {s.tag && (
                <span aria-hidden className="-mt-1 block text-base leading-tight sm:-mt-2 sm:text-2xl">
                  <span className="word-mask">
                    <span
                      style={{ "--d": `${250 + `${s.title} ${s.accent}`.trim().split(" ").length * 110}ms` } as CSSProperties}
                      className="font-sans font-semibold tracking-normal text-saffron"
                    >
                      ({s.tag})
                    </span>
                  </span>
                </span>
              )}
            </h1>
            {s.lead && (
              <p
                className={`mt-5 font-display text-2xl font-semibold leading-tight text-saffron transition-all duration-700 sm:text-4xl ${
                  i === index ? "translate-y-0 opacity-100 delay-500" : "translate-y-6 opacity-0"
                }`}
              >
                {s.lead}
              </p>
            )}
            <p
              className={`${s.lead ? "mt-3" : "mt-4"} max-w-xl text-lg text-white/85 transition-all duration-700 sm:text-xl ${
                i === index ? "translate-y-0 opacity-100 delay-500" : "translate-y-6 opacity-0"
              }`}
            >
              {s.text}
            </p>
            <div className={`mt-8 transition-all duration-700 ${i === index ? "translate-y-0 opacity-100 delay-700" : "translate-y-6 opacity-0"}`}>
              <Link
                href={s.href}
                tabIndex={i === index ? 0 : -1}
                className="group inline-flex min-w-[220px] items-center justify-between gap-8 bg-forest px-5 py-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-forest-500"
              >
                {s.cta}
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Rising smoke over the chimney side of the images */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden sm:w-3/5">
        {smoke.map((p, i) => (
          <span key={i} className="smoke" style={{ left: p.left, "--t": p.t, "--delay": p.delay, "--x": p.x, "--o": p.o } as CSSProperties} />
        ))}
      </div>

      {/* Brand note, bottom right on every slide (desktop only, so it never covers the slide text).
          Below 1440px it moves left to clear the fixed WhatsApp / call / email buttons. */}
      {/* bottom-32 matches the slide text's pb-32, so the box's bottom edge lines up with the CTA button. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-32 mx-auto hidden max-w-7xl px-6 lg:block">
        <div className="ml-auto w-64 border-l-4 border-saffron bg-forest-950/90 px-6 py-5 text-white shadow-xl backdrop-blur-sm lg:mr-20 min-[1440px]:mr-0">
          <p className="font-display text-2xl leading-snug">Your name, out front.</p>
          <p className="mt-2 text-xs font-bold uppercase leading-relaxed tracking-[0.14em] text-saffron">A manufacturing partnership behind it.</p>
        </div>
      </div>

      {/* Progress bars */}
      <div className="absolute inset-x-0 bottom-8 mx-auto flex max-w-7xl gap-3 px-4 sm:gap-4 sm:px-6">
        {slides.map((s, i) => (
          <button
            key={s.img}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}: ${s.title} ${s.accent}`.trim()}
            aria-current={i === index || undefined}
            className="group flex h-6 flex-1 items-center"
          >
            <span className="relative block h-[3px] w-full overflow-hidden bg-white/35 group-hover:bg-white/55">
              <span
                key={i === index ? `on-${index}` : "off"}
                className="absolute inset-y-0 left-0 bg-white"
                style={
                  i < index
                    ? { width: "100%" }
                    : i === index
                      ? { width: "100%", animation: `heroFill ${DURATION}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }
                      : { width: "0%" }
                }
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
