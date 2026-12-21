"use client";

import Link from "next/link";

export function IntroStory() {
  return (
    <section className="w-full bg-background py-20 md:py-28 px-6">
      <div className="mx-auto max-w-4xl text-center">
        
        {/* EYEBROW */}
        <p
          className="text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          About
        </p>

        {/* HEADLINE */}
        <h2
          className="text-maple-900 leading-[1.1] text-[32px] sm:text-[42px] md:text-[52px] mb-8"
          style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 500 }}
        >
          The Artistry Behind
          <br />
          <span className="italic text-rust-500">The Beauty</span>
        </h2>

        {/* DIVIDER */}
        <div className="mx-auto w-16 h-[1px] bg-khaki-500/60 mb-10" />

        {/* COPY */}
        <div 
          className="mx-auto max-w-2xl flex flex-col gap-5 text-[15px] md:text-[16px] leading-relaxed text-maple-900/80"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          <p>
            At Zabak MUA, makeup is more than a service; it is an expression of artistry, confidence and individuality.
          </p>
          <p>
            Our passion lies in creating beautifully balanced looks that complement your features, reflect your personality and suit the occasion.
          </p>
          <p>
            We understand that looking beautiful is important, but feeling comfortable, confident and well taken care of is equally essential.
          </p>
          <p>
            That is why we approach every appointment with care, professionalism and an eye for detail.
          </p>
          <p>
            From intimate celebrations to grand wedding occasions, we are dedicated to making your beauty experience one worth remembering.
          </p>
        </div>

        {/* OPTIONAL SOFT CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-none border border-maple-900/30 px-10 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-maple-900 transition-all duration-300 hover:bg-maple-900 hover:text-cream"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Book Your Experience
          </Link>
        </div>

      </div>
    </section>
  );
}
