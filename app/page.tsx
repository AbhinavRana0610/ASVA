import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import HeroSlider, { type HeroSlide } from "@/components/HeroSlider";
import SeriesTabs, { type SeriesTab } from "@/components/SeriesTabs";
import ProductRail from "@/components/ProductRail";
import ZoomImage from "@/components/ZoomImage";
import TiltCard from "@/components/TiltCard";
import UpcomingStrip from "@/components/UpcomingStrip";
import { Arrow, Button, Eyebrow, Heading } from "@/components/ui";
import {
  chimneySeries,
  chimneys,
  clientLogos,
  facility,
  features,
  newLaunches,
  seriesHref,
  seriesStats,
  upcomingCollection,
  upcomingProducts,
  type Chimney,
  productHref,
} from "@/lib/data";

// ------------------------------------------------------------------ content
// Everything below comes from the ASVA documents via lib/data.ts.

const heroSlides: HeroSlide[] = [
  { img: "/images/banner/banner-1-curve-glass-chimney.avif", title: "Built by us.\nMade yours.", accent: "", text: "Create a kitchen chimney range that feels unmistakably your own. ASVA works with brands and distributors on product direction, third-party manufacturing, finishes, and packaging.", cta: "Explore chimneys", href: "/products/kitchen-chimneys" },
  { img: "/images/banner/banner-4-wet-dry-vacuums.avif", title: "Built by us.\nMade yours.", accent: "", text: "Create a vacuum cleaner range that feels unmistakably your own. ASVA works with brands and distributors on product direction, third-party manufacturing, finishes, and packaging.", cta: "Explore vacuums", href: "/products/vacuum-cleaners" },
  { img: "/images/banner/Futuristic Smart Hood Touchscreen Demo.png", title: "Built by us.\nMade yours.", accent: "", tag: "Upcoming Product", text: "Create an Android chimney range that feels unmistakably your own. ASVA works with brands and distributors on product direction, third-party manufacturing, finishes, and packaging.", cta: "See what's next", href: "/#upcoming" },
];

const processSteps = [
  { stage: "Discover", title: "Share your brief", text: "Tell us about your brand, customers, preferred styles, and product goals." },
  { stage: "Define", title: "Shape the range", text: "Discuss appropriate formats, specifications, customization, and positioning." },
  { stage: "Align", title: "Make it yours", text: "Consider finishes, branding applications, and packaging as one cohesive presentation." },
  { stage: "Plan", title: "Prepare to produce", text: "Align on the agreed details, quality expectations, and next production steps." },
];

const tabAccent: Record<string, string> = {
  curve: "Curve Series",
  "t-type": "T-Type Series",
  pyramid: "Pyramid Series",
  ductless: "Ductless Series",
  bldc: "BLDC Series",
};

const seriesTabs: SeriesTab[] = chimneySeries.map((s) => {
  const st = seriesStats(s.id);
  return {
    id: s.id,
    name: s.name.replace(/ Series$/, "").replace(/ Motor$/, ""),
    accent: tabAccent[s.id] ?? s.name,
    blurb: s.blurb,
    img: s.cover,
    href: seriesHref(s.id),
    facts: [
      [String(st.count), st.count === 1 ? "Model" : "Models"],
      [st.suction, "Suction"],
      [st.motors, "Motor"],
      [st.noise, "Noise level"],
    ],
  };
});

const featuredSlugs = ["bldc-4-slim-25", "curve-6-dj", "t-type-3", "pyramid-6", "bldc-9-curve", "hexagonal-ductless", "curve-7", "bldc-7-curve-draw"];
const featured = featuredSlugs.map((s) => chimneys.find((c) => c.slug === s)).filter((c): c is Chimney => Boolean(c));

const curated = [
  // cover: a full scene photo (dark background) that fills its frame instead of sitting on white.
  { title: "Advanced", accent: "Suction", text: features[0].text + ", from motion-sensor BLDC models.", img: "/images/banner/Futuristic Transparent Air Purifier Hood.png", cover: true },
  { title: "Energy", accent: "Efficient", text: features[2].text + ", with no capacitor and noise below 57 dB.", img: "/images/banner/Futuristic Kitchen Hood Airflow Visualization.png", cover: true },
  { title: "Durable", accent: "Build", text: features[3].text + ", in 60, 75 and 90 cm.", img: "/images/banner/Premium Exploded-View Range Hood.png", cover: true },
];

const help = [
  { title: "Kitchen", accent: "Chimneys", img: "/images/products/curve-7.avif", href: "/products/kitchen-chimneys", dark: false },
  { title: "Vacuum", accent: "Cleaners", img: "/images/products/vacuum-hero.avif", href: "/products/vacuum-cleaners", dark: false },
  { title: "Download", accent: "Catalogue", img: "/images/products/stick-vacuum-collage-hd.avif", href: "/catalogue", dark: true },
];

// Cropped from the factory photo collage (images/company/shopfloor.avif).
const facilityPhotos: { img: string; label: string; span?: string }[] = [
  { img: "/images/company/factory.avif", label: "Our plant, Barhi, Sonipat", span: "col-span-2 row-span-2" },
  { img: "/images/facility/shop-floor-overview.avif", label: "60,000 sq ft shop floor", span: "col-span-2" },
  { img: "/images/facility/cnc-bending-press-1.avif", label: "CNC bending presses" },
  { img: "/images/facility/power-presses.avif", label: "Power presses" },
  { img: "/images/facility/spot-welding.avif", label: "Spot welding" },
  { img: "/images/facility/assembly-line.avif", label: "Chimney assembly line" },
  { img: "/images/facility/sheet-metal-line.avif", label: "Sheet-metal fabrication" },
  { img: "/images/facility/testing-station.avif", label: "Final assembly & testing" },
];

// ------------------------------------------------------------------ page

export default function Home() {
  return (
    <>
      <HeroSlider slides={heroSlides} />

      {/* ------------------------------------------------ CLIENT LOGOS (marquee) */}
      <section aria-label="Brands we manufacture for" className="border-b border-forest-950/10 bg-white py-10 sm:py-12">
        <p className="px-4 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-forest-950/55">
          The factory behind India&apos;s trusted appliance brands
        </p>
        <div className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {/* Two identical halves; the track slides -50% so the loop is seamless. */}
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
            {[0, 1].map((half) => (
              <ul key={half} aria-hidden={half === 1 || undefined} className="flex shrink-0 items-center gap-16 pr-16 sm:gap-24 sm:pr-24">
                {[...clientLogos, ...clientLogos].map((c, i) => (
                  <li key={`${c.name}-${i}`} className="shrink-0">
                    <Image
                      src={c.src}
                      alt={half === 0 && i < clientLogos.length ? `${c.name} logo` : ""}
                      width={c.w}
                      height={c.hgt}
                      style={{ height: c.h * 0.75 }}
                      className="w-auto object-contain"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ CATEGORIES */}
      <section className="bg-forest-950 py-20 text-white">
        <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
          <Reveal>
            <h2 className="max-w-2xl font-display text-[2.4rem] leading-[1.1] text-white/75 sm:text-[3.4rem]">
              From your brief <em className="text-white">to your brand.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Explore chimney and vacuum cleaner styles that can form the foundation of your own collection. Final options are discussed around your brief.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-3 md:grid-cols-3">
            {help.map((h, i) => (
              <Reveal key={h.accent} delay={i * 120} variant="clip">
                <Link
                  href={h.href}
                  className={`group relative flex aspect-[4/5] flex-col justify-end overflow-hidden ${h.dark ? "bg-forest" : "bg-mint"}`}
                >
                  {h.img && (
                    <Image src={h.img} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  )}
                  <div className={`relative flex items-end justify-between p-6 sm:p-8 ${h.dark ? "bg-gradient-to-t from-black/85 via-black/55 to-transparent pt-24" : "bg-gradient-to-t from-mint via-mint/90 to-transparent pt-24"}`}>
                    <p className={`font-display text-3xl leading-tight sm:text-4xl ${h.dark ? "text-white" : "text-forest-950"}`}>
                      {h.title}
                      <br />
                      <em className={h.dark ? "text-white" : "text-forest"}>{h.accent}</em>
                    </p>
                    <Arrow className={`h-6 w-6 transition-transform group-hover:translate-x-1 ${h.dark ? "text-white" : "text-forest"}`} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ CURATED */}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/company/factory-floor.avif" alt="" fill sizes="100vw" className="parallax-img -z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-[2.4rem] leading-[1.1] text-white sm:text-[3.2rem]">
              The details that make
              <br />
              <em>a range yours.</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">
              Every ASVA chimney is cut, bent, welded and powder-coated in our own Sonipat plant, then tested for suction and noise before it leaves.
            </p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            {curated.map((c, i) => (
              <Reveal key={c.accent} delay={i * 120} variant="zoom" className={i === 1 ? "sm:translate-y-16" : ""}>
                <div className="h-full bg-mint p-4 pb-6">
                  <div className="relative aspect-[4/3] bg-white">
                    <Image src={c.img} alt="" fill sizes="(min-width:1024px) 18vw, (min-width:640px) 30vw, 90vw" className={c.cover ? "object-cover" : "object-contain p-3"} />
                  </div>
                  <h3 className="mt-5 font-display text-2xl leading-tight text-forest-950">
                    {c.title}
                    <br />
                    <em className="text-forest">{c.accent}</em>
                  </h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-forest-950/70">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ FEATURED */}
      <section className="py-16 sm:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ProductRail
            heading={
              <div>
                <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
                  Featured <em className="text-forest">Models</em>
                </h2>
                <p className="mt-3 text-forest-950/65">Every model here is built and tested in our Sonipat plant.</p>
              </div>
            }
          >
            {featured.map((p) => (
              <article key={p.slug} className="flex w-[82%] shrink-0 snap-start flex-col border border-forest-950/10 bg-white p-4 sm:w-[46%] lg:w-[calc(25%-12px)]">
                <Link href={productHref(p)} className="relative block aspect-square bg-mint">
                  {/* Larger source than the tile so the zoomed view stays sharp */}
                  <ZoomImage src={p.img} alt={p.name} sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-6 mix-blend-multiply" />
                  {p.badge && <span className="absolute top-3 left-3 bg-forest px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{p.badge}</span>}
                </Link>
                <h3 className="mt-5 text-xl leading-snug text-forest-950">{p.name.replace(/^ASVA /, "")}</h3>
                <ul className="mt-3 flex-1 space-y-1.5 text-[0.9rem] text-forest-950/70">
                  {[
                    `${p.specs.suction.toLocaleString("en-IN")} m³/h suction`,
                    `${p.specs.motor} motor · ${p.specs.noise}`,
                    p.specs.control,
                    `Sizes: ${p.specs.sizes}`,
                  ].map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest-950/50" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 grid grid-cols-2 gap-2">
                  <Link href={productHref(p)} className="group flex items-center justify-between bg-forest px-3 py-3 text-[11px] font-bold uppercase tracking-[0.08em] text-white hover:bg-forest-500">
                    View details <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link href="/contact" className="group flex items-center justify-between bg-saffron-600 px-3 py-3 text-[11px] font-bold uppercase tracking-[0.08em] text-white hover:bg-[#8a5008]">
                    Enquire <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </ProductRail>
        </div>
      </section>

      {/* ------------------------------------------------ SERIES TABS */}
      <SeriesTabs tabs={seriesTabs} />

      {/* ------------------------------------------------ NEW LAUNCHES */}
      {/* On desktop every other card drops 40px, eating into the bottom space, so the top is 40px less to match. */}
      <section className="bg-mint py-20 sm:py-28 lg:pt-[72px]">
        <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              Fresh off our <em className="text-forest">production line</em>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {newLaunches.map((n, i) => (
              <Reveal key={n.name} delay={i * 100} variant="zoom" className={i % 2 === 1 ? "lg:translate-y-10" : ""}>
                <div className="group h-full bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden bg-white">
                    <ZoomImage src={n.img} alt={n.name} sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-4" />
                    <span className="absolute top-3 left-3 bg-forest px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">New</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl text-forest-950">{n.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-forest-950/65">{n.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ FACILITY */}
      <section className="py-16 sm:py-[90px]">
        <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
          <Reveal>
            <Eyebrow>Manufacturing facility</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-display text-[2.2rem] leading-tight text-forest-950 text-balance sm:text-[3rem]">
              From sheet metal to finished product, <em className="text-forest">under one roof.</em>
            </h2>
          </Reveal>
          <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            {facility.stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-2">
                <p className="text-3xl text-forest">
                  <Counter to={s.value} format={s.format} />
                </p>
                <p className="text-sm text-forest-950/65">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid auto-rows-[135px] grid-cols-2 gap-3 sm:auto-rows-[180px] lg:grid-cols-4">
            {facilityPhotos.map((p, i) => (
              <Reveal key={p.img} delay={i * 90} variant="clip" className={p.span ?? ""}>
                <figure className="shine group relative h-full overflow-hidden bg-mint">
                  <Image src={p.img} alt={p.label} fill sizes={p.span ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <figcaption className="absolute z-[2] inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pt-10 pb-3 text-sm text-white">
                    {p.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-sm text-forest-950/60">
            Also in-house: powder coating line · drum manufacturing · NPT / BIS / QC lab · sound testing room
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ FACTORY FILM */}
      <section className="bg-forest-950 py-[45px] text-white sm:py-[62px]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <Reveal variant="clip" className="lg:col-span-7">
            <div className="relative aspect-video overflow-hidden bg-forest-900 shadow-2xl shadow-black/40">
              {/* Muted, looping clip; no controls, like a moving photo. */}
              <video
                src="/videos/Worker_assembling_stainless_stee_c7e3a1f5.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Worker assembling a stainless steel kitchen chimney at the ASVA factory"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5">
            <Eyebrow light>Third-party manufacturing</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] text-balance sm:text-5xl">
              Your name out front. <span className="italic text-saffron">A capable partner behind it.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              We manufacture the range, but it belongs to the brand selling it. We work behind the scenes to help translate your product direction into kitchen chimneys with a consistent look and a clear market fit.
            </p>
            <div className="mt-8">
              <Button href="/about">Our story</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ LEGACY + CLIENTS */}
      <section className="overflow-hidden bg-mint py-10 sm:py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal variant="left">
            <h2 className="font-display text-[2.4rem] leading-[1.1] text-forest-950 sm:text-[3.2rem]">
              Built on a legacy of
              <br />
              <em className="text-forest">24+ years in manufacturing</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-forest-950/70">
              Our promoters are mechanical engineers with more than 23 years each in manufacturing and operations.
            </p>
            <div className="mt-10 border-t border-forest-950/15 pt-8">
              <p className="font-display text-2xl text-forest-950">Our manufacturing, <em className="text-forest">your branding</em></p>
              {/* All logos stay on one line; each may shrink (keeping its shape) to fit. */}
              <div className="mt-6 flex flex-nowrap items-center justify-between gap-x-3 sm:gap-x-5">
                {clientLogos.map((c) => (
                  <Image key={c.name} src={c.src} alt={`${c.name} logo`} width={c.w} height={c.hgt} style={{ height: c.h * 0.6 }} className="w-auto min-w-0 shrink object-contain" />
                ))}
              </div>
            </div>
            <div className="mt-10">
              <Button href="/about">About ASVA</Button>
            </div>
          </Reveal>
          <Reveal delay={150} variant="right" className="relative mx-auto h-[380px] w-full max-w-lg sm:h-[460px]">
            <div className="absolute top-0 left-0 w-[62%] -rotate-3 bg-white p-2 shadow-xl">
              <div className="relative aspect-square">
                <Image src="/images/company/factory.avif" alt="ASVA manufacturing plant" fill sizes="320px" className="object-cover" />
              </div>
            </div>
            <div className="absolute top-10 right-0 w-[58%] rotate-2 bg-white p-2 shadow-xl">
              <div className="relative aspect-[4/3]">
                <Image src="/images/company/factory-floor.avif" alt="Shop floor" fill sizes="300px" className="object-cover" />
              </div>
            </div>
            <div className="absolute bottom-0 left-[14%] w-[70%] rotate-1 bg-white p-2 shadow-2xl">
              <div className="relative aspect-[16/9]">
                <Image src="/images/company/shopfloor.avif" alt="Production lines" fill sizes="360px" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ PARTNERSHIP PROCESS */}
      <section className="bg-white py-[58px] sm:py-[86px]">
        {/* Heading and the four steps on the left, a photo on the right (stacked on phones).
            On desktop the whole block is drawn at 90% size (text, cards, photo and width together). */}
        <div className="mx-auto grid max-w-[72rem] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:[zoom:0.9]">
          <div className="lg:col-span-7">
            <Reveal>
              <Heading
                eyebrow="The partnership process"
                size="sm"
                title={<>From your brief to a <em>production plan.</em></>}
                text="Every project has its own requirements. These stages provide a practical starting point for working together."
              />
            </Reveal>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {processSteps.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 100} className="flex h-full flex-col border-t-4 border-forest bg-mint p-5">
                  <p className="text-xs font-bold tracking-[0.08em] text-saffron-600">
                    {String(i + 1).padStart(2, "0")} / {step.stage}
                  </p>
                  <h3 className="mt-3 font-display text-[1.35rem] leading-tight text-forest-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-950/70">{step.text}</p>
                </Reveal>
              ))}
            </ol>
            <p className="mt-6 text-[13px] text-forest-950/60">
              Product configurations, customization options, and project terms are discussed directly for each enquiry.
            </p>
          </div>
          <Reveal delay={150} variant="clip" className="relative min-h-[320px] overflow-hidden lg:col-span-5">
            <Image
              src="/images/team/Modern-Kitchen-Hood-Assembly-Line.png"
              alt="Kitchen chimneys on the ASVA assembly line"
              fill
              // The landscape photo is cropped into a tall box, so it renders about 1.8x the box height wide.
              sizes="(min-width:1024px) 1400px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ UPCOMING */}
      <section id="upcoming" className="scroll-mt-24 py-10 sm:py-14">
        <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
          <Reveal>
            <Heading title={<>The upcoming <em>collection</em></>} text="Smart, connected chimneys and a new family of kitchen and cleaning appliances." />
          </Reveal>
          <div className="mt-12 grid gap-3 lg:grid-cols-3">
            {upcomingCollection.map((u, i) => (
              <Reveal key={u.name} delay={i * 200} variant="unveil">
                <TiltCard className="group aspect-[4/5] overflow-hidden bg-mint">
                  <Image src={u.img} alt={u.name} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="absolute top-4 left-4 flex items-center gap-2 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-forest">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest" />
                    </span>
                    Coming soon
                  </span>
                  <div className="unveil-text absolute inset-x-6 bottom-6 text-white">
                    <h3 className="text-2xl leading-tight">{u.name}</h3>
                    <p className="accent mt-1 text-lg text-white/80">{u.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <UpcomingStrip items={upcomingProducts} />
        </div>
      </section>
    </>
  );
}
