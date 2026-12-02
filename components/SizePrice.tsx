"use client";

import { useState } from "react";
import { formatUSD } from "@/lib/data";

const SIZES = ["60 cm", "75 cm", "90 cm"];

export default function SizePrice({ prices }: { prices: (number | null)[] }) {
  const available = SIZES.map((s, i) => ({ s, p: prices[i] })).filter((x): x is { s: string; p: number } => x.p !== null);
  const [idx, setIdx] = useState(0);

  return (
    <div className="bg-mint p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">{available.length ? "Choose size" : "Price"}</p>
      {available.length === 0 ? (
        <p className="mt-2 text-3xl text-forest-950">On request</p>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {available.map((x, i) => (
              <button
                key={x.s}
                type="button"
                onClick={() => setIdx(i)}
                aria-pressed={i === idx}
                className={`px-3 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] transition-colors ${
                  i === idx ? "bg-forest text-white" : "bg-white text-forest-950 hover:bg-mint-200"
                }`}
              >
                {x.s}
              </button>
            ))}
          </div>
          <div className="mt-6 flex items-end gap-2">
            <span className="text-5xl leading-none text-forest-950">{formatUSD(available[idx].p)}</span>
            <span className="mb-1 text-sm text-forest-950/55">USD · as per price list</span>
          </div>
        </>
      )}
    </div>
  );
}
