"use client";

import Link from "next/link";

export function ServicesPreview() {
  return (
    <section className="w-full bg-background py-14 md:py-20 px-5 md:px-8">
      <div className="mx-auto max-w-6xl">
        
        {/* EDITORIAL SPLIT CARD */}
        <div className="bg-cream border border-maple-900/15 p-7 sm:p-10 md:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 md:gap-12">
          
          {/* LEFT: Pitch + policy micro-line */}
          <div className="max-w-xl text-left">
            <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-3 font-semibold">
              Reserve Your Date
            </p>
            <h2 className="font-serif text-[32px] sm:text-[42px] md:text-[48px] text-maple-900 leading-[1.08] font-medium">
              Ready for Your <span className="italic text-rust-500">Glam?</span>
            </h2>
            <p className="font-sans mt-4 text-[13px] md:text-[14px] text-maple-900/70 leading-relaxed">
              A 50% deposit secures your date. Non-refundable. Slots are limited each week.
            </p>
          </div>

          {/* RIGHT: Sharp Rust Button */}
          <div className="flex-shrink-0 w-full lg:w-auto">
            <Link
              href="/book"
              className="inline-flex items-center justify-center w-full lg:w-auto rounded-none bg-rust-500 px-10 md:px-14 py-4 font-brand text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-rust-700 hover:scale-[1.02]"
            >
              Book Your Experience
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
