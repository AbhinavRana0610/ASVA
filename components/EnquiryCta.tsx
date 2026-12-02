import Image from "next/image";
import type { ReactNode } from "react";
import { company } from "@/lib/data";
import Reveal from "./Reveal";
import { Button } from "./ui";

// Closing call-to-action for the product pages: parallax shop-floor photo, as on the homepage.
export default function EnquiryCta({ title, text, product }: { title: ReactNode; text: string; product?: string }) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src="/images/company/factory-floor.avif" alt="" fill sizes="100vw" className="parallax-img -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 className="font-display text-[2.4rem] leading-[1.1] text-white text-balance sm:text-[3.2rem] [&_em]:text-saffron">{title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">{text}</p>
        </Reveal>
        <Reveal delay={150} className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Button href={product ? `/contact?product=${encodeURIComponent(product)}` : "/contact"}>Get a quote</Button>
          <Button href={`https://wa.me/${company.whatsapp}`} variant="tan" external>
            WhatsApp us
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
