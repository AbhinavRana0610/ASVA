import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EnquiryCta from "@/components/EnquiryCta";
import ProductHero, { PageIntro } from "@/components/ProductHero";
import Reveal from "@/components/Reveal";
import ZoomImage from "@/components/ZoomImage";
import { Arrow } from "@/components/ui";
import { chimneyIntro, chimneys, chimneySeries, newLaunches, seriesHref, seriesStats, whyChoose } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kitchen Chimneys",
  description: "ASVA kitchen chimneys: Curve, T-Type, Pyramid, Ductless and BLDC Motor series in 60, 75 and 90 cm, manufactured in Sonipat, Haryana.",
};

// Bento order: flagship BLDC first and wide.
const order = ["bldc", "curve", "t-type", "pyramid", "ductless"] as const;

export default function KitchenChimneysPage() {
  const all = order.map((id) => ({ s: chimneySeries.find((x) => x.id === id)!, st: seriesStats(id) }));
  const maxSuction = Math.max(...all.map((x) => x.st.maxSuction));

  return (
    <>
      <ProductHero
        img="/images/banner/banner-3-wifi-touch-chimney.avif"
        title="Kitchen"
        accent="Chimneys"
        crumbs={[{ label: "Our Products", href: "/products" }, { label: "Kitchen Chimneys" }]}
      />

      <PageIntro
        text={chimneyIntro}
        stats={[
            { v: String(chimneys.length), l: "Chimney models" },
            { v: String(chimneySeries.length), l: "Design series" },
            { v: maxSuction.toLocaleString("en-IN"), l: "m³/h max suction" },
            { v: "60–90", l: "cm sizes available" },
          ]}
      />

      {/* ------------------------------------------------ SERIES */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
          <Reveal>
            <h2 className="max-w-3xl font-display text-[2.4rem] leading-[1.1] text-forest-950 sm:text-[3.4rem]">
              Five series, <em className="text-forest">one standard of build</em>
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-forest-950/65">
              Every series shares a 0.5 mm GPSP body with black powder coating. Open one to see each model, its full specification and the sizes it comes in: 60, 75 and 90 cm.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {all.map(({ s, st }, i) => {
              const wide = i === 0;
              return (
                <Reveal key={s.id} delay={(i % 3) * 120} variant="clip" className={wide ? "md:col-span-2" : ""}>
                  <Link href={seriesHref(s.id)} className={`group relative flex h-full flex-col overflow-hidden bg-mint min-h-[420px]`}>
                    <div className="relative flex-1">
                      <Image src={s.cover} alt={s.name} fill sizes={wide ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, 100vw"} className="object-contain p-8 mix-blend-multiply transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute top-4 left-4 bg-forest px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{s.code}</span>
                      {wide && <span className="absolute top-4 right-4 bg-saffron px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-forest-950">Up to {st.maxSuction.toLocaleString("en-IN")} m³/h</span>}
                    </div>
                    <div className="flex items-end justify-between gap-4 p-6 sm:p-8">
                      <div>
                        <p className="font-display text-3xl leading-tight text-forest-950 sm:text-4xl">
                          {s.name.replace(/ Series$| Motor Series$/, "")}
                          <br />
                          <em className="text-forest">Series</em>
                        </p>
                        <p className="mt-2 text-sm text-forest-950/60">
                          {st.count} {st.count === 1 ? "model" : "models"} · {st.suction} · {st.noise}
                        </p>
                      </div>
                      <Arrow className="h-6 w-6 shrink-0 text-forest transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ WHY CHOOSE (catalogue p.2) */}
      <section className="grid lg:grid-cols-2">
        <Reveal variant="unveil" className="relative min-h-[360px] overflow-hidden bg-forest-950 lg:min-h-[620px]">
          <Image src="/images/banner/banner-1-curve-glass-chimney.avif" alt="ASVA curved-glass chimney in a modern kitchen" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent" />
          <div className="unveil-text absolute right-0 bottom-0 left-0 px-4 pb-10 sm:px-12 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">ASVA India LLP</p>
            <h2 className="mt-3 font-display text-[2.4rem] leading-[1.05] text-white sm:text-[3.4rem]">
              Why choose <em className="text-saffron">ASVA chimneys?</em>
            </h2>
          </div>
        </Reveal>
        <div className="bg-white px-4 py-16 sm:px-12 sm:py-20 lg:py-14 lg:pr-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          <Reveal>
            <p className="max-w-lg leading-relaxed text-forest-950/70">
              Our kitchen chimneys are designed to combine powerful suction performance, energy efficiency, low-noise operation and contemporary aesthetics.
            </p>
          </Reveal>
          <ol className="mt-8 space-y-2.5">
            {whyChoose.map((w, i) => (
              <Reveal key={w} as="li" delay={i * 70} variant="right">
                <div className="group flex items-center gap-5 bg-forest px-5 py-3.5 text-white transition-colors duration-300 hover:bg-forest-700">
                  <span className="w-8 shrink-0 text-lg font-bold text-saffron">0{i + 1}</span>
                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">{w}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------ COMPARE */}
      <section className="bg-mint py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              Compare the <em className="text-forest">series</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 overflow-x-auto bg-white">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead>
                  <tr className="bg-forest text-[11px] uppercase tracking-[0.14em] text-white">
                    {["Series", "Models", "Suction", "Motor", "Noise", "Control", "Price"].map((h) => (
                      <th key={h} scope="col" className="px-5 py-4 font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {all.map(({ s, st }) => (
                    <tr key={s.id} className="border-t border-forest-950/10 transition-colors hover:bg-mint">
                      <td className="px-5 py-4">
                        <Link href={seriesHref(s.id)} className="group flex items-center gap-3">
                          <span className="relative h-12 w-12 shrink-0 bg-mint">
                            <Image src={s.cover} alt="" fill sizes="48px" className="object-contain p-1 mix-blend-multiply" />
                          </span>
                          <span className="text-base text-forest-950 group-hover:text-forest">{s.name}</span>
                        </Link>
                      </td>
                      <td className="px-5 py-4 text-forest-950/75">{st.count}</td>
                      <td className="px-5 py-4 text-forest-950/75">{st.suction}</td>
                      <td className="px-5 py-4 text-forest-950/75">{st.motors}</td>
                      <td className="px-5 py-4 text-forest-950/75">{st.noise}</td>
                      <td className="px-5 py-4 text-forest-950/75">{st.controls.join(", ")}</td>
                      <td className="px-5 py-4">
                        <Link href="/contact" className="font-bold whitespace-nowrap text-forest hover:underline">
                          On request
                        </Link>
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

      {/* ------------------------------------------------ NEW LAUNCHES (catalogue p.6) */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              Our newly launched <em className="text-forest">chimneys</em>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {newLaunches.map((n, i) => (
              <Reveal key={n.name} delay={i * 100} variant="zoom" className={i % 2 === 1 ? "lg:translate-y-10" : ""}>
                <div className="h-full border border-forest-950/10 bg-white">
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

      <EnquiryCta
        title={
          <>
            Not sure which chimney <em>to pick?</em>
          </>
        }
        text="Tell us your kitchen size and how you cook. Our team will suggest the right series, size and suction."
      />
    </>
  );
}
