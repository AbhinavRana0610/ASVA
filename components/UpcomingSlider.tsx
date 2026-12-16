"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import TiltCard from "./TiltCard";

export type UpcomingItem = {
  name: string;
  img: string;
  text?: string;
  /** "contain": cut-out product shot on white, shown whole. "poster": a photo whose shape doesn't
   *  match the card, shown whole between the badge and the name, with a blurred, enlarged copy of
   *  itself filling the rest of the card. Default "cover" fills the card and may crop. */
  fit?: "cover" | "contain" | "poster";
};

const CARD_BG = { cover: "bg-mint", contain: "bg-white", poster: "bg-forest-950" };
const IMG_FIT = { cover: "object-cover", contain: "object-contain px-8 pt-16 pb-32", poster: "object-contain pt-[52px] pb-[76px]" };

// Seconds each card takes to travel one card-width while gliding on its own.
const SECONDS_PER_CARD = 8.5;
// How quickly a flick slows down after release: the share of speed kept after one second.
const FLICK_KEEP_PER_SECOND = 0.04;

// A full-width row of "coming soon" cards (4 across on desktop, 2 on tablet, 1 and a bit on phones)
// that glides left continuously, forever, and can be grabbed and dragged either way with a mouse or
// a finger; a flick carries on and slows down, then the glide resumes.
// The list is drawn twice and the position wraps by exactly one copy, so the loop has no seam.
// Card widths use container units (cqw) because the track itself is as wide as all its cards.
// The glide stops while the mouse is over the row, and the button stops it for good (WCAG 2.2.2).
// With reduced motion it never glides on its own, but can still be dragged.
export default function UpcomingSlider({ items }: { items: UpcomingItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const s = useRef({ x: 0, v: 0, hover: false, stopped: false, drag: null as null | { id: number; startX: number; startOffset: number; lastX: number; lastT: number; moved: number } });

  useEffect(() => {
    s.current.stopped = stopped;
  }, [stopped]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const el = track.current;
      const st = s.current;
      const copy = el ? el.scrollWidth / 2 : 0;
      if (el && copy > 0) {
        if (!st.drag) {
          if (Math.abs(st.v) > 5) {
            st.x += st.v * dt;
            st.v *= Math.pow(FLICK_KEEP_PER_SECOND, dt);
          } else {
            st.v = 0;
            if (!st.hover && !st.stopped && !reduced.matches && !document.hidden) st.x -= (copy / items.length / SECONDS_PER_CARD) * dt;
          }
        }
        // Keep the position within one copy's width, so the loop never runs out.
        st.x = (st.x % copy) - (st.x % copy > 0 ? copy : 0);
        el.style.transform = `translate3d(${st.x}px,0,0)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [items.length]);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const st = s.current;
    st.v = 0;
    st.drag = { id: e.pointerId, startX: e.clientX, startOffset: st.x, lastX: e.clientX, lastT: e.timeStamp, moved: 0 };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = s.current.drag;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    // Only take over once it is clearly a drag, so a plain click or tap still works.
    if (d.moved < 4 && Math.abs(dx) >= 4) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved < 4) return;
    const dt = Math.max(e.timeStamp - d.lastT, 1) / 1000;
    s.current.v = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    s.current.x = d.startOffset + dx;
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.drag || st.drag.id !== e.pointerId) return;
    // A pause before letting go means no flick.
    if (e.timeStamp - st.drag.lastT > 80) st.v = 0;
    st.drag = null;
    setDragging(false);
  };

  return (
    <div role="region" aria-label="Upcoming products">
      <div
        className={`@container touch-pan-y overflow-hidden select-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") s.current.hover = true;
        }}
        onPointerLeave={() => {
          s.current.hover = false;
        }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onDragStart={(e) => e.preventDefault()}
      >
        <div ref={track} className="flex w-max will-change-transform">
          {[0, 1].flatMap((copy) =>
            items.map((u) => (
              <div
                key={`${copy}-${u.name}`}
                // The second copy only exists to close the loop; screen readers hear each product once.
                aria-hidden={copy === 1}
                className="mr-3 w-[82cqw] shrink-0 sm:w-[calc((100cqw-12px)/2)] lg:w-[calc((100cqw-36px)/4)]"
              >
                <TiltCard className={`group aspect-[4/5] overflow-hidden ${CARD_BG[u.fit ?? "cover"]}`}>
                  {u.fit === "poster" && (
                    <Image src={u.img} alt="" fill draggable={false} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 82vw" className="scale-110 object-cover blur-2xl brightness-75" />
                  )}
                  <Image
                    src={u.img}
                    alt={copy === 0 ? u.name : ""}
                    fill
                    draggable={false}
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 82vw"
                    className={IMG_FIT[u.fit ?? "cover"]}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="absolute top-4 left-4 flex items-center gap-2 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-forest ring-1 ring-forest/10">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest" />
                    </span>
                    Coming soon
                  </span>
                  <div className="absolute inset-x-6 bottom-6 text-white">
                    <h3 className="text-2xl leading-tight">{u.name}</h3>
                    {u.text && <p className="accent mt-1 text-lg text-white/80">{u.text}</p>}
                  </div>
                </TiltCard>
              </div>
            )),
          )}
        </div>
      </div>

      {/* The button lines up with the page content, not the screen edge. */}
      <div className="mx-auto mt-5 flex max-w-[72rem] justify-end px-4 motion-reduce:hidden sm:px-6">
        <button
          type="button"
          onClick={() => setStopped((v) => !v)}
          aria-pressed={stopped}
          className="flex h-10 items-center gap-2 bg-mint-200 px-4 text-[11px] font-bold uppercase tracking-[0.08em] text-forest-950 transition-colors hover:bg-forest hover:text-white"
        >
          {stopped ? (
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden><path d="M3 2v8l7-4z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden><path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" /></svg>
          )}
          {stopped ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
