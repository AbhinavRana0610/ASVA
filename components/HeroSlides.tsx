"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type HeroSlide = { img: string; position?: string };

// Cross-fading background photos for ProductHero; advances every `interval` ms.
export default function HeroSlides({ slides, interval = 1500 }: { slides: HeroSlide[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => window.clearInterval(id);
  }, [slides.length, interval]);

  return (
    <div className="absolute inset-0 -z-10" aria-hidden>
      {slides.map((s, i) => (
        <Image
          key={s.img}
          src={s.img}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-700 ease-out ${s.position ?? "object-center"} ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}
