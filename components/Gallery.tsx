"use client";

import Image from "next/image";

// 6 images — hero-1, hero-2, hero-3 reused twice with different crops for a lookbook feel
const GALLERY_IMAGES = [
  {
    src: "/hero-1.jpg",
    title: "Signature Bridal",
    subtitle: "Soft Glam · Editorial",
    span: "md:col-span-5 md:row-span-2",
    aspect: "aspect-[3/4] md:aspect-auto md:h-full",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/hero-2.jpg",
    title: "Soft Glam",
    subtitle: "Everyday Radiance",
    span: "md:col-span-4 md:row-span-1",
    aspect: "aspect-[4/5] md:aspect-auto md:h-full",
    fit: "object-cover object-[center_25%]",
  },
  {
    src: "/hero-3.jpg",
    title: "Editorial Beauty",
    subtitle: "Photoshoot Ready",
    span: "md:col-span-3 md:row-span-1",
    aspect: "aspect-[4/5] md:aspect-auto md:h-full",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/hero-2.jpg",
    title: "Bridal Finish",
    subtitle: "Long-Lasting",
    span: "md:col-span-3 md:row-span-1",
    aspect: "aspect-square md:aspect-auto md:h-full",
    fit: "object-cover object-[center_30%]",
  },
  {
    src: "/hero-3.jpg",
    title: "Timeless Look",
    subtitle: "Editorial Glam",
    span: "md:col-span-4 md:row-span-1",
    aspect: "aspect-square md:aspect-auto md:h-full",
    fit: "object-cover object-[center_30%]",
  },
  {
    src: "/hero-1.jpg",
    title: "Perfected Skin",
    subtitle: "Luxury Artistry",
    span: "md:col-span-6 md:row-span-1",
    aspect: "aspect-[16/10] md:aspect-auto md:h-[260px] lg:h-[300px]",
    fit: "object-cover object-[center_15%]",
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

        {/* EDITORIAL ASYMMETRIC LOOKBOOK GRID */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-2 md:gap-2.5">
          {GALLERY_IMAGES.map((img, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-lg border border-maple-900/10 bg-maple-900 ${img.span} ${img.aspect} ${
                idx === 0 ? "col-span-2" : "col-span-1"
              }`}
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                unoptimized={true}
                className={`${img.fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.06]`}
              />

              {/* EDITORIAL CAPTION OVERLAY ON HOVER */}
              <div className="absolute inset-0 bg-gradient-to-t from-maple-900/85 via-maple-900/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-4">
                <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-0.5">
                  {img.subtitle}
                </span>
                <span className="font-serif text-cream text-[18px] italic leading-tight">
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
