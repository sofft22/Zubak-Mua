"use client";

import Image from "next/image";

// 8 images total — using ONLY hero-1, hero-2, hero-3, reused to fill the full grid
const GALLERY_IMAGES = [
  { src: "/hero-1.jpg", title: "Signature Glam", size: "tall", fit: "object-cover object-[center_20%]" },
  { src: "/hero-2.jpg", title: "Soft Glam", size: "square", fit: "object-cover object-[center_20%]" },
  { src: "/hero-3.jpg", title: "Editorial Look", size: "tall", fit: "object-cover object-[center_20%]" },
  { src: "/hero-1.jpg", title: "Bridal Perfection", size: "square", fit: "object-cover object-[center_30%]" },
  { src: "/hero-2.jpg", title: "Everyday Radiance", size: "tall", fit: "object-cover object-[center_30%]" },
  { src: "/hero-3.jpg", title: "Timeless Beauty", size: "square", fit: "object-cover object-[center_30%]" },
  { src: "/hero-1.jpg", title: "Soft Glam Details", size: "square", fit: "object-cover object-[center_15%]" },
  { src: "/hero-2.jpg", title: "Bridal Finish", size: "tall", fit: "object-cover object-[center_15%]" },
];

export function Gallery() {
  return (
    <section id="gallery" className="w-full bg-background py-14 md:py-20 px-4 md:px-6 border-t border-maple-900/10">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 md:mb-10 text-center">
          <p
            className="text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-2 font-semibold"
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

        {/* MASONRY GRID — tight spacing, 8 images */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-1.5 md:gap-2 space-y-1.5 md:space-y-2">
          {GALLERY_IMAGES.map((img, idx) => (
            <div
              key={idx}
              className="group relative block w-full overflow-hidden rounded-lg break-inside-avoid border border-maple-900/5"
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

                {/* CLEAN WARM HOVER OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 hidden md:flex items-end justify-start p-4">
                  <span
                    className="text-cream text-[18px] italic translate-y-2 group-hover:translate-y-0 transition-transform duration-400"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    {img.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
