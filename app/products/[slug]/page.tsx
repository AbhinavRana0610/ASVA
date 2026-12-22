import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import EnquiryCta from "@/components/EnquiryCta";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import ProductHero, { type Crumb } from "@/components/ProductHero";
import ProductRail from "@/components/ProductRail";
import Reveal from "@/components/Reveal";
import SizePrice from "@/components/SizePrice";
import SpecTable from "@/components/SpecTable";
import { Button, Icon } from "@/components/ui";
import { chimneys, company, getProduct, getSeries, productHref, productQuotes, productSpecs, seriesBanner, seriesBannerPosition, seriesHref } from "@/lib/data";

export function generateStaticParams() {
  return chimneys.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: `${p.name} (${p.code}): ${getSeries(p.series).name} by ASVA India LLP.` };
}

// params are read inside Suspense so the route's shared App Shell stays URL-independent.
export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[80svh] bg-forest-950" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  // Vacuum models live together on the vacuum cleaners page; keep old links working.
  if (p.kind === "vacuum") permanentRedirect(productHref(p));
  const s = getSeries(p.series);
  const related = chimneys.filter((x) => x.series === p.series && x.slug !== p.slug);
  const images = [p.img, ...(p.gallery ?? [])];
  const enquire = `/contact?product=${encodeURIComponent(p.name)}`;

  const crumbs: Crumb[] = [
    { label: "Our Products", href: "/products" },
    { label: "Kitchen Chimneys", href: "/products/kitchen-chimneys" },
    { label: s.name, href: seriesHref(s.id) },
    { label: p.name.replace(/^ASVA /, "") },
  ];

  const facts: [string, string][] = [
    [`${p.specs.suction.toLocaleString("en-IN")} m³/h`, "Suction"],
    [p.specs.motor, "Motor"],
    [p.specs.noise, "Noise level"],
    [p.specs.control, "Control"],
  ];

  const name = p.name.replace(/^ASVA /, "");
  const [main, ...rest] = name.split(" — ");
  const accent = rest.length ? rest.join(" ") : p.display !== "—" ? p.display : "";

  return (
    <>
      <ProductHero img={seriesBanner[s.id]} position={seriesBannerPosition[s.id]} title={main} accent={accent} crumbs={crumbs} />

      {/* ------------------------------------------------ PRODUCT DETAILS */}
      <section className="bg-forest-950 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="zoom" className="lg:col-span-7">
              <ProductGallery images={images} alt={p.name} badge={p.badge} />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5 lg:pt-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
                {s.name} · {p.code}
              </p>
              <h2 className="mt-4 font-display text-[2.6rem] leading-[1.05] sm:text-6xl">
                {main}
                {accent && (
                  <>
                    <br />
                    <em className="text-saffron">{accent}</em>
                  </>
                )}
              </h2>
              {productQuotes[p.slug] && (
                <blockquote className="mt-6 border-l-2 border-saffron pl-5 font-display text-xl leading-snug text-white/90 italic sm:text-2xl">
                  “{productQuotes[p.slug]}”
                </blockquote>
              )}
              <p className="mt-6 text-lg leading-relaxed text-white/75">
                {`${p.specs.finish}, ${p.specs.material} body with ${p.specs.blower.toLowerCase()}, ${p.specs.filter} filter and ${p.specs.led} lighting. Available in ${p.specs.sizes}.`}
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-px bg-white/10">
                {facts.map(([v, l]) => (
                  <div key={l} className="bg-forest-950 py-4 pr-4">
                    <dt className="text-xl text-white sm:text-2xl">{v}</dt>
                    <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-white/50">{l}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href={enquire} variant="tan">
                  Enquire now
                </Button>
                <Button href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in ${p.name} (${p.code}).`)}`} variant="ghost" external>
                  WhatsApp
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ SPECS + SIZES */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
              Technical <em className="text-forest">specification</em>
            </h2>
            <p className="mt-4 text-forest-950/60">As listed in the ASVA product catalogue.</p>
            <div className="mt-10">
              <SpecTable rows={productSpecs(p)} />
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <div className="space-y-3 lg:sticky lg:top-28">
              <Reveal delay={100}>
                <SizePrice sizes={p.specs.sizes} enquire={enquire} />
              </Reveal>
              <Reveal delay={180}>
                <div className="bg-forest p-6 text-white sm:p-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">Made in Sonipat</p>
                  <p className="mt-3 text-2xl leading-snug">
                    Let&apos;s talk about the range <em className="text-saffron">you have in mind.</em>
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-white/75">
                    {["Manufactured at our 1,00,000 sq ft plant", `Available in ${p.specs.sizes}`, "Reliable after-sales support"].map((t) => (
                      <li key={t} className="flex gap-3">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button href={enquire} variant="tan" className="w-full sm:w-auto">
                      Get a quote
                    </Button>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={240}>
                <Link href="/catalogue" className="group flex items-center justify-between gap-4 border border-forest-950/10 bg-white p-6 transition-colors hover:bg-mint">
                  <span className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center bg-mint text-forest transition-colors group-hover:bg-forest group-hover:text-white">
                      <Icon name="download" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-forest-950">Download catalogue</span>
                      <span className="block text-sm text-forest-950/55">All models & specifications (PDF)</span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ RELATED */}
      {related.length > 0 && (
        <section className="bg-mint py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <ProductRail
              heading={
                <h2 className="font-display text-[2.2rem] leading-tight text-forest-950 sm:text-[3rem]">
                  More from the <em className="text-forest">{s.name}</em>
                </h2>
              }
            >
              {related.map((r) => (
                <div key={r.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc(25%-12px)]">
                  <ProductCard product={r} />
                </div>
              ))}
            </ProductRail>
          </div>
        </section>
      )}

      <EnquiryCta
        title={
          <>
            Interested in the <em>{p.name.replace(/^ASVA /, "")}?</em>
          </>
        }
        text="Send us the size and quantity you need. We will confirm price, availability and delivery."
        product={p.name}
      />
    </>
  );
}
