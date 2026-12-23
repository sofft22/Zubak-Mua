"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const ITEMS = [
  { src: "/gallery-5.jpg", alt: "Zabak Mua Look 1" },
  { src: "/gallery-6.jpg", alt: "Zabak Mua Look 2" },
];

export function VideoStrip() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    if (!activeImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveImage(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeImage]);

  return (
    <section
      id="videos"
      className="w-full bg-background py-12 md:py-16 px-5 md:px-8 border-t border-maple-900/10 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl">

        {/* CLEAN HEADER */}
        <div className="mb-7 md:mb-9 text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-1.5 font-semibold">
            In Motion
          </p>
          <h2 className="font-serif text-[30px] sm:text-[40px] md:text-[46px] text-maple-900 leading-tight font-medium">
            Behind The <span className="italic text-rust-500">Beat</span>
          </h2>
        </div>

        {/* MOBILE: 1 FULL CARD PER VIEW (SWIPE) | DESKTOP: 2-COL */}
        <div className="flex md:grid md:grid-cols-2 gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 no-scrollbar">
          {ITEMS.map((item, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => setActiveImage(item.src)}
              className="relative min-w-full md:min-w-0 w-full h-[420px] md:h-[520px] snap-center snap-always overflow-hidden rounded-lg bg-maple-900 cursor-zoom-in"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                unoptimized
                className="object-cover object-[center_25%] transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        {/* MOBILE SWIPE HINT */}
        <div className="mt-3 flex justify-center items-center gap-2 md:hidden">
          <span className="font-brand text-[9px] font-bold uppercase tracking-[0.2em] text-muted">
            Swipe to view more
          </span>
          <span className="text-muted">→</span>
        </div>

      </div>

      {/* CLEAN FULLSCREEN VIEW */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setActiveImage(null)}
        >
          <img
            src={activeImage}
            alt="Zabak Mua"
            className="max-w-full max-h-[92vh] object-contain select-none"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
