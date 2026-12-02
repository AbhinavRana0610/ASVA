import Link from "next/link";
import { productHref, type Product } from "@/lib/data";
import ZoomImage from "./ZoomImage";
import { Arrow } from "./ui";

// Same card as the homepage "Featured Models" rail.
export default function ProductCard({ product: p, className = "" }: { product: Product; className?: string }) {
  const badge = p.kind === "chimney" ? p.badge : undefined;
  const bullets =
    p.kind === "chimney"
      ? [`${p.specs.suction.toLocaleString("en-IN")} m³/h suction`, `${p.specs.motor} motor · ${p.specs.noise}`, p.specs.control, `Sizes: ${p.specs.sizes}`]
      : [`Tank: ${p.capacities} stainless steel`, ...p.points.filter((x) => /^(Power|Noise|Function)/.test(x))];
  const enquire = `/contact?product=${encodeURIComponent(p.name)}`;

  return (
    <article className={`flex h-full flex-col border border-forest-950/10 bg-white p-4 transition-shadow duration-500 hover:shadow-xl hover:shadow-forest/10 ${className}`}>
      <Link href={productHref(p)} className="relative block aspect-square bg-mint" aria-label={p.name}>
        <ZoomImage src={p.img} alt={p.name} sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-6 mix-blend-multiply" />
        {badge && <span className="absolute top-3 left-3 bg-forest px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{badge}</span>}
      </Link>
      <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-forest/60">{p.code}</p>
      <h3 className="mt-1 text-xl leading-snug text-forest-950">
        <Link href={productHref(p)} className="hover:text-forest">
          {p.name.replace(/^ASVA /, "")}
        </Link>
      </h3>
      <ul className="mt-3 flex-1 space-y-1.5 text-[0.9rem] text-forest-950/70">
        {bullets.map((t) => (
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
        <Link href={enquire} className="group flex items-center justify-between bg-saffron-600 px-3 py-3 text-[11px] font-bold uppercase tracking-[0.08em] text-white hover:bg-[#8a5008]">
          Enquire <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
