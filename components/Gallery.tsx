"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const GALLERY_IMAGES = [
  { src: "/hero-1.jpg", title: "Signature Bridal", fit: "object-cover object-[center_20%]" },
  { src: "/hero-2.jpg", title: "Soft Glam", fit: "object-cover object-[center_25%]" },
  { src: "/hero-3.jpg", title: "Editorial Beauty", fit: "object-cover object-[center_20%]" },
  { src: "/gallery-1.jpg", title: "Bridal Finish", fit: "object-cover object-[center_25%]" },
  { src: "/gallery-2.jpg", title: "Timeless Look", fit: "object-cover object-[center_25%]" },
  { src: "/gallery-3.jpg", title: "Perfected Skin", fit: "object-cover object-[center_20%]" },
  { src: "/gallery-4.jpg", title: "Bridal Radiance", fit: "object-cover object-[center_20%]" },
  { src: "/gallery-5.jpg", title: "Luminous Glow", fit: "object-cover object-[center_25%]" },
  { src: "/gallery-6.jpg", title: "Golden Hour", fit: "object-cover object-[center_20%]" },
];

export function Gallery() {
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
      id="gallery"
      className="w-full bg-background py-14 md:py-20 px-4 md:px-6 border-t border-maple-900/10"
    >
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-8 md:mb-10 text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-2 font-semibold">
            Portfolio
          </p>
          <h2 className="font-serif text-[34px] sm:text-[44px] md:text-[50px] text-maple-900 leading-tight font-medium">
            The Style <span className="italic text-rust-500">Edit</span>
          </h2>
        </div>

        <div className="flex flex-col gap-2 md:gap-2.5">

          {/* ROW 1: BIG FULL WIDTH */}
          <button
            type="button"
            onClick={() => setActiveImage(GALLERY_IMAGES[0].src)}
            className="relative w-full h-[340px] sm:h-[440px] md:h-[540px] overflow-hidden rounded-lg bg-maple-900 cursor-pointer"
          >
            <Image
              src={GALLERY_IMAGES[0].src}
              alt={GALLERY_IMAGES[0].title}
              fill
              unoptimized
              className={`${GALLERY_IMAGES[0].fit} transition-transform duration-700 ease-out hover:scale-[1.03]`}
            />
          </button>

          {/* ROW 2: 2 SIDE BY SIDE */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[1, 2].map((idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setActiveImage(GALLERY_IMAGES[idx].src)}
                className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-lg bg-maple-900 cursor-pointer"
              >
                <Image
                  src={GALLERY_IMAGES[idx].src}
                  alt={GALLERY_IMAGES[idx].title}
                  fill
                  unoptimized
                  className={`${GALLERY_IMAGES[idx].fit} transition-transform duration-700 ease-out hover:scale-[1.04]`}
                />
              </button>
            ))}
          </div>

          {/* ROW 3: 2 SIDE BY SIDE */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[3, 4].map((idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setActiveImage(GALLERY_IMAGES[idx].src)}
                className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-lg bg-maple-900 cursor-pointer"
              >
                <Image
                  src={GALLERY_IMAGES[idx].src}
                  alt={GALLERY_IMAGES[idx].title}
                  fill
                  unoptimized
                  className={`${GALLERY_IMAGES[idx].fit} transition-transform duration-700 ease-out hover:scale-[1.04]`}
                />
              </button>
            ))}
          </div>

          {/* ROW 4: BIG FULL WIDTH */}
          <button
            type="button"
            onClick={() => setActiveImage(GALLERY_IMAGES[5].src)}
            className="relative w-full h-[340px] sm:h-[440px] md:h-[540px] overflow-hidden rounded-lg bg-maple-900 cursor-pointer"
          >
            <Image
              src={GALLERY_IMAGES[5].src}
              alt={GALLERY_IMAGES[5].title}
              fill
              unoptimized
              className={`${GALLERY_IMAGES[5].fit} transition-transform duration-700 ease-out hover:scale-[1.03]`}
            />
          </button>

          {/* ROW 5: 2 SIDE BY SIDE */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[6, 7].map((idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setActiveImage(GALLERY_IMAGES[idx].src)}
                className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-lg bg-maple-900 cursor-pointer"
              >
                <Image
                  src={GALLERY_IMAGES[idx].src}
                  alt={GALLERY_IMAGES[idx].title}
                  fill
                  unoptimized
                  className={`${GALLERY_IMAGES[idx].fit} transition-transform duration-700 ease-out hover:scale-[1.04]`}
                />
              </button>
            ))}
          </div>

          {/* ROW 6: BIG FULL WIDTH */}
          <button
            type="button"
            onClick={() => setActiveImage(GALLERY_IMAGES[8].src)}
            className="relative w-full h-[340px] sm:h-[440px] md:h-[540px] overflow-hidden rounded-lg bg-maple-900 cursor-pointer"
          >
            <Image
              src={GALLERY_IMAGES[8].src}
              alt={GALLERY_IMAGES[8].title}
              fill
              unoptimized
              className={`${GALLERY_IMAGES[8].fit} transition-transform duration-700 ease-out hover:scale-[1.03]`}
            />
          </button>

        </div>
      </div>

      {/* CLEAN MINIMAL FULLSCREEN VIEW — NO TEXT, NO BUTTONS */}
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
