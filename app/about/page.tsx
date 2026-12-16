import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { Button, Heading, Icon, PageHero } from "@/components/ui";
import { aboutQuotes, clients, facility, fanair, missionVision } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "ASVA India LLP — premium kitchen chimney manufacturer in Barhi, Sonipat. Our story, mission and manufacturing facility.",
};

// A single client-copy quote, set inline within the section it relates to.
function PullQuote({ children, light = false, className = "" }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <figure className={`flex gap-4 border-l-2 border-saffron pl-5 ${className}`}>
      <span aria-hidden className="font-display text-5xl leading-[0.8] text-saffron">“</span>
      <blockquote className={`font-display text-xl leading-snug italic sm:text-2xl ${light ? "text-white/90" : "text-forest-950"}`}>{children}</blockquote>
    </figure>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        img="/images/banner/Gemini_Generated_Image_8l0lec8l0lec8l0l_clean.png"
        darkOverlay
        tall
        eyebrow="About ASVA India LLP"
        title={
          <>
            Behind your brand. <span className="italic text-saffron">Beside your vision.</span>
          </>
        }
        text="We work with brands, distributors, and retailers to shape kitchen chimney collections made for their own customers, identity, and ambitions."
      />

      {/* Story */}
      <section className="py-[67px] sm:py-[90px]">
        {/* Plant photo left; heading, one-line lead and three short points right.
            On desktop the photo stretches to the text column's height, so both sides start and end together. */}
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          <Reveal variant="clip" className="lg:col-span-6">
            <div className="relative h-full">
              <div className="relative aspect-[4/3] h-full overflow-hidden bg-mint lg:aspect-auto">
                <Image src="/images/company/factory.avif" alt="ASVA manufacturing plant, Barhi, Sonipat" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_40%]" />
              </div>
              <div className="absolute right-0 bottom-0 bg-forest px-6 py-5 text-white sm:px-8 sm:py-6">
                <p className="font-display text-4xl leading-none sm:text-5xl">
                  <Counter to={60000} format />
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/70">sq ft plant · Barhi, Sonipat</p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:self-center">
            <Reveal>
              <Heading eyebrow="Our role" size="sm" title="A considered partner for the range you want to build." />
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-forest-950/70">
                We are a third-party kitchen chimney manufacturer, helping businesses develop product ranges they can bring to market under their own brands.
              </p>
            </Reveal>
            <ul className="mt-10 space-y-5">
              {[
                { icon: "factory", title: "Manufacturing-minded", text: "Build a coherent chimney range around your brand and market." },
                { icon: "shape", title: "Designed to be yours", text: "Explore product details, finishes, branding, and packaging options." },
                { icon: "support", title: "Partner-led approach", text: "Start with your brief and shape the right route forward together." },
              ].map((s, i) => (
                <Reveal as="li" key={s.title} delay={120 + i * 100} variant="right" className="group flex items-center gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-mint text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-white">
                    <Icon name={s.icon} />
                  </span>
                  <div>
                    <h3 className="text-lg text-forest-950">{s.title}</h3>
                    <p className="text-sm text-forest-950/60">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Mission & Vision as "today → tomorrow": one panel, mission on white (left) and vision on deep
          green (right), joined by a saffron arrow on the seam. Key phrases from each statement sit
          below it as tags. On phones the halves simply stack (the arrow is desktop only). */}
      <section className="bg-mint py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="relative grid overflow-hidden shadow-xl ring-1 ring-forest/10 lg:grid-cols-2">
              {missionVision.map((m, i) => {
                const dark = i === 1;
                return (
                  <div key={m.label} className={`flex flex-col p-8 sm:p-12 lg:p-16 ${dark ? "bg-forest-950 text-white lg:pl-20" : "bg-white text-forest-950 lg:pr-20"}`}>
                    <span className={`self-start px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${dark ? "bg-saffron text-forest-950" : "bg-forest text-white"}`}>{m.when}</span>
                    <h2 className="mt-6 font-display text-[2.4rem] leading-[1.1] sm:text-[3rem]">
                      Our <span className={dark ? "text-saffron" : "text-forest"}>{m.word}</span>
                    </h2>
                    <p className={`mt-5 text-lg leading-relaxed text-pretty sm:text-xl ${dark ? "text-white/75" : "text-forest-950/70"}`}>{m.text}</p>
                    <ul className="mt-8 flex flex-wrap gap-2">
                      {m.keys.map((k) => (
                        <li key={k} className={`px-3 py-1.5 text-sm ${dark ? "bg-white/10 text-white/90" : "bg-mint text-forest-900"}`}>
                          {k}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
              {/* The arrow on the seam between the halves. */}
              <span aria-hidden className="absolute top-1/2 left-1/2 hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-saffron text-forest-950 shadow-lg ring-8 ring-white/70 lg:flex">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why: installation photo on the left, heading + feature grid on the right */}
      <section className="py-[86px] sm:py-[115px]">
        {/* Columns stretch to equal height; the photo fills its column and carries the quote.
            On desktop the whole block is drawn at 90% size so it fits on one screen. */}
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:gap-14 lg:[zoom:0.9]">
          <Reveal variant="zoom" className="lg:col-span-6">
            <div className="relative isolate flex aspect-[4/5] h-full flex-col justify-end overflow-hidden rounded-3xl bg-forest-950 p-6 sm:aspect-[4/3] sm:p-8 lg:aspect-auto lg:min-h-[520px]">
              <Image
                src="/images/banner/Gemini_Generated_Image_1bu58n1bu58n1bu5.png"
                alt="ASVA technician installing a black curved-glass kitchen chimney"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="-z-10 object-cover object-[50%_25%]"
              />
              {/* Dark fade at the bottom keeps the quote readable. */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-transparent" />
              <PullQuote light>{aboutQuotes[2]}</PullQuote>
            </div>
          </Reveal>
          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal>
              <Heading eyebrow="What we bring to the table" title="The building blocks of a distinctive range." />
            </Reveal>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {[
                { icon: "factory", title: "Manufacturing capabilities", text: "Discuss the chimney formats, construction choices, and specifications appropriate to your proposed collection." },
                { icon: "shape", title: "Product customization", text: "Explore suitable finishes, design details, and feature options to help define the character of your range." },
                { icon: "shield", title: "Quality assurance", text: "Align on agreed specifications and quality checkpoints as part of a considered production process." },
                { icon: "wave", title: "Scalable planning", text: "Plan a collection with room to develop as product needs and demand change over time." },
                { icon: "download", title: "Packaging support", text: "Consider how protective packaging and customer-facing presentation fit the agreed product direction." },
                { icon: "bolt", title: "Branding support", text: "Discuss appropriate brand applications so the finished range feels connected to your wider identity." },
              ].map((f, i) => (
                <Reveal key={f.title} delay={i * 60}>
                  <div className="flex h-full items-start gap-4 rounded-2xl bg-mint p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest text-saffron">
                      <Icon name={f.icon} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-forest-950">{f.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-forest-950/60">{f.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Factory film: full-width muted loop of the assembly floor */}
      <section className="relative isolate flex min-h-[420px] items-end overflow-hidden bg-forest-950 text-white sm:min-h-[560px]">
        <video
          src="/videos/Factory_workers_assembling_kitch_06f8afbc.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Workers assembling kitchen chimneys on the ASVA factory floor"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        {/* Dark fade at the bottom keeps the caption readable. */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">Made with intention</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] text-balance sm:text-6xl">
              Consistency starts <span className="italic text-saffron">before production.</span>
            </h2>
            <PullQuote light className="mt-8 max-w-2xl">{aboutQuotes[0]}</PullQuote>
          </Reveal>
        </div>
      </section>

      {/* Facility */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Two equal-height columns: details left, stats right (the hero stat stretches to fill).
              The photo row below uses the same two columns and gap, so every edge lines up. */}
          <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-8">
            <Reveal className="flex flex-col justify-center">
              <Heading eyebrow="Manufacturing facility" title={facility.location} />
              <ul className="mt-10 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {facility.capabilities.map((c) => (
                  <li key={c} className="flex items-center gap-3 border-b border-forest-950/10 pb-4 font-medium text-forest-900">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-saffron/20 text-saffron-600">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="flex flex-col gap-3 sm:gap-4">
              {facility.stats.slice(0, 1).map((s) => (
                <div key={s.label} className="flex flex-1 flex-col justify-between gap-8 rounded-3xl bg-forest p-6 text-white sm:p-8">
                  <div>
                    <p className="font-display text-5xl text-saffron sm:text-6xl">
                      <Counter to={s.value} format={s.format} />
                    </p>
                    <p className="mt-2 text-sm text-white/70">{s.label}</p>
                  </div>
                  <PullQuote light>{aboutQuotes[3]}</PullQuote>
                </div>
              ))}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {facility.stats.slice(1).map((s) => (
                  <div key={s.label} className="rounded-3xl bg-mint p-4 sm:p-6">
                    <p className="font-display text-4xl text-forest sm:text-5xl">
                      <Counter to={s.value} format={s.format} />
                    </p>
                    <p className="mt-2 text-xs leading-snug text-forest-950/60 sm:text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:gap-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[16/10]">
                <Image src="/images/company/factory-floor.avif" alt="Manufacturing shop floor with production machinery" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[16/10]">
                <Image src="/images/facility/assembly-line.avif" alt="Chimney assembly line" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FanAir */}
      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="overflow-hidden rounded-sm bg-mint ring-1 ring-forest/10">
              <div className="relative aspect-[16/5] w-full bg-white">
                <Image src="/images/company/fanair-hd.avif" alt="FanAir manufacturing unit" fill sizes="100vw" className="object-cover" />
              </div>
              <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-3">
                <div className="lg:col-span-1">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-forest/60">Group strength</p>
                  <h3 className="mt-3 font-display text-3xl text-forest-950">{fanair.title}</h3>
                  <p className="mt-3 text-forest-950/65">{fanair.text}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
                  {[
                    ["Sales office", fanair.salesOffice],
                    ["Factory", fanair.factory],
                    ["Web", fanair.web],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl bg-white p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-600">{k}</p>
                      <p className="mt-2 text-sm leading-relaxed text-forest-950/75">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clients */}
      <section className="bg-forest-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <Heading light eyebrow="Our clients" title="Behind your brand. Beside your vision." text="We work with brands, distributors, and retailers to shape kitchen chimney collections made for their own customers, identity, and ambitions." />
              <PullQuote light className="mt-8">{aboutQuotes[1]}</PullQuote>
              <div className="mt-10">
                <Button href="/contact">Partner with us</Button>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="relative mx-auto aspect-[950/819] w-full max-w-lg overflow-hidden rounded-sm bg-white p-4">
                <Image src="/images/clients/clients-v2.avif" alt={`Client brands: ${clients.join(", ")}`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-contain p-4" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
