"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const GALLERY_IMAGES = [
  {
    src: "/hero-1.jpg",
    title: "Signature Bridal",
    subtitle: "Soft Glam · Editorial",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/hero-2.jpg",
    title: "Soft Glam",
    subtitle: "Everyday Radiance",
    fit: "object-cover object-[center_25%]",
  },
  {
    src: "/hero-3.jpg",
    title: "Editorial Beauty",
    subtitle: "Photoshoot Ready",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/gallery-1.jpg",
    title: "Bridal Finish",
    subtitle: "Long-Lasting",
    fit: "object-cover object-[center_25%]",
  },
  {
    src: "/gallery-2.jpg",
    title: "Timeless Look",
    subtitle: "Editorial Glam",
    fit: "object-cover object-[center_25%]",
  },
  {
    src: "/gallery-3.jpg",
    title: "Perfected Skin",
    subtitle: "Luxury Artistry",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/gallery-4.jpg",
    title: "Bridal Radiance",
    subtitle: "Wedding Day Glam",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/gallery-5.jpg",
    title: "Luminous Glow",
    subtitle: "Soft Glam",
    fit: "object-cover object-[center_25%]",
  },
  {
    src: "/gallery-6.jpg",
    title: "Golden Hour",
    subtitle: "Editorial Finish",
    fit: "object-cover object-[center_20%]",
  },
];

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const closeLightbox = () => {
    setActiveIndex(null);
    setZoom(1);
  };

  const nextImage = useCallback(() => {
    if (activeIndex === null) return;
    setZoom(1);
    setActiveIndex((activeIndex + 1) % GALLERY_IMAGES.length);
  }, [activeIndex]);

  const prevImage = useCallback(() => {
    if (activeIndex === null) return;
    setZoom(1);
    setActiveIndex((activeIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, nextImage, prevImage]);

  const activeImage = activeIndex !== null ? GALLERY_IMAGES[activeIndex] : null;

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
            onClick={() => { setActiveIndex(0); setZoom(1); }}
            className="relative w-full h-[340px] sm:h-[440px] md:h-[540px] overflow-hidden rounded-lg bg-maple-900 group cursor-zoom-in text-left"
          >
            <Image
              src={GALLERY_IMAGES[0].src}
              alt={GALLERY_IMAGES[0].title}
              fill
              unoptimized
              className={`${GALLERY_IMAGES[0].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-6">
              <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-1">
                {GALLERY_IMAGES[0].subtitle}
              </span>
              <span className="font-serif text-cream text-[24px] italic leading-tight">
                {GALLERY_IMAGES[0].title}
              </span>
            </div>
          </button>

          {/* ROW 2: 2 SIDE BY SIDE */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[1, 2].map((idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => { setActiveIndex(idx); setZoom(1); }}
                className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-lg bg-maple-900 group cursor-zoom-in text-left"
              >
                <Image
                  src={GALLERY_IMAGES[idx].src}
                  alt={GALLERY_IMAGES[idx].title}
                  fill
                  unoptimized
                  className={`${GALLERY_IMAGES[idx].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.05]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-5">
                  <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-0.5">
                    {GALLERY_IMAGES[idx].subtitle}
                  </span>
                  <span className="font-serif text-cream text-[20px] italic leading-tight">
                    {GALLERY_IMAGES[idx].title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* ROW 3: 2 SIDE BY SIDE */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[3, 4].map((idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => { setActiveIndex(idx); setZoom(1); }}
                className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-lg bg-maple-900 group cursor-zoom-in text-left"
              >
                <Image
                  src={GALLERY_IMAGES[idx].src}
                  alt={GALLERY_IMAGES[idx].title}
                  fill
                  unoptimized
                  className={`${GALLERY_IMAGES[idx].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.05]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-5">
                  <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-0.5">
                    {GALLERY_IMAGES[idx].subtitle}
                  </span>
                  <span className="font-serif text-cream text-[20px] italic leading-tight">
                    {GALLERY_IMAGES[idx].title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* ROW 4: BIG FULL WIDTH */}
          <button
            type="button"
            onClick={() => { setActiveIndex(5); setZoom(1); }}
            className="relative w-full h-[340px] sm:h-[440px] md:h-[540px] overflow-hidden rounded-lg bg-maple-900 group cursor-zoom-in text-left"
          >
            <Image
              src={GALLERY_IMAGES[5].src}
              alt={GALLERY_IMAGES[5].title}
              fill
              unoptimized
              className={`${GALLERY_IMAGES[5].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-6">
              <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-1">
                {GALLERY_IMAGES[5].subtitle}
              </span>
              <span className="font-serif text-cream text-[24px] italic leading-tight">
                {GALLERY_IMAGES[5].title}
              </span>
            </div>
          </button>

          {/* ROW 5: 2 SIDE BY SIDE */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[6, 7].map((idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => { setActiveIndex(idx); setZoom(1); }}
                className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-lg bg-maple-900 group cursor-zoom-in text-left"
              >
                <Image
                  src={GALLERY_IMAGES[idx].src}
                  alt={GALLERY_IMAGES[idx].title}
                  fill
                  unoptimized
                  className={`${GALLERY_IMAGES[idx].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.05]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-5">
                  <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-0.5">
                    {GALLERY_IMAGES[idx].subtitle}
                  </span>
                  <span className="font-serif text-cream text-[20px] italic leading-tight">
                    {GALLERY_IMAGES[idx].title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* ROW 6: BIG FULL WIDTH */}
          <button
            type="button"
            onClick={() => { setActiveIndex(8); setZoom(1); }}
            className="relative w-full h-[340px] sm:h-[440px] md:h-[540px] overflow-hidden rounded-lg bg-maple-900 group cursor-zoom-in text-left"
          >
            <Image
              src={GALLERY_IMAGES[8].src}
              alt={GALLERY_IMAGES[8].title}
              fill
              unoptimized
              className={`${GALLERY_IMAGES[8].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-6">
              <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-1">
                {GALLERY_IMAGES[8].subtitle}
              </span>
              <span className="font-serif text-cream text-[24px] italic leading-tight">
                {GALLERY_IMAGES[8].title}
              </span>
            </div>
          </button>

        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX WITH ZOOM */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* TOP BAR */}
          <div
            className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-brand text-[11px] uppercase tracking-[0.2em] text-cream/80">
              {activeIndex !== null ? `${activeIndex + 1} / ${GALLERY_IMAGES.length}` : ""}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
                className="h-9 w-9 flex items-center justify-center border border-cream/25 text-cream hover:bg-cream/10 transition-colors"
                aria-label="Zoom out"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
                className="h-9 w-9 flex items-center justify-center border border-cream/25 text-cream hover:bg-cream/10 transition-colors"
                aria-label="Zoom in"
              >
                +
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="h-9 w-9 flex items-center justify-center border border-cream/25 text-cream hover:bg-rust-500 hover:border-rust-500 transition-colors ml-2"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
          </div>

          {/* PREV */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-4 md:left-8 z-10 h-11 w-11 flex items-center justify-center rounded-full border border-cream/25 bg-black/40 text-cream hover:bg-rust-500 hover:border-rust-500 transition-colors"
            aria-label="Previous image"
          >
            ←
          </button>

          {/* IMAGE */}
          <div
            className="relative max-w-[90vw] max-h-[82vh] w-full h-full flex items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative w-full h-full transition-transform duration-300 ease-out cursor-zoom-in flex items-center justify-center"
              style={{ transform: `scale(${zoom})` }}
              onClick={() => setZoom((z) => (z === 1 ? 1.75 : 1))}
            >
              <img
                src={activeImage.src}
                alt={activeImage.title}
                className="max-w-full max-h-[82vh] object-contain select-none rounded-sm"
              />
            </div>
          </div>

          {/* NEXT */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-4 md:right-8 z-10 h-11 w-11 flex items-center justify-center rounded-full border border-cream/25 bg-black/40 text-cream hover:bg-rust-500 hover:border-rust-500 transition-colors"
            aria-label="Next image"
          >
            →
          </button>

          {/* CAPTION */}
          <div
            className="absolute bottom-5 left-0 right-0 text-center px-6 pointer-events-none"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-serif text-cream text-[22px] italic leading-tight">
              {activeImage.title}
            </p>
            <p className="font-brand text-[9px] uppercase tracking-[0.25em] text-khaki-500 mt-1">
              {activeImage.subtitle} · Click image to zoom
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
