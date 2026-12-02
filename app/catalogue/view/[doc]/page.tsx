import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/ui";
import { catalogueDocs } from "@/lib/data";

const find = (slug: string) => catalogueDocs.find((d) => d.slug === slug);

export function generateStaticParams() {
  return catalogueDocs.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const { doc } = await params;
  const d = find(doc);
  return d ? { title: d.title, description: `${d.title} by ASVA India LLP (${d.meta}).` } : {};
}

// On-site PDF viewer, so visitors always have a way back to the catalogue page.
// params are read inside Suspense so the route's shared App Shell stays URL-independent.
export default function CatalogueViewerPage({ params }: { params: Promise<{ doc: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-svh bg-forest-950" />}>
      <Viewer params={params} />
    </Suspense>
  );
}

async function Viewer({ params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params;
  const d = find(doc);
  if (!d) notFound();
  const other = catalogueDocs.find((x) => x.slug !== d.slug);

  return (
    <section className="flex min-h-svh flex-col bg-forest-950 pt-24 text-white">
      {/* Toolbar */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-3 px-4 py-4 sm:px-6">
        <Link
          href="/catalogue"
          className="group inline-flex items-center gap-2 bg-white/10 px-4 py-2.5 text-[13px] font-bold uppercase tracking-[0.08em] ring-1 ring-white/20 transition-colors hover:bg-white/20"
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden>
            <path d="M16 10H4m0 0 5-5m-5 5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to catalogue
        </Link>

        <div className="min-w-0 flex-1 px-1">
          <h1 className="truncate font-display text-xl leading-tight sm:text-2xl">{d.title}</h1>
          <p className="text-xs text-white/55">{d.meta}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {other && (
            <Link href={`/catalogue/view/${other.slug}`} className="hidden px-4 py-2.5 text-[13px] font-bold uppercase tracking-[0.08em] text-white/70 transition-colors hover:text-white md:inline-flex">
              {other.title}
            </Link>
          )}
          <a
            href={d.file}
            download
            className="inline-flex items-center gap-2 bg-saffron px-4 py-2.5 text-[13px] font-bold uppercase tracking-[0.08em] text-forest-950 transition-colors hover:bg-saffron-600 hover:text-white"
          >
            <Icon name="download" className="h-4 w-4" />
            Download
          </a>
        </div>
      </div>

      {/* PDF. Browsers that can't show PDFs inline (most phones) get the fallback buttons instead. */}
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 pb-6 sm:px-6">
        <object data={`${d.file}#view=FitH`} type="application/pdf" aria-label={d.title} className="h-[calc(100svh-12rem)] min-h-[480px] w-full bg-white">
          <div className="flex h-full min-h-[480px] flex-col items-center justify-center gap-4 bg-white/5 p-8 text-center ring-1 ring-white/10">
            <p className="max-w-sm text-white/75">This device can&apos;t show the PDF here. Open it in your PDF viewer or download it.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <a href={d.file} className="bg-white/10 px-4 py-2.5 text-[13px] font-bold uppercase tracking-[0.08em] ring-1 ring-white/20 hover:bg-white/20">
                Open PDF
              </a>
              <a href={d.file} download className="bg-saffron px-4 py-2.5 text-[13px] font-bold uppercase tracking-[0.08em] text-forest-950">
                Download
              </a>
            </div>
          </div>
        </object>
      </div>
    </section>
  );
}
