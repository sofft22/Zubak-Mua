"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const HERO_IMAGES = [
  "/hero-1.jpg",
  "/hero-2.jpg",
  "/hero-3.jpg",
  "/hero-4.jpg",
];

const EYEBROW = "Bridal • Editorial • Everyday Glam";

export function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length);
    } else if (distance < -50) {
      setCurrentImage(
        (prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length
      );
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      id="hero"
      className="relative w-full h-[85vh] md:h-[95vh] min-h-[600px] bg-maple-900 overflow-hidden"
    >
      {/* FULL BLEED IMAGE SLIDER */}
      <div
        className="absolute inset-0 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {HERO_IMAGES.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={`Glam by ${index + 1}`}
            fill
            priority={index === 0}
            className={`absolute inset-0 object-cover object-[center_20%] transition-all duration-[1200ms] ease-out ${
              index === currentImage
                ? "opacity-100 scale-100 z-10"
                : "opacity-0 scale-105 z-0"
            }`}
          />
        ))}

        {/* WARM GRADIENT OVERLAY — tuned to palette, not pure black */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-maple-900 via-maple-900/70 to-maple-900/20" />
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-maple-900/60 via-transparent to-transparent" />
      </div>

      {/* CONTENT — BOTTOM-ALIGNED, LEFT-ANCHORED */}
      <div className="relative z-30 flex h-full items-end pb-20 md:pb-28">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
          <div className="max-w-xl md:max-w-2xl text-center sm:text-left mx-auto sm:mx-0">
            {/* EYEBROW */}
            <p className="mb-5 md:mb-6 font-brand text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-khaki-500">
              {EYEBROW}
            </p>

            {/* HEADLINE — glam serif, rust accent */}
            <h1 className="font-serif font-normal leading-[1.02] tracking-tight text-cream text-[54px] sm:text-[70px] md:text-[88px]">
              Your Glam,
              <br />
              <span className="italic text-rust-500">Perfected.</span>
            </h1>

            {/* SUBHEAD */}
            <p className="mt-6 md:mt-7 max-w-md mx-auto sm:mx-0 font-sans text-sm sm:text-base leading-relaxed text-khaki-100/80">
              Soft, warm, camera-ready looks for bridal, editorial and
              everyday moments — booked in minutes.
            </p>

            {/* CTAs */}
            <div className="mt-9 md:mt-11 flex flex-row justify-center sm:justify-start gap-3 sm:gap-4">
              <Link
                href="/services"
                className="group inline-flex items-center justify-center rounded-full bg-rust-500 px-8 py-3.5 sm:px-10 sm:py-4 font-brand text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-cream transition-all hover:bg-rust-700 hover:scale-[1.03]"
              >
                Book Now
              </Link>

              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-full border border-khaki-500/50 px-8 py-3.5 sm:px-10 sm:py-4 font-brand text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-cream transition-all hover:bg-cream/10 hover:border-khaki-500 hover:scale-[1.03]"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDE INDICATORS */}
      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-12 z-30 flex items-center gap-2">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setCurrentImage(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentImage
                ? "w-8 bg-rust-500"
                : "w-1.5 bg-khaki-500/50 hover:bg-khaki-500"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
