import { Button } from "./ui";

// Sizes and a price-on-request note in place of a listed price.
export default function SizePrice({ sizes, enquire }: { sizes: string; enquire: string }) {
  const list = sizes.split(",").map((s) => s.trim().replace(/\s*cm$/i, "") + " cm");

  return (
    <div className="bg-mint p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">Sizes available</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {list.map((s) => (
          <span key={s} className="bg-white px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-forest-950">
            {s}
          </span>
        ))}
      </div>
      <p className="mt-6 text-3xl leading-tight text-forest-950">Price on request</p>
      <p className="mt-2 text-sm text-forest-950/60">Share your size and quantity and we will send you our best price.</p>
      <Button href={enquire} variant="tan" className="mt-5 w-full sm:w-auto">
        Get best price
      </Button>
    </div>
  );
}
