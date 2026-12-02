"use client";

import Image from "next/image";
import { useState } from "react";
import ZoomImage from "./ZoomImage";

// Main product image with hover zoom; thumbnails switch it when there is more than one photo.
export default function ProductGallery({ images, alt, badge }: { images: string[]; alt: string; badge?: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative aspect-[4/3] bg-white">
        <ZoomImage key={images[active]} src={images[active]} alt={alt} sizes="(min-width:1024px) 60vw, 100vw" className="object-contain p-8 sm:p-12" />
        {badge && <span className="absolute top-4 left-4 bg-forest px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{badge}</span>}
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={i === active}
              className={`relative aspect-square bg-white transition ${i === active ? "ring-2 ring-saffron" : "opacity-60 hover:opacity-100"}`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-contain p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
