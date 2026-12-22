"use client";

import Link from "next/link";

export function ServicesPreview() {
  return (
    <section className="w-full bg-maple-900 pt-20 pb-16 md:pt-28 md:pb-20 px-6 md:px-12 border-t border-khaki-500/20 text-cream">
      <div className="mx-auto max-w-4xl text-center">
        
        {/* EYEBROW */}
        <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold">
          Reserve Your Date
        </p>

        {/* HEADLINE */}
        <h2 className="font-serif text-[36px] sm:text-[48px] md:text-[60px] leading-[1.05] font-medium mb-5">
          Ready for Your <span className="italic text-rust-500">Glam?</span>
        </h2>

        {/* POLICY MICRO-COPY */}
        <p className="font-sans mx-auto max-w-md text-[13px] md:text-[14px] text-khaki-100/80 leading-relaxed mb-9">
          A 50% deposit secures your date. Non-refundable. Slots are limited each week.
        </p>

        {/* SINGLE SHARP CTA */}
        <div className="flex justify-center">
          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-none bg-rust-500 px-12 md:px-16 py-4 font-brand text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-rust-700 hover:scale-[1.02]"
          >
            Book Your Experience
          </Link>
        </div>

      </div>
    </section>
  );
}
