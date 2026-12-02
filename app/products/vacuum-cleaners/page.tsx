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
  { icon: "wave", title: "Wet &", accent: "dry", text: "One machine for liquid spills as well as dust and debris." },
  { icon: "shield", title: "Stainless", accent: "steel tank", text: "Tanks from 12 to 42 litres in stainless steel." },
  { icon: "wind", title: "Strong", accent: "airflow", text: "Up to 120–130 L/s from a 1,700 W motor." },
  { icon: "check", title: "Ready", accent: "to use", text: "Floor, round and crevice tools included." },
];

export default function VacuumCleanersPage() {
  const models = vacuums.map((v) => ({ v, kv: vacuumSpecs(v) }));
  const keys = [...new Set(models.flatMap((m) => m.kv.map(([k]) => k)))];
  const lookup = (kv: [string, string][], k: string) => kv.find(([x]) => x === k)?.[1];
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
            { v: "2", l: "Tank sizes" },
            { v: "12–42 L", l: "Capacities" },
            { v: "1,700 W", l: "Max power" },
            { v: "≤75 dB", l: "Quietest model" },
          ]}
      />

      <VacuumModels models={cards} whatsapp={company.whatsapp} />

      {/* ------------------------------------------------ SHARED FEATURES */}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/products/vacuum-hero.avif" alt="" fill sizes="100vw" className="parallax-img -z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-[2.4rem] leading-[1.1] text-white sm:text-[3.2rem]">
              Built for efficiency,
              <br />
              <em>made to last.</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">Powerful suction motors, multi-layer filtration and durable body construction.</p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {shared.map((f, i) => (
              <Reveal key={f.accent} delay={i * 110} variant="zoom" className={i % 2 === 1 ? "lg:translate-y-12" : ""}>
                <div className="group h-full bg-mint p-6">
                  <span className="flex h-12 w-12 items-center justify-center bg-white text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-white">
                    <Icon name={f.icon} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl leading-tight text-forest-950">
                    {f.title}
                    <br />
                    <em className="text-forest">{f.accent}</em>
                  </h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-forest-950/70">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ COMPARE */}
      <section className="bg-mint py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              Tank 12″ <em className="text-forest">vs</em> Tank 10.5″
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 overflow-x-auto bg-white">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="bg-forest text-white">
                    <th scope="col" className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.14em]">Specification</th>
                    {models.map(({ v }) => (
                      <th key={v.slug} scope="col" className="px-6 py-4">
                        <a href={`#${v.slug}`} className="text-[11px] font-bold uppercase tracking-[0.14em] hover:text-saffron">
                          {v.code.split(" – ")[0]}
                        </a>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {keys.map((k, i) => (
                    <tr key={k} className={`border-t border-forest-950/10 ${i % 2 ? "bg-white" : "bg-mint/60"}`}>
                      <th scope="row" className="px-6 py-3.5 font-normal text-forest-950/60">
                        {k}
                      </th>
                      {models.map(({ v, kv }) => (
                        <td key={v.slug} className="px-6 py-3.5 text-forest-950">
                          {lookup(kv, k) ?? <span className="text-forest-950/35">—</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <EnquiryCta
        title={
          <>
            Need vacuum cleaners <em>in bulk?</em>
          </>
        }
        text="We supply homes, offices and retail partners. Tell us the tank size and quantity and we will send a quote."
      />
    </>
  );
}
