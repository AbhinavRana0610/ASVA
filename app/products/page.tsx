import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import EnquiryCta from "@/components/EnquiryCta";
import ProductBrowser from "@/components/ProductBrowser";
import ProductHero, { PageIntro } from "@/components/ProductHero";
import Reveal from "@/components/Reveal";
import { Arrow } from "@/components/ui";
import { chimneys, chimneySeries, vacuums } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Products",
  description: "Explore ASVA kitchen chimneys (Curve, T-Type, Pyramid, Ductless and BLDC series) plus wet & dry vacuum cleaners.",
};

const categories = [
  { title: "Kitchen", accent: "Chimneys", sub: `${chimneys.length} models · ${chimneySeries.length} series`, img: "/images/products/curve-7.avif", href: "/products/kitchen-chimneys", dark: false },
  { title: "Vacuum", accent: "Cleaners", sub: `${vacuums.length} tank sizes · 12 to 42 L`, img: "/images/products/vacuum-hero.avif", href: "/products/vacuum-cleaners", dark: false },
  { title: "Download", accent: "Catalogue", sub: "Full specifications for every model", img: "/images/products/stick-vacuum-collage-hd.avif", href: "/catalogue", dark: true },
];

export default function ProductsPage() {
  return (
    <>
      <ProductHero
        img="/images/banner/banner-1-curve-glass-chimney.avif"
        title="Our"
        accent="Products"
        crumbs={[{ label: "Our Products" }]}
      />

      <PageIntro
        text="All models: 60, 75 and 90 cm (ductless: 60 cm), black powder-coated 0.5 mm GPSP, 230 V, motion-sensor or push-button control, LED lighting."
        stats={[
            { v: String(chimneys.length), l: "Chimney models" },
            { v: String(chimneySeries.length), l: "Chimney series" },
            { v: String(vacuums.length), l: "Vacuum ranges" },
            { v: "2,500", l: "m³/h max suction" },
          ]}
      />

      {/* ------------------------------------------------ CATEGORIES */}
      <section className="bg-forest-950 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
          <Reveal>
            <h2 className="max-w-2xl font-display text-[2.4rem] leading-[1.1] text-white/75 sm:text-[3.4rem]">
              Shop by <em className="text-white">category</em>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-3 md:grid-cols-3">
            {categories.map((c, i) => (
              <Reveal key={c.accent} delay={i * 120} variant="clip">
                <Link href={c.href} className={`group relative flex aspect-[4/5] flex-col justify-end overflow-hidden ${c.dark ? "bg-forest" : "bg-mint"}`}>
                  <Image src={c.img} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className={`relative flex items-end justify-between p-6 pt-24 sm:p-8 sm:pt-24 ${c.dark ? "bg-gradient-to-t from-black/85 via-black/55 to-transparent" : "bg-gradient-to-t from-mint via-mint/90 to-transparent"}`}>
                    <div>
                      <p className={`font-display text-3xl leading-tight sm:text-4xl ${c.dark ? "text-white" : "text-forest-950"}`}>
                        {c.title}
                        <br />
                        <em className={c.dark ? "text-white" : "text-forest"}>{c.accent}</em>
                      </p>
                      <p className={`mt-2 text-sm ${c.dark ? "text-white/70" : "text-forest-950/60"}`}>{c.sub}</p>
                    </div>
                    <Arrow className={`h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 ${c.dark ? "text-white" : "text-forest"}`} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ ALL MODELS */}
      <section id="all" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              Every <em className="text-forest">model</em>
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-forest-950/65">Filter by series, search by name or code, or sort by suction and noise level.</p>
          </Reveal>
          <div className="mt-10">
            <Suspense fallback={<div className="h-96" />}>
              <ProductBrowser />
            </Suspense>
          </div>
        </div>
      </section>

      <EnquiryCta
        title={
          <>
            Not sure which model <em>fits your kitchen?</em>
          </>
        }
        text="Tell us your kitchen size and how you cook. Our team will suggest the right series, size and suction."
      />
    </>
  );
}
