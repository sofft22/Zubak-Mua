"use client";

const VIDEOS = [
  { src: "/video-1.mp4", title: "Bridal Glow" },
  { src: "/video-2.mp4", title: "Soft Glam" },
  { src: "/video-3.mp4", title: "Lash Detail" },
];

export function VideoStrip() {
  return (
    <section
      id="videos"
      className="w-full bg-background py-12 md:py-16 px-5 md:px-8 border-t border-maple-900/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-7 md:mb-9 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-3 text-center sm:text-left">
          <div>
            <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-1.5 font-semibold">
              In Motion
            </p>
            <h2 className="font-serif text-[30px] sm:text-[40px] md:text-[48px] text-maple-900 leading-tight font-medium">
              Behind The <span className="italic text-rust-500">Beat</span>
            </h2>
          </div>
          <p className="font-sans text-[12px] text-maple-900/60 max-w-xs">
            Real looks in action — finishes, skin prep, and client reveals.
          </p>
        </div>

        {/* MOBILE: HORIZONTAL SWIPE | DESKTOP: 3-COL GRID */}
        <div className="flex md:grid md:grid-cols-3 gap-3 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 no-scrollbar">
          {VIDEOS.map((video, idx) => (
            <div
              key={idx}
              className="relative min-w-[78vw] sm:min-w-[320px] md:min-w-0 snap-center w-full aspect-[4/5] md:aspect-[9/14] overflow-hidden rounded-lg border border-maple-900/10 bg-maple-900"
            >
              <video
                src={video.src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />

              {/* Subtle bottom gradient + title */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-maple-900/85 via-maple-900/20 to-transparent">
                <span className="font-serif text-cream text-[17px] italic">
                  {video.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE SWIPE HINT */}
        <div className="mt-1 flex justify-center items-center gap-2 md:hidden">
          <span className="font-brand text-[9px] font-bold uppercase tracking-[0.2em] text-muted">
            Swipe to watch more
          </span>
          <span className="text-muted">→</span>
        </div>

      </div>
    </section>
  );
}
