"use client";

export function IntroStory() {
  return (
    <section
      id="about"
      className="w-full bg-cream py-16 md:py-24 px-5 md:px-8 border-t border-maple-900/10 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">

        {/* LARGE CIRCULAR VIDEO MEDALLION — BIG ON MOBILE TOO */}
        <div className="flex justify-center mb-12 md:mb-16">
          <div className="relative w-[320px] h-[320px] min-[420px]:w-[380px] min-[420px]:h-[380px] sm:w-[420px] sm:h-[420px] md:w-[460px] md:h-[460px] lg:w-[540px] lg:h-[540px] rounded-full overflow-hidden border-2 border-rust-500/50 shadow-[0_24px_70px_rgba(58,34,20,0.22)]">
            <video
              src="/about-video.MP4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
            {/* Inner luxury ring */}
            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-cream/40 pointer-events-none" />
          </div>
        </div>

        {/* COMPACT EDITORIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">

          {/* LEFT: Title block */}
          <div className="md:col-span-4 text-center md:text-left">
            <p className="font-brand text-[10px] uppercase tracking-[0.35em] text-rust-500 mb-2.5 font-semibold">
              About Zabak Mua
            </p>
            <h2 className="font-serif text-[28px] sm:text-[36px] md:text-[42px] text-maple-900 leading-[1.08] font-medium">
              The Artistry Behind
              <br />
              <span className="italic text-rust-500">The Beauty</span>
            </h2>
            <div className="mt-4 w-12 h-[1px] bg-khaki-500/60 mx-auto md:mx-0" />
          </div>

          {/* RIGHT: Dense 2-col body copy */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 font-sans text-[13px] md:text-[14px] leading-relaxed text-maple-900/80">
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
            <p
              className="sm:col-span-2 text-maple-900 font-medium italic"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              From intimate celebrations to grand wedding occasions, we are dedicated to making your beauty experience one worth remembering.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
