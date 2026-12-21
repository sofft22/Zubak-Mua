"use client";

import Link from "next/link";

export function ServicesPreview() {
  return (
    <section className="w-full bg-maple-900 py-20 md:py-28 px-6">
      <div className="mx-auto max-w-4xl text-center">
        
        {/* EYEBROW */}
        <p
          className="text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-khaki-500 mb-5 font-semibold"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Ready When You Are
        </p>

        {/* HEADLINE */}
        <h2
          className="text-cream leading-[1.05] text-[38px] sm:text-[52px] md:text-[64px] mb-6"
          style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 500 }}
        >
          Book Your Glam
          <br />
          <span className="italic text-rust-500">Experience.</span>
        </h2>

        {/* POLICY MICRO-COPY */}
        <p
          className="mx-auto max-w-md text-[14px] md:text-[15px] text-khaki-100/80 leading-relaxed mb-10"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          50% deposit secures your date. Non-refundable. Slots are limited each week.
        </p>

        {/* SINGLE SHARP CTA */}
        <div className="flex justify-center">
          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-none bg-rust-500 px-10 md:px-16 py-4 text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-rust-700 hover:scale-[1.03]"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Book Your Experience
          </Link>
        </div>

      </div>
    </section>
  );
}
