"use client";

import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-[72vh] md:h-[100vh] min-h-[500px] bg-maple-900 overflow-hidden"
    >
      {/* SINGLE FULL BLEED IMAGE */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/hero.jpeg"
          alt="Zabak Mua Glam"
          fill
          priority
          className="object-cover object-[center_20%]"
        />
      </div>

      {/* WARM GRADIENT OVERLAY — deeper bottom for crisp text */}
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-maple-900/95 via-maple-900/35 to-transparent" />

      {/* CONTENT — CENTERED & ANCHORED TO BOTTOM */}
      <div className="relative z-30 flex h-full items-end pb-10 md:pb-20">
        <div className="mx-auto w-full max-w-4xl px-6 md:px-12 text-center">
          
          {/* HEADLINE */}
          <h1 className="font-serif text-cream leading-[1.02] tracking-tight text-[46px] sm:text-[64px] md:text-[82px] mb-6 md:mb-8 animate-fade-up drop-shadow-[0_2px_20px_rgba(58,34,20,0.55)] font-medium">
            Your Glam,
            <br />
            <span className="italic text-cream">Perfected.</span>
          </h1>

          {/* SINGLE SHARP CTA */}
          <div className="flex items-center justify-center animate-fade-up-delayed">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-none bg-rust-500 px-10 md:px-16 py-4 font-brand text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-rust-700 hover:scale-[1.03]"
            >
              Book Your Experience
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
