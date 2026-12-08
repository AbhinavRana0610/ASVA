import Image from "next/image";
import Link from "next/link";
import { company, nav, series, seriesHref } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="text-white">
      {/* White-labelling / manufacturing call-out, shown above the footer on every page */}
      <section className="promo-band relative overflow-hidden text-forest-950">
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-4 px-4 py-7 sm:px-6 sm:py-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
              </span>
              For brands &amp; businesses
            </p>
            <h2 className="mt-2 font-display text-2xl leading-tight text-balance sm:text-3xl">
              Contact for <em className="not-italic text-forest">White Labelling</em> and <em className="not-italic text-forest">Manufacturing</em>
            </h2>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-3 bg-forest-950 px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-xl shadow-forest-950/25 transition-colors hover:bg-forest"
          >
            Enquire now
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden>
              <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Main footer */}
      <section className="bg-forest-950">
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-10 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Image src="/images/brand/logo-white.avif" alt="ASVA" width={464} height={136} className="h-9 w-auto" />
              <p className="mt-8 font-display text-3xl leading-tight text-white/75 sm:text-4xl">
                Elevating every
                <br />
                <em className="text-white">kitchen experience</em>
              </p>
              <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 text-sm">
                {company.phones.map((p, i) => (
                  <div key={p}>
                    <dt className="text-white/50">{i === 0 ? "Sales & enquiry" : "Alternate number"}</dt>
                    <dd className="mt-2">
                      <a href={`tel:${p.replace(/\s/g, "")}`} className="text-base tracking-wide text-white hover:text-saffron">
                        {p}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <ul className="space-y-4 lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-8">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="accent text-xl text-white/85 transition hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="space-y-4 lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-8">
              {series.map((s) => (
                <li key={s.id}>
                  <Link href={seriesHref(s.id)} className="accent text-xl text-white/85 transition hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="text-sm leading-relaxed text-white/60 lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">Factory</p>
              <ul className="mt-4 space-y-4">
                <li className="flex gap-3">
                  {/* Map pin */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden>
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  <span>
                    <span className="sr-only">Address: </span>
                    {company.name}
                    <br />
                    {company.address.join(", ")}
                  </span>
                </li>
                <li>
                  <a href={`https://${company.website}`} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-white/80 transition-colors hover:text-saffron">
                    {/* Globe */}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden>
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                    </svg>
                    <span>
                      <span className="sr-only">Website: </span>
                      {company.website}
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${company.email}`} className="flex gap-3 text-white/80 transition-colors hover:text-saffron">
                    {/* Envelope */}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden>
                      <rect x="3" y="5" width="18" height="14" rx="1.5" />
                      <path d="m3.5 6 8.5 7 8.5-7" />
                    </svg>
                    <span className="break-all">
                      <span className="sr-only">Email: </span>
                      {company.email}
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/45 sm:flex-row sm:justify-between">
            <p>© {company.name}. All rights reserved.</p>
            <p>Manufactured in Barhi, Sonipat · Haryana, India</p>
          </div>
        </div>
      </section>
    </footer>
  );
}
