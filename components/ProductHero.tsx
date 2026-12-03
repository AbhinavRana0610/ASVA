import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import HeroSlides, { type HeroSlide } from "./HeroSlides";
import Reveal from "./Reveal";

export type Crumb = { label: string; href?: string };

export function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
      {all.map((c, i) => (
        <span key={c.label} className="flex items-center gap-2">
          {i > 0 && <span className="h-px w-4 bg-white/30" aria-hidden />}
          {c.href ? (
            <Link href={c.href} className="transition-colors hover:text-white">
              {c.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-saffron">
              {c.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

// Banner-only hero for the product pages, in the homepage slider's style:
// photo, breadcrumb and title. Product details go in the sections below it.
export default function ProductHero({
  img,
  title,
  accent,
  crumbs,
  position = "object-center",
  slides,
}: {
  img: string;
  title: string;
  accent: string;
  crumbs: Crumb[];
  position?: string;
  /** Optional rotating banners; when given they replace `img`. */
  slides?: HeroSlide[];
}) {
  return (
    <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-forest-950 text-white sm:min-h-svh">
      {slides && slides.length > 1 ? (
        <HeroSlides slides={slides} />
      ) : (
        <Image src={img} alt="" fill priority sizes="100vw" className={`-z-10 animate-[heroZoom_9s_ease-out_both] object-cover ${position}`} />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/65 via-transparent to-black/40" />
      <div className="mx-auto w-full max-w-7xl px-4 pt-36 pb-14 sm:px-6 sm:pb-20">
        <div className="animate-[fadeUp_0.8s_ease-out_both]">
          <Breadcrumb crumbs={crumbs} />
        </div>
        <h1 className="mt-6 max-w-3xl animate-[fadeUp_0.9s_ease-out_0.15s_both] font-display text-[2.8rem] leading-[1.05] tracking-tight sm:text-7xl">
          {title} <em className="text-saffron">{accent}</em>
        </h1>
      </div>
    </section>
  );
}

/** First section under a banner: intro text on the left, headline figures on the right. */
export function PageIntro({ text, stats }: { text: ReactNode; stats: { v: string; l: string }[] }) {
  return (
    <section className="border-b border-forest-950/10 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <p className="border-l-2 border-forest pl-6 text-lg leading-relaxed text-forest-950/80 sm:text-xl">{text}</p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-6">
          <dl className={`grid grid-cols-2 gap-px bg-forest-950/10 ${stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"}`}>
            {stats.map((s, i) => (
              // An odd last item spans the 2-column mobile row so no empty cell shows.
              <div key={s.l} className={`bg-white p-4 ${stats.length % 2 && i === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}>
                <dt className="text-3xl text-forest">{s.v}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-forest-950/55">{s.l}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
