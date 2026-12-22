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
    <section className="relative w-full bg-cream border-y border-maple-900/10 py-5 md:py-6 overflow-hidden">
      
      {/* MARQUEE TRACK WITH SOFT EDGE FADES */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-28 bg-gradient-to-r from-cream to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-28 bg-gradient-to-l from-cream to-transparent z-10" />

        {/* Moving track — exactly 2x duplication for seamless loop */}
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
