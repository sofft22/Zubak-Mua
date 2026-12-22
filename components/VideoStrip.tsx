"use client";

import { useEffect, useRef } from "react";

const VIDEOS = [
  { src: "/video-1.MP4", poster: "/hero-2.jpg" },
  { src: "/video-2.MP4", poster: "/hero-3.jpg" },
];

export function VideoStrip() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const videos = containerRef.current.querySelectorAll("video");

    videos.forEach((v) => {
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
      v.load();
      const p = v.play();
      if (p !== undefined) {
        p.catch(() => {
          // Retry on first interaction
          const retry = () => {
            v.play().catch(() => {});
            window.removeEventListener("click", retry);
            window.removeEventListener("touchstart", retry);
            window.removeEventListener("scroll", retry);
          };
          window.addEventListener("click", retry, { once: true });
          window.addEventListener("touchstart", retry, { once: true });
          window.addEventListener("scroll", retry, { once: true });
        });
      }
    });
  }, []);

  return (
    <section
      id="videos"
      className="w-full bg-background py-12 md:py-16 px-5 md:px-8 border-t border-maple-900/10 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl">

        <div className="mb-7 md:mb-9 text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-1.5 font-semibold">
            In Motion
          </p>
          <h2 className="font-serif text-[30px] sm:text-[40px] md:text-[46px] text-maple-900 leading-tight font-medium">
            Behind The <span className="italic text-rust-500">Beat</span>
          </h2>
        </div>

        <div
          ref={containerRef}
          className="flex md:grid md:grid-cols-2 gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 no-scrollbar"
        >
          {VIDEOS.map((video, idx) => (
            <div
              key={idx}
              className="relative min-w-full md:min-w-0 w-full h-[420px] md:h-[520px] snap-center snap-always overflow-hidden rounded-lg bg-maple-900"
            >
              <video
                src={video.src}
                poster={video.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-3 flex justify-center items-center gap-2 md:hidden">
          <span className="font-brand text-[9px] font-bold uppercase tracking-[0.2em] text-muted">
            Swipe to watch more
          </span>
          <span className="text-muted">→</span>
        </div>

      </div>
    </section>
  );
}
