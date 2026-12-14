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
      setCurrentImage((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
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
            alt={`Zubak Mua Glam ${index + 1}`}
            fill
            priority={index === 0}
            className={`absolute inset-0 object-cover object-[center_20%] transition-all duration-[1200ms] ease-out ${
              index === currentImage
                ? "opacity-100 scale-100 z-10"
                : "opacity-0 scale-105 z-0"
            }`}
          />
        ))}

        {/* WARM GRADIENT OVERLAY */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-maple-900 via-maple-900/60 to-maple-900/20" />
      </div>

      {/* CONTENT — CENTERED & ANCHORED TO BOTTOM */}
      <div className="relative z-30 flex h-full items-end pb-12 md:pb-20">
        <div className="mx-auto w-full max-w-4xl px-6 md:px-12 text-center">
          
          {/* HEADLINE */}
          <h1 
            className="text-cream leading-[1.02] tracking-tight text-[54px] sm:text-[70px] md:text-[88px] mb-8"
            style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 500 }}
          >
            Your Glam,
            <br />
            <span className="italic text-rust-500">Perfected.</span>
          </h1>

          {/* SINGLE SHARP CTA */}
          <div className="flex items-center justify-center">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-none bg-rust-500 px-16 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-cream transition-all hover:bg-rust-700 hover:scale-[1.02]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Book Now
            </Link>
          </div>
          
        </div>
      </div>

      {/* SLIDE INDICATORS */}
      <div className="absolute bottom-8 right-8 z-30 flex items-center gap-2">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setCurrentImage(i)}
            className={`h-1.5 rounded-none transition-all duration-300 ${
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
