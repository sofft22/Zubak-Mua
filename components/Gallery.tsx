"use client";

import Image from "next/image";
import Link from "next/link";

// ONLY hero-1, hero-2, hero-3 — each reused twice for a full 6-image grid
const GALLERY_IMAGES = [
  { src: "/hero-1.jpg", title: "Signature Glam", size: "tall", fit: "object-cover object-[center_20%]" },
  { src: "/hero-2.jpg", title: "Soft Glam", size: "square", fit: "object-cover object-[center_20%]" },
  { src: "/hero-3.jpg", title: "Editorial Look", size: "tall", fit: "object-cover object-[center_20%]" },
  { src: "/hero-1.jpg", title: "Bridal Perfection", size: "square", fit: "object-cover object-[center_30%]" },
  { src: "/hero-2.jpg", title: "Everyday Radiance", size: "tall", fit: "object-cover object-[center_30%]" },
  { src: "/hero-3.jpg", title: "Timeless Beauty", size: "square", fit: "object-cover object-[center_30%]" },
];

const TIKTOK_URL = "https://www.tiktok.com/@m.aluxury1";

export function Gallery() {
  return (
    <section className="w-full bg-background py-20 md:py-28 px-5 md:px-8 border-t border-maple-900/10">
      <div className="mx-auto max-w-7xl">
        
        {/* HEADER */}
        <div className="mb-10 md:mb-12 flex flex-col md:flex-row items-center md:items-end justify-between gap-5 text-center md:text-left">
          <div>
            <p
              className="text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-3 font-semibold"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Portfolio
            </p>
            <h2
              className="text-[34px] sm:text-[46px] md:text-[56px] text-maple-900 leading-tight"
              style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 500 }}
            >
              The Style <span className="italic text-rust-500">Edit</span>
            </h2>
          </div>

          <Link
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 pb-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-maple-900 transition-colors hover:text-rust-500"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <span className="border-b border-maple-900/40 pb-0.5 whitespace-nowrap group-hover:border-rust-500 transition-colors">
              See More on TikTok
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* MASONRY GRID */}
        <div className="columns-2 md:columns-3 gap-3 md:gap-4 space-y-3 md:space-y-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <Link
              key={idx}
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block w-full overflow-hidden rounded-none break-inside-avoid border border-maple-900/10"
            >
              <div
                className={`relative w-full ${
                  img.size === "tall" ? "aspect-[3/4]" : "aspect-square"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  unoptimized={true}
                  className={`${img.fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.06]`}
                />

                {/* WARM MAPLE OVERLAY ON HOVER */}
                <div className="absolute inset-0 bg-gradient-to-t from-maple-900/85 via-maple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col items-center justify-center px-4 text-center">
                  <span
                    className="text-cream text-[20px] italic translate-y-3 group-hover:translate-y-0 transition-transform duration-500 mb-2"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    {img.title}
                  </span>
                  <span
                    className="text-[9px] font-bold uppercase tracking-[0.2em] text-khaki-500 translate-y-3 group-hover:translate-y-0 transition-transform duration-500 delay-75 border-b border-khaki-500/50 pb-1"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    Watch on TikTok
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
