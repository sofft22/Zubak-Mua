"use client";

export function TrustStrip() {
  const items = [
    "Bridal Specialist",
    "Beautifully perfected skin",
    "Timeless and contemporary glam",
    "Long-lasting makeup",
    "Mobile service",
  ];

  // Duplicate items so the marquee loop is seamless
  const marqueeItems = [...items, ...items, ...items];

  return (
    <section className="w-full bg-cream border-y border-maple-900/10 py-6 md:py-8 overflow-hidden">
      <div className="mx-auto max-w-full flex flex-col items-center">
        
        {/* FIXED EYEBROW ON TOP */}
        <p
          className="text-center text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-rust-500 mb-4 font-semibold"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Our Signature Approach
        </p>

        {/* SCROLLING MARQUEE */}
        <div className="w-full overflow-hidden">
          <div className="flex w-max whitespace-nowrap animate-marquee">
            {marqueeItems.map((item, index) => (
              <div key={index} className="flex items-center">
                <span
                  className="mx-6 md:mx-10 text-[13px] md:text-[15px] uppercase tracking-[0.18em] text-maple-900 font-medium"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  {item}
                </span>
                {/* Rust dot separator */}
                <span className="h-1.5 w-1.5 rounded-full bg-rust-500 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
