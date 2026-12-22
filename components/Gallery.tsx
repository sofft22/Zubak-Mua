"use client";

import Image from "next/image";

const GALLERY_IMAGES = [
  {
    src: "/hero-1.jpg",
    title: "Signature Bridal",
    subtitle: "Soft Glam · Editorial",
    fit: "object-cover object-[center_20%]",
    wide: true,
  },
  {
    src: "/hero-2.jpg",
    title: "Soft Glam",
    subtitle: "Everyday Radiance",
    fit: "object-cover object-[center_25%]",
    wide: false,
  },
  {
    src: "/hero-3.jpg",
    title: "Editorial Beauty",
    subtitle: "Photoshoot Ready",
    fit: "object-cover object-[center_20%]",
    wide: false,
  },
  {
    src: "/hero-2.jpg",
    title: "Bridal Finish",
    subtitle: "Long-Lasting",
    fit: "object-cover object-[center_30%]",
    wide: false,
  },
  {
    src: "/hero-3.jpg",
    title: "Timeless Look",
    subtitle: "Editorial Glam",
    fit: "object-cover object-[center_30%]",
    wide: false,
  },
  {
    src: "/hero-1.jpg",
    title: "Perfected Skin",
    subtitle: "Luxury Artistry",
    fit: "object-cover object-[center_15%]",
    wide: true,
  },
];

export function Gallery() {
  return (
    <section
      id="gallery"
      className="w-full bg-background py-14 md:py-20 px-4 md:px-6 border-t border-maple-900/10"
    >
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-8 md:mb-10 text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-2 font-semibold">
            Portfolio
          </p>
          <h2 className="font-serif text-[34px] sm:text-[44px] md:text-[50px] text-maple-900 leading-tight font-medium">
            The Style <span className="italic text-rust-500">Edit</span>
          </h2>
        </div>

        {/* EDITORIAL GRID: BIG → 2 SIDE BY SIDE → 2 SIDE BY SIDE → BIG */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-2 md:gap-2.5">
          {GALLERY_IMAGES.map((img, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-lg bg-maple-900 ${
                img.wide ? "col-span-2 aspect-[16/9] md:aspect-[21/10]" : "col-span-1 aspect-[4/5]"
              }`}
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                unoptimized={true}
                className={`${img.fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.05]`}
              />

              {/* CLEAN HOVER CAPTION — NO OUTLINE */}
              <div className="absolute inset-0 bg-gradient-to-t from-maple-900/85 via-maple-900/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-5">
                <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-0.5">
                  {img.subtitle}
                </span>
                <span className="font-serif text-cream text-[20px] italic leading-tight">
                  {img.title}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
