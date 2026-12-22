"use client";

import { useEffect, useRef } from "react";

export function IntroStory() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const video = containerRef.current.querySelector("video");
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.load();
    const p = video.play();
    if (p !== undefined) {
      p.catch(() => {
        const retry = () => {
          video.play().catch(() => {});
          window.removeEventListener("click", retry);
          window.removeEventListener("touchstart", retry);
          window.removeEventListener("scroll", retry);
        };
        window.addEventListener("click", retry, { once: true });
        window.addEventListener("touchstart", retry, { once: true });
        window.addEventListener("scroll", retry, { once: true });
      });
    }
  }, []);

  return (
    <section
      id="about"
      className="w-full bg-cream py-20 md:py-32 px-6 md:px-10 border-t border-maple-900/10 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl">

        <div className="flex justify-center mb-16 md:mb-24">
          <div
            ref={containerRef}
            className="relative w-[320px] h-[320px] min-[420px]:w-[380px] min-[420px]:h-[380px] sm:w-[420px] sm:h-[420px] md:w-[460px] md:h-[460px] lg:w-[540px] lg:h-[540px] rounded-full overflow-hidden border-2 border-rust-500/50 shadow-[0_24px_70px_rgba(58,34,20,0.22)] bg-maple-900"
          >
            <video
              src="/about-video.MP4"
              poster="/hero-1.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-cream/40 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="md:col-span-4 text-center md:text-left">
            <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold">
              About Zabak Mua
            </p>
            <h2 className="font-serif text-[32px] sm:text-[40px] md:text-[46px] text-maple-900 leading-[1.08] font-medium">
              The Artistry Behind
              <br />
              <span className="italic text-rust-500">The Beauty</span>
            </h2>
            <div className="mt-6 w-14 h-[1px] bg-khaki-500/60 mx-auto md:mx-0" />
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 font-sans text-[14px] md:text-[15px] leading-[1.8] text-maple-900/80">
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
              className="sm:col-span-2 text-maple-900 font-medium italic text-[17px] md:text-[19px] pt-4"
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
