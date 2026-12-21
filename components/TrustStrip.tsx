"use client";

export function TrustStrip() {
  const items = [
    "Bridal Specialist",
    "Beautifully perfected skin",
    "Timeless and contemporary glam",
    "Long-lasting makeup",
    "Mobile service",
  ];

  return (
    <section className="relative w-full bg-cream border-y border-maple-900/10 py-8 md:py-10 overflow-hidden">
      
      {/* TOP HEADER */}
      <div className="mx-auto max-w-7xl px-6 mb-6 text-center">
        <p
          className="text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 font-semibold"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Our Signature Approach
        </p>
      </div>

      {/* MARQUEE TRACK WITH SOFT EDGE FADES */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right fade edges so text doesn't hard-cut */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-cream to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-cream to-transparent z-10" />

        {/* Moving track — duplicated exactly 2x for a seamless loop */}
        <div className="flex w-max animate-marquee-slow hover:[animation-play-state:paused] items-center">
          {[...items, ...items].map((item, index) => (
            <div key={index} className="flex items-center">
              <span
                className="mx-8 md:mx-14 text-[15px] md:text-[18px] italic text-maple-900 tracking-wide whitespace-nowrap"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                {item}
              </span>
              <span className="h-4 w-[1px] bg-khaki-500/60" />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
