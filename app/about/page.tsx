import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { Button, Heading, Icon, PageHero } from "@/components/ui";
import { aboutQuotes, clients, company, facility, fanair, features, mission } from "@/lib/data";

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
        eyebrow="About ASVA India LLP"
        title={
          <>
            Elevating every <span className="italic text-saffron">kitchen</span> experience.
          </>
        }
        text={company.intro}
      />

      {/* Story */}
      <section className="py-24 sm:py-32">
        {/* Plant photo left; heading, one-line lead and three short points right */}
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <Reveal variant="clip" className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden bg-mint">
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

          <div className="lg:col-span-6">
            <Reveal>
              <Heading eyebrow="Who we are" title="A manufacturer of premium kitchen appliances." />
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-forest-950/70">
                We design and build kitchen chimneys for strong smoke extraction, cleaner air and easier cooking.
              </p>
            </Reveal>
            <ul className="mt-10 space-y-5">
              {[
                { icon: "wind", title: "Engineered for performance", text: "Strong suction, low noise, energy-efficient motors." },
                { icon: "factory", title: "A chimney for every kitchen", text: "From sleek designer hoods to heavy-duty models." },
                { icon: "shield", title: "Cleaner, healthier homes", text: "Fresher air and more comfortable kitchens." },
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

      {/* Mission */}
      <section className="relative isolate overflow-hidden bg-forest py-[66px] text-white sm:py-[94px]">
        <Image src="/images/company/hood-assembly-line.avif" alt="" fill sizes="100vw" className="-z-10 object-cover" />
        {/* Green tint keeps the white text readable over the photo. */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/90 via-forest/85 to-forest/70" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-6xl leading-[0.95] sm:text-7xl">
              Our
              <br />
              <span className="italic text-saffron">Mission</span>
            </h2>
          </Reveal>
          <ol className="divide-y divide-white/15 border-y border-white/15 lg:col-span-8">
            {mission.map((m, i) => (
              <Reveal as="li" key={m} delay={i * 70} className="group flex items-center gap-6 py-6">
                <span className="w-12 shrink-0 font-display text-3xl text-saffron">0{i + 1}</span>
                <span className="font-display text-2xl transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">{m}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Why: installation photo on the left, heading + feature grid on the right */}
      <section className="py-24 sm:py-32">
        {/* Columns stretch to equal height; the photo fills its column and carries the quote. */}
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:gap-14">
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
              <Heading eyebrow="Why choose ASVA kitchen chimneys" title="Built with precision. Backed by service." />
            </Reveal>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {features.map((f, i) => (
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
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">Inside our factory</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] text-balance sm:text-6xl">
              Every chimney, built <span className="italic text-saffron">with care</span> in Barhi, Sonipat.
            </h2>
            <PullQuote light className="mt-8 max-w-2xl">{aboutQuotes[0]}</PullQuote>
          </Reveal>
        </div>
      </section>

      {/* Facility */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Two equal-height columns: details left, stats right (the hero stat stretches to fill). */}
          <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-12">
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
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:col-span-2 md:aspect-auto">
                <Image src="/images/company/factory-floor.avif" alt="Manufacturing shop floor with production machinery" fill sizes="(min-width:768px) 66vw, 100vw" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-3xl">
                <Image src="/images/facility/assembly-line.avif" alt="Chimney assembly line" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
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
                <Image src="/images/company/fanair.avif" alt="FanAir manufacturing unit" fill sizes="100vw" className="object-cover" />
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
              <Heading light eyebrow="Our clients" title="Trusted by India's leading appliance brands." text={`We manufacture for leading appliance brands in India: ${clients.join(", ")}.`} />
              <PullQuote light className="mt-8">{aboutQuotes[1]}</PullQuote>
              <div className="mt-10">
                <Button href="/contact">Partner with us</Button>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="relative mx-auto aspect-[950/819] w-full max-w-lg overflow-hidden rounded-sm bg-white p-4">
                <Image src="/images/clients/clients.avif" alt={`Client brands: ${clients.join(", ")}`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-contain p-4" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
