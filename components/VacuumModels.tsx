"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import SpecTable from "./SpecTable";
import ZoomImage from "./ZoomImage";
import { Button, Icon } from "./ui";

export type VacuumModel = {
  slug: string;
  name: string;
  code: string;
  tank: string; // e.g. 'Tank 12"'
  display: string;
  capacities: string[];
  img: string;
  banner: string;
  bannerPosition: string;
  specs: [string, string][];
};

const highlights = ["Power", "Airflow", "Noise", "Hose"];

// Both vacuum models on one page: tabs switch the model, and the URL hash
// (#vacuum-tank-12 / #vacuum-tank-10-5) picks the tab so old links still land on the right one.
export default function VacuumModels({ models, whatsapp }: { models: VacuumModel[]; whatsapp: string }) {
  const [active, setActive] = useState(models[0].slug);
  const [view, setView] = useState<"product" | "lifestyle">("product");

  useEffect(() => {
    const sync = () => {
      const slug = window.location.hash.slice(1);
      if (models.some((m) => m.slug === slug)) {
        setActive(slug);
        setView("product");
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [models]);

  const select = (slug: string) => {
    setActive(slug);
    setView("product");
    history.replaceState(null, "", `#${slug}`);
  };

  const m = models.find((x) => x.slug === active) ?? models[0];
  const spec = (k: string) => m.specs.find(([x]) => x === k)?.[1] ?? "—";
  const enquire = `/contact?product=${encodeURIComponent(m.name)}`;

  return (
    <section className="relative scroll-mt-20" aria-label="Vacuum cleaner models">
      {/* Hash targets for both models, so /products/vacuum-cleaners#<slug> scrolls here. */}
      {models.map((x) => (
        <span key={x.slug} id={x.slug} className="absolute top-0 scroll-mt-20" aria-hidden />
      ))}

      {/* ------------------------------------------------ MODEL TABS + DETAILS */}
      <div className="bg-forest-950 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-[2.2rem] leading-tight sm:text-[3rem]">
              Choose your <em className="text-saffron">tank size</em>
            </h2>
            <p className="max-w-sm text-sm text-white/55">Same wet & dry performance in two body sizes. Pick the one that suits your space.</p>
          </div>

          <div role="tablist" aria-label="Tank size" className="mt-10 grid gap-3 sm:grid-cols-2">
            {models.map((x) => {
              const on = x.slug === m.slug;
              return (
                <button
                  key={x.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="vacuum-panel"
                  onClick={() => select(x.slug)}
                  className={`group flex items-center gap-5 p-4 text-left transition-colors sm:p-5 ${on ? "bg-white text-forest-950" : "bg-white/5 text-white ring-1 ring-white/15 hover:bg-white/10"}`}
                >
                  <span className={`relative h-20 w-20 shrink-0 ${on ? "bg-mint" : "bg-white"}`}>
                    <Image src={x.img} alt="" fill sizes="80px" className="object-contain p-2 mix-blend-multiply" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[11px] font-bold uppercase tracking-[0.18em] ${on ? "text-forest" : "text-saffron"}`}>{x.code}</span>
                    <span className="mt-1 block font-display text-2xl leading-tight sm:text-3xl">
                      Wet & Dry <em className={on ? "text-forest" : "text-saffron"}>{x.tank}</em>
                    </span>
                    <span className={`mt-1 block text-sm ${on ? "text-forest-950/60" : "text-white/55"}`}>{x.display} stainless steel tanks</span>
                  </span>
                  <span className={`hidden h-3 w-3 shrink-0 rounded-full sm:block ${on ? "bg-saffron" : "ring-1 ring-white/40"}`} aria-hidden />
                </button>
              );
            })}
          </div>

          <div id="vacuum-panel" role="tabpanel" key={m.slug} className="mt-12 grid animate-[fadeUp_0.5s_ease-out_both] items-start gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Media: product cut-out or lifestyle photo */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                {view === "product" ? (
                  <ZoomImage key={m.img} src={m.img} alt={m.name} sizes="(min-width:1024px) 60vw, 100vw" className="object-contain p-8 sm:p-12" />
                ) : (
                  <Image key={m.banner} src={m.banner} alt={`${m.name} in use`} fill sizes="(min-width:1024px) 60vw, 100vw" className={`object-cover ${m.bannerPosition}`} />
                )}
                <span className="absolute top-4 left-4 bg-forest px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{m.display}</span>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
                {(["product", "lifestyle"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setView(v)}
                    aria-label={v === "product" ? "Show product photo" : "Show photo in use"}
                    aria-pressed={view === v}
                    className={`relative aspect-square overflow-hidden bg-white transition ${view === v ? "ring-2 ring-saffron" : "opacity-60 hover:opacity-100"}`}
                  >
                    {v === "product" ? (
                      <Image src={m.img} alt="" fill sizes="120px" className="object-contain p-2" />
                    ) : (
                      <Image src={m.banner} alt="" fill sizes="120px" className={`object-cover ${m.bannerPosition}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">Vacuum Cleaners · {m.code}</p>
              <h3 className="mt-4 font-display text-[2.6rem] leading-[1.05] sm:text-6xl">
                Wet & Dry
                <br />
                <em className="text-saffron">{m.tank}</em>
              </h3>

              <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">Tank capacities</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {m.capacities.map((c) => (
                  <li key={c} className="bg-saffron px-3 py-1.5 text-sm font-bold text-forest-950">
                    {c}
                  </li>
                ))}
              </ul>

              <dl className="mt-8 grid grid-cols-2 gap-px bg-white/10">
                {highlights.map((k) => (
                  <div key={k} className="bg-forest-950 py-4 pr-4">
                    <dt className="text-xl text-white sm:text-2xl">{spec(k)}</dt>
                    <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-white/50">{k}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 flex flex-wrap gap-3">
                <Button href={enquire} variant="tan">
                  Enquire now
                </Button>
                <Button href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in ${m.name} (${m.code}).`)}`} variant="ghost" external>
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------ SPECS + BULK */}
      <div className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <div key={m.slug} className="animate-[fadeUp_0.5s_ease-out_both] lg:col-span-7">
            <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              {m.tank} <em className="text-forest">specification</em>
            </h2>
            <p className="mt-4 text-forest-950/60">As listed in the ASVA product catalogue.</p>
            <div className="mt-10">
              <SpecTable rows={m.specs} />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-3 lg:sticky lg:top-28">
              <div className="bg-forest p-6 text-white sm:p-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">Made in Sonipat</p>
                <p className="mt-3 text-2xl leading-snug">
                  Bulk orders, OEM & <em className="text-saffron">dealer enquiries</em>
                </p>
                <ul className="mt-5 space-y-2 text-sm text-white/75">
                  {["Manufactured at our 60,000 sq ft plant", `Tank sizes: ${m.capacities.join(", ")}`, "Reliable after-sales support"].map((t) => (
                    <li key={t} className="flex gap-3">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href={enquire} variant="tan" className="w-full sm:w-auto">
                    Get a quote
                  </Button>
                </div>
              </div>
              <Link href="/catalogue" className="group flex items-center gap-4 border border-forest-950/10 bg-white p-6 transition-colors hover:bg-mint">
                <span className="flex h-11 w-11 items-center justify-center bg-mint text-forest transition-colors group-hover:bg-forest group-hover:text-white">
                  <Icon name="download" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-forest-950">Download catalogue</span>
                  <span className="block text-sm text-forest-950/55">All models & specifications (PDF)</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
