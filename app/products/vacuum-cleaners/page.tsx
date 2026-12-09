import type { Metadata } from "next";
import Image from "next/image";
import EnquiryCta from "@/components/EnquiryCta";
import ProductHero, { PageIntro } from "@/components/ProductHero";
import Reveal from "@/components/Reveal";
import VacuumModels, { type VacuumModel } from "@/components/VacuumModels";
import { Icon } from "@/components/ui";
import { company, type Vacuum, vacuumIntro, vacuumSpecs, vacuums } from "@/lib/data";

const tankLabel = (v: Vacuum) => v.code.split(" – ")[0].replace("TANK", "Tank");

export const metadata: Metadata = {
  title: "Vacuum Cleaners",
  description: "ASVA wet & dry vacuum cleaners with stainless-steel tanks from 12 to 42 litres.",
};

// Taken from the two spec pages in the catalogue (pp. 38–39).
const shared = [
  { icon: "wave", title: "Wet &", accent: "dry", text: "One machine for liquid spills as well as dust and debris.", img: "/images/products/vacuum-feature-6vfncy.webp" },
  { icon: "shield", title: "Stainless", accent: "steel tank", text: "Tanks from 12 to 42 litres in stainless steel.", img: "/images/products/vacuum-feature-vpuy89.webp" },
  { icon: "wind", title: "Strong", accent: "airflow", text: "Up to 120–130 L/s from a 1,700 W motor.", img: "/images/products/vacuum-feature-cx5vae.webp" },
  { icon: "check", title: "Ready", accent: "to use", text: "Floor, round and crevice tools included.", img: "/images/products/vacuum-feature-ew5m8x.webp" },
];

export default function VacuumCleanersPage() {
  const models = vacuums.map((v) => ({ v, kv: vacuumSpecs(v) }));
  const cards: VacuumModel[] = models.map(({ v, kv }) => ({
    slug: v.slug,
    name: v.name,
    code: v.code,
    tank: tankLabel(v),
    display: v.display,
    capacities: v.capacities.split(", "),
    img: v.img,
    banner: v.banner,
    bannerPosition: v.bannerPosition,
    specs: kv,
  }));

  return (
    <>
      <ProductHero
        img="/images/banner/banner-4-wet-dry-vacuums.avif"
        slides={[
          { img: "/images/banner/banner-4-wet-dry-vacuums.avif" },
          ...vacuums.map((v) => ({ img: v.banner, position: v.bannerPosition })),
        ]}
        title="Vacuum"
        accent="Cleaners"
        crumbs={[{ label: "Our Products", href: "/products" }, { label: "Vacuum Cleaners" }]}
      />

      <PageIntro
        text={vacuumIntro}
        stats={[
            { v: "12–42 L", l: "Capacities" },
            { v: "1,700 W", l: "Max power" },
            { v: "≤75 dB", l: "Quietest model" },
          ]}
      />

      {/* ------------------------------------------------ PRODUCT FILM (video only, no text) */}
      <section className="bg-forest-950">
        <video
          src="/videos/Vacuum_cleaner_b835fbf8_clean.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="ASVA wet and dry vacuum cleaner picking up a spill"
          // 16:9 source shown 20% shorter (20:9), cropped evenly top and bottom, matching the chimney series films.
          className="block aspect-[20/9] w-full object-cover"
        />
      </section>

      <VacuumModels models={cards} whatsapp={company.whatsapp} />

      {/* ------------------------------------------------ SHARED FEATURES */}
      {/* Light band so it reads as its own section above the dark enquiry CTA. */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-24 sm:px-6 sm:pt-28 sm:pb-32">
          {/* Heading row: title left, supporting line right, divided by a rule. */}
          <Reveal className="grid items-end gap-6 border-b border-forest-950/10 pb-10 lg:grid-cols-12">
            <h2 className="font-display text-[2.4rem] leading-[1.1] text-forest-950 sm:text-[3.2rem] lg:col-span-7">
              Built for efficiency,
              <br />
              <em className="text-forest">made to last.</em>
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-forest-950/70 lg:col-span-5 lg:justify-self-end">
              Powerful suction motors, multi-layer filtration and durable body construction.
            </p>
          </Reveal>

          {/* Full-bleed photo cards with the copy laid over a dark gradient. */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shared.map((f, i) => (
              <Reveal key={f.accent} delay={i * 110} variant="zoom">
                <article className="group relative aspect-[3/4] overflow-hidden bg-forest-950 shadow-[0_20px_50px_-25px_rgba(6,40,30,0.55)]">
                  <Image
                    src={f.img}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/55 to-transparent transition-opacity duration-500 group-hover:opacity-95" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="flex h-11 w-11 items-center justify-center bg-white/90 text-forest backdrop-blur transition-colors duration-300 group-hover:bg-forest group-hover:text-white">
                      <Icon name={f.icon} />
                    </span>
                    <span className="font-display text-sm tracking-[0.2em] text-white/80">0{i + 1}</span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl leading-tight text-white">
                      {f.title}
                      <br />
                      <em className="text-saffron">{f.accent}</em>
                    </h3>
                    <span className="mt-4 block h-px w-10 bg-white/40 transition-all duration-500 group-hover:w-20 group-hover:bg-saffron" />
                    <p className="mt-4 text-[0.92rem] leading-relaxed text-white/80">{f.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCta
        title={
          <>
            Big messes deserve <em>bigger suction.</em>
          </>
        }
        text="We supply homes, offices and retail partners. Tell us the tank size and quantity and we will send a quote."
      />
    </>
  );
}
