"use client";

import Image from "next/image";

const GALLERY_IMAGES = [
  {
    src: "/hero-1.jpg",
    title: "Signature Bridal",
    subtitle: "Soft Glam · Editorial",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/hero-2.jpg",
    title: "Soft Glam",
    subtitle: "Everyday Radiance",
    fit: "object-cover object-[center_25%]",
  },
  {
    src: "/hero-3.jpg",
    title: "Editorial Beauty",
    subtitle: "Photoshoot Ready",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/gallery-1.jpg",
    title: "Bridal Finish",
    subtitle: "Long-Lasting",
    fit: "object-cover object-[center_25%]",
  },
  {
    src: "/gallery-2.jpg",
    title: "Timeless Look",
    subtitle: "Editorial Glam",
    fit: "object-cover object-[center_25%]",
  },
  {
    src: "/gallery-3.jpg",
    title: "Perfected Skin",
    subtitle: "Luxury Artistry",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/gallery-4.jpg",
    title: "Bridal Radiance",
    subtitle: "Wedding Day Glam",
    fit: "object-cover object-[center_20%]",
  },
  {
    src: "/gallery-5.jpg",
    title: "Luminous Glow",
    subtitle: "Soft Glam",
    fit: "object-cover object-[center_25%]",
  },
  {
    src: "/gallery-6.jpg",
    title: "Golden Hour",
    subtitle: "Editorial Finish",
    fit: "object-cover object-[center_20%]",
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

        <div className="flex flex-col gap-2 md:gap-2.5">

          {/* ROW 1: BIG FULL WIDTH */}
          <div className="relative w-full h-[340px] sm:h-[440px] md:h-[540px] overflow-hidden rounded-lg bg-maple-900 group">
            <Image
              src={GALLERY_IMAGES[0].src}
              alt={GALLERY_IMAGES[0].title}
              fill
              unoptimized
              className={`${GALLERY_IMAGES[0].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-6">
              <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-1">
                {GALLERY_IMAGES[0].subtitle}
              </span>
              <span className="font-serif text-cream text-[24px] italic leading-tight">
                {GALLERY_IMAGES[0].title}
              </span>
            </div>
          </div>

          {/* ROW 2: 2 SIDE BY SIDE */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[1, 2].map((idx) => (
              <div
                key={idx}
                className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-lg bg-maple-900 group"
              >
                <Image
                  src={GALLERY_IMAGES[idx].src}
                  alt={GALLERY_IMAGES[idx].title}
                  fill
                  unoptimized
                  className={`${GALLERY_IMAGES[idx].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.05]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-5">
                  <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-0.5">
                    {GALLERY_IMAGES[idx].subtitle}
                  </span>
                  <span className="font-serif text-cream text-[20px] italic leading-tight">
                    {GALLERY_IMAGES[idx].title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ROW 3: 2 SIDE BY SIDE */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[3, 4].map((idx) => (
              <div
                key={idx}
                className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-lg bg-maple-900 group"
              >
                <Image
                  src={GALLERY_IMAGES[idx].src}
                  alt={GALLERY_IMAGES[idx].title}
                  fill
                  unoptimized
                  className={`${GALLERY_IMAGES[idx].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.05]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-5">
                  <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-0.5">
                    {GALLERY_IMAGES[idx].subtitle}
                  </span>
                  <span className="font-serif text-cream text-[20px] italic leading-tight">
                    {GALLERY_IMAGES[idx].title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ROW 4: BIG FULL WIDTH */}
          <div className="relative w-full h-[340px] sm:h-[440px] md:h-[540px] overflow-hidden rounded-lg bg-maple-900 group">
            <Image
              src={GALLERY_IMAGES[5].src}
              alt={GALLERY_IMAGES[5].title}
              fill
              unoptimized
              className={`${GALLERY_IMAGES[5].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-6">
              <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-1">
                {GALLERY_IMAGES[5].subtitle}
              </span>
              <span className="font-serif text-cream text-[24px] italic leading-tight">
                {GALLERY_IMAGES[5].title}
              </span>
            </div>
          </div>

          {/* ROW 5: 2 SIDE BY SIDE */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[6, 7].map((idx) => (
              <div
                key={idx}
                className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-lg bg-maple-900 group"
              >
                <Image
                  src={GALLERY_IMAGES[idx].src}
                  alt={GALLERY_IMAGES[idx].title}
                  fill
                  unoptimized
                  className={`${GALLERY_IMAGES[idx].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.05]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-5">
                  <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-0.5">
                    {GALLERY_IMAGES[idx].subtitle}
                  </span>
                  <span className="font-serif text-cream text-[20px] italic leading-tight">
                    {GALLERY_IMAGES[idx].title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ROW 6: BIG FULL WIDTH */}
          <div className="relative w-full h-[340px] sm:h-[440px] md:h-[540px] overflow-hidden rounded-lg bg-maple-900 group">
            <Image
              src={GALLERY_IMAGES[8].src}
              alt={GALLERY_IMAGES[8].title}
              fill
              unoptimized
              className={`${GALLERY_IMAGES[8].fit} transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maple-900/80 via-maple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex flex-col justify-end p-6">
              <span className="font-brand text-[8px] uppercase tracking-[0.22em] text-khaki-500 mb-1">
                {GALLERY_IMAGES[8].subtitle}
              </span>
              <span className="font-serif text-cream text-[24px] italic leading-tight">
                {GALLERY_IMAGES[8].title}
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
