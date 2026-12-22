"use client";

import Image from "next/image";
import Link from "next/link";

export function ServicesPreview() {
  return (
    <section className="relative w-full min-h-[460px] md:min-h-[540px] flex items-center overflow-hidden bg-maple-900">

      {/* FULL-BLEED EDITORIAL IMAGE */}
      <Image
        src="/hero-2.jpg"
        alt="Zabak Mua Editorial Glam"
        fill
        unoptimized
        className="object-cover object-[center_25%]"
      />

      {/* WARM EDITORIAL GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-maple-900/95 via-maple-900/70 to-maple-900/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-transparent to-transparent" />

      {/* FLOATING EDITORIAL TEXT */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-lg text-left">

          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-3 font-semibold">
            Reserve Your Date
          </p>

          <h2 className="font-serif text-[36px] sm:text-[48px] md:text-[58px] text-cream leading-[1.04] font-medium mb-4">
            Let&apos;s Create
            <br />
            <span className="italic text-rust-500">Your Look.</span>
          </h2>

          <p className="font-sans text-[13px] md:text-[14px] text-khaki-100/80 leading-relaxed mb-8 max-w-sm">
            A 50% deposit secures your date. Non-refundable. Slots are limited each week.
          </p>

          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-none bg-rust-500 px-10 md:px-12 py-4 font-brand text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-rust-700 hover:scale-[1.02]"
          >
            Book Your Experience
          </Link>

        </div>
      </div>

    </section>
  );
}
