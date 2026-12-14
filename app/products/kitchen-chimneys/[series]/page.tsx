import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import EnquiryCta from "@/components/EnquiryCta";
import ProductCard from "@/components/ProductCard";
import ProductHero from "@/components/ProductHero";
import Reveal from "@/components/Reveal";
import ZoomImage from "@/components/ZoomImage";
import { Arrow, AvailableTick, Button } from "@/components/ui";
import { chimneySeries, seriesBanner, seriesBannerPosition, seriesHref, seriesQuotes, seriesStats, type SeriesId } from "@/lib/data";

const find = (id: string) => chimneySeries.find((s) => s.id === id);
const short = (name: string) => name.replace(/ Motor Series$| Series$/, "");

// Optional text-free product film shown after the series details.
const seriesFilm: Partial<Record<string, { src: string; label: string }>> = {
  curve: { src: "/videos/Kitchen_chimney_product_advertis_cf6d1cca.mp4", label: "Curve Series kitchen chimney product film" },
  "t-type": { src: "/videos/Kitchen_chimney_extracting_smoke_75dfede9_clean.mp4", label: "T-Type Series kitchen chimney extracting smoke" },
  pyramid: { src: "/videos/Kitchen_chimney_pyramid_fd841bac_clean.mp4", label: "Pyramid Series kitchen chimney clearing cooking smoke" },
  bldc: { src: "/videos/Kitchen_chimney_bldc_0f8004d4_clean.mp4", label: "BLDC Motor Series chimney with motion-sensor control" },
  ductless: { src: "/videos/Kitchen_ventilation_037f24e1_clean.mp4", label: "Ductless Series chimney filter assembly close-up" },
};

export function generateStaticParams() {
  return chimneySeries.map((s) => ({ series: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ series: string }> }): Promise<Metadata> {
  const { series } = await params;
  const s = find(series);
  if (!s) return {};
  return { title: `${s.name} Kitchen Chimneys`, description: `${s.name} by ASVA India LLP. ${s.blurb}` };
}

// params are read inside Suspense so the route's shared App Shell stays URL-independent.
export default function SeriesPage({ params }: { params: Promise<{ series: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[80svh] bg-forest-950" />}>
      <SeriesContent params={params} />
    </Suspense>
  );
}

async function SeriesContent({ params }: { params: Promise<{ series: string }> }) {
  const { series } = await params;
  const s = find(series);
  if (!s) notFound();
  const st = seriesStats(s.id as SeriesId);
  const others = chimneySeries.filter((x) => x.id !== s.id);
  const film = seriesFilm[s.id];

  const facts: [string, string][] = [
    [String(st.count), st.count === 1 ? "Model" : "Models"],
    [st.suction, "Suction"],
    [st.motors, "Motor"],
    [st.noise, "Noise level"],
  ];

  return (
    <>
      <ProductHero
        img={seriesBanner[s.id]}
        position={seriesBannerPosition[s.id]}
        title={short(s.name)}
        accent={s.id === "bldc" ? "Motor Series" : "Series"}
        crumbs={[{ label: "Our Products", href: "/products" }, { label: "Kitchen Chimneys", href: "/products/kitchen-chimneys" }, { label: s.name }]}
      />

      {/* ------------------------------------------------ SERIES DETAILS (homepage "Discover" band) */}
      <section className="bg-forest-950 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
          {/* Series switcher, styled like the homepage series tabs */}
          <nav aria-label="Chimney series" className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {chimneySeries.map((x) => {
              const on = x.id === s.id;
              return (
                <Link key={x.id} href={seriesHref(x.id)} aria-current={on ? "page" : undefined} className="group min-w-[120px] flex-1">
                  <span className={`block h-[3px] w-full transition-colors ${on ? "bg-saffron" : "bg-white/25 group-hover:bg-white/50"}`} />
                  <span className={`mt-4 block text-[11px] font-bold uppercase tracking-[0.18em] ${on ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>{short(x.name)}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="zoom" className="relative aspect-[4/3] bg-white lg:col-span-7">
              <ZoomImage src={s.cover} alt={s.name} sizes="(min-width:1024px) 60vw, 100vw" className="object-contain p-8 sm:p-12" />
              <span className="absolute top-4 left-4 bg-forest px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{s.code}</span>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5">
              <h2 className="font-display text-[2.8rem] leading-tight sm:text-6xl">
                {short(s.name)}
                <br />
                <em className="text-saffron">{s.id === "bldc" ? "Motor Series" : "Series"}</em>
              </h2>
              {seriesQuotes[s.id as SeriesId] && (
                <blockquote className="mt-6 border-l-2 border-saffron pl-5 font-display text-xl leading-snug text-white/90 italic sm:text-2xl">
                  “{seriesQuotes[s.id as SeriesId]}”
                </blockquote>
              )}
              <p className="mt-6 text-lg leading-relaxed text-white/75">{s.blurb}</p>
              <dl className="mt-8 grid grid-cols-2 gap-px bg-white/10">
                {facts.map(([v, l]) => (
                  <div key={l} className="bg-forest-950 py-4 pr-4">
                    <dt className="text-2xl text-white">{v}</dt>
                    <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-white/50">{l}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#models">See all models</Button>
                <Button href={`/contact?product=${encodeURIComponent(s.name)}`} variant="tan">
                  Enquire
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ PRODUCT FILM (video only, no text) */}
      {film && (
        <section className="bg-forest-950">
          <video
            key={film.src}
            src={film.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={film.label}
            // 16:9 source shown 20% shorter (16:7.2 = 20:9), cropped evenly top and bottom.
            className="block aspect-[20/9] w-full object-cover"
          />
        </section>
      )}

      {/* ------------------------------------------------ MODELS */}
      <section id="models" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              Every model in the <em className="text-forest">{s.name}</em>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {st.models.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 4) * 90} variant="zoom">
                <ProductCard product={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ COMPARE */}
      <section className="bg-mint py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              Specifications <em className="text-forest">side by side</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative mt-10 overflow-x-auto bg-white">
              <table className="w-full min-w-[980px] text-left text-sm">
                <thead>
                  <tr className="bg-forest text-[11px] uppercase tracking-[0.14em] text-white">
                    {["Model", "Suction", "Motor", "Control", "Noise", "Filter"].map((h) => (
                      <th key={h} scope="col" className="px-5 py-4 font-bold">
                        {h}
                      </th>
                    ))}
                    <th scope="col" className="px-5 py-4 font-bold">
                      Sizes
                    </th>
                    <th scope="col" className="px-5 py-4 text-center font-bold">
                      Availability
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {st.models.map((m) => (
                    <tr key={m.slug} className="border-t border-forest-950/10 transition-colors hover:bg-mint">
                      <td className="px-5 py-4">
                        <Link href={`/products/${m.slug}`} className="group flex items-center gap-3">
                          <span className="relative h-12 w-12 shrink-0 bg-mint">
                            <Image src={m.img} alt="" fill sizes="48px" className="object-contain p-1 mix-blend-multiply" />
                          </span>
                          <span>
                            <span className="block text-forest-950 group-hover:text-forest">{m.name}</span>
                            <span className="block text-xs text-forest-950/45">{m.code}</span>
                          </span>
                        </Link>
                      </td>
                      <td className="px-5 py-4 text-forest-950/75">{m.specs.suction.toLocaleString("en-IN")} m³/h</td>
                      <td className="px-5 py-4 text-forest-950/75">{m.specs.motor}</td>
                      <td className="px-5 py-4 text-forest-950/75">{m.specs.control}</td>
                      <td className="px-5 py-4 text-forest-950/75">{m.specs.noise}</td>
                      <td className="max-w-[200px] px-5 py-4 text-forest-950/75">{m.specs.filter}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-forest-950/75">{m.specs.sizes}</td>
                      <td className="px-5 py-4 text-center">
                        <AvailableTick />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-forest-950/50">Suction ±10%. Contact us for current prices and dealer rates.</p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ OTHER SERIES */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              Other chimney <em className="text-forest">series</em>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o, i) => {
              const os = seriesStats(o.id);
              return (
                <Reveal key={o.id} delay={i * 100} variant="clip">
                  <Link href={seriesHref(o.id)} className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-mint">
                    <Image src={o.cover} alt={o.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-contain p-8 pb-28 mix-blend-multiply transition-transform duration-700 group-hover:scale-105" />
                    <div className="relative flex items-end justify-between bg-gradient-to-t from-mint via-mint/90 to-transparent p-6 pt-20">
                      <div>
                        <p className="font-display text-2xl leading-tight text-forest-950">
                          {short(o.name)} <em className="text-forest">Series</em>
                        </p>
                        <p className="mt-1 text-sm text-forest-950/55">
                          {os.count} {os.count === 1 ? "model" : "models"} · {os.suction}
                        </p>
                      </div>
                      <Arrow className="h-5 w-5 shrink-0 text-forest transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <EnquiryCta
        title={
          <>
            Interested in the <em>{s.name}?</em>
          </>
        }
        text="Send us the model and size you need. We will confirm price, availability and delivery."
        product={s.name}
      />
    </>
  );
}
