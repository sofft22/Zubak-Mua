"use client";

import { useEffect, useRef } from "react";

const VIDEOS = [
  { src: "/video-1.MP4" },
  { src: "/video-2.MP4" },
];

export function VideoStrip() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.play().catch(() => {
        // If browser still blocks, try playing on first user interaction
        const playOnInteract = () => {
          video.play().catch(() => {});
          window.removeEventListener("click", playOnInteract);
          window.removeEventListener("touchstart", playOnInteract);
        };
        window.addEventListener("click", playOnInteract);
        window.addEventListener("touchstart", playOnInteract);
      });
    });
  }, []);

  return (
    <section
      id="videos"
      className="w-full bg-background py-12 md:py-16 px-5 md:px-8 border-t border-maple-900/10 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl">

        {/* CLEAN HEADER */}
        <div className="mb-7 md:mb-9 text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-1.5 font-semibold">
            In Motion
          </p>
          <h2 className="font-serif text-[30px] sm:text-[40px] md:text-[46px] text-maple-900 leading-tight font-medium">
            Behind The <span className="italic text-rust-500">Beat</span>
          </h2>
        </div>

        {/* MOBILE: 1 FULL VIDEO PER VIEW | DESKTOP: 2-COL */}
        <div className="flex md:grid md:grid-cols-2 gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 no-scrollbar">
          {VIDEOS.map((video, idx) => (
            <div
              key={idx}
              className="relative min-w-full md:min-w-0 w-full h-[420px] md:h-[520px] snap-center snap-always overflow-hidden rounded-lg bg-maple-900"
            >
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={video.src}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                controls={false}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>
          ))}
        </div>

        {/* MOBILE SWIPE HINT */}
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
