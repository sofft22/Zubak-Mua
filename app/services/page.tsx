"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    slug: "studio",
    name: "Studio Session Makeup",
    tagline: "Tailored to suit you",
    priceHint: "From ₦20,000",
    image: "/gallery-1.jpg",
    description:
      "A full luxury glam session at the studio — skin prep, tailored base, lashes, and a long-lasting finish ready for photos and events.",
  },
  {
    slug: "home-service",
    name: "Home Service",
    tagline: "We come to you",
    priceHint: "On request",
    image: "/gallery-2.jpg",
    description:
      "Full makeup artistry at your home, hotel, or venue. Ideal for birthdays, dinners, bridal parties, and busy schedules.",
  },
  {
    slug: "bridal",
    name: "Bridal Makeup",
    tagline: "Your wedding day, perfected",
    priceHint: "From ₦130,000",
    image: "/gallery-3.jpg",
    description:
      "Luxury bridal artistry for white weddings, traditional ceremonies, and all-inclusive full-day bridal coverage.",
  },
  {
    slug: "training",
    name: "Training",
    tagline: "Learn the artistry",
    priceHint: "From ₦30,000",
    image: "/gallery-4.jpg",
    description:
      "Professional, upgrade, and personal makeup classes designed to build technical skill, confidence, and industry-ready finishing.",
  },
];

export default function ServicesPage() {
  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      {/* EDITORIAL HEADER */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-10 border-b border-maple-900/10 overflow-hidden">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-rust-500 mb-4 font-semibold">
            Services
          </p>
          <h1 className="font-serif text-[46px] sm:text-[62px] md:text-[78px] leading-[1.02] font-medium tracking-tight">
            The Glam <span className="italic text-rust-500">Menu</span>
          </h1>
          <p className="font-sans mt-6 mx-auto max-w-lg text-[15px] md:text-[16px] text-maple-900/75 leading-[1.8]">
            Studio sessions, home service, bridal artistry, and professional training — crafted for your moment.
          </p>
        </div>
      </section>

      {/* LUXURY VISUAL CATEGORY GRID */}
      <section className="py-16 md:py-24 px-5 md:px-10">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/services/${cat.slug}`}
              className="group relative h-[420px] md:h-[500px] overflow-hidden rounded-lg bg-maple-900 block"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                unoptimized
                className="object-cover object-[center_25%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />

              {/* DARK MAPLE GRADIENT FOR HIERARCHY */}
              <div className="absolute inset-0 bg-gradient-to-t from-maple-900 via-maple-900/50 to-transparent" />

              {/* TOP PRICE HINT */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                <span className="font-brand text-[9px] uppercase tracking-[0.25em] text-cream/80 bg-maple-900/60 backdrop-blur px-3 py-1.5 border border-cream/15">
                  {cat.tagline}
                </span>
                <span className="font-brand text-[10px] font-bold uppercase tracking-[0.15em] text-cream bg-rust-500 px-3 py-1.5">
                  {cat.priceHint}
                </span>
              </div>

              {/* BOTTOM TITLE + DESCRIPTION + ARROW */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h2 className="font-serif text-[32px] md:text-[42px] text-cream leading-[1.05] font-medium mb-2">
                  {cat.name}
                </h2>
                <p className="font-sans text-[13px] md:text-[14px] text-khaki-100/85 leading-relaxed max-w-md mb-5">
                  {cat.description}
                </p>
                <div className="inline-flex items-center gap-2 font-brand text-[10px] font-bold uppercase tracking-[0.22em] text-rust-500 group-hover:text-cream transition-colors">
                  Explore Options
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* STRONG BOOKING CTA BANNER */}
      <section className="w-full bg-maple-900 pt-20 pb-16 md:pt-24 md:pb-20 px-6 md:px-12 border-t border-khaki-500/20 text-cream">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-rust-500 mb-4 font-semibold">
            Reserve Your Date
          </p>
          <h2 className="font-serif text-[38px] sm:text-[52px] md:text-[64px] leading-[1.04] font-medium mb-9">
            Ready for Your <span className="italic text-rust-500">Glam?</span>
          </h2>
          <div className="flex justify-center">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-none bg-rust-500 px-12 md:px-16 py-4 font-brand text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-rust-700 hover:scale-[1.02]"
            >
              Book Your Experience
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
