"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    number: "01",
    slug: "studio",
    name: "Studio Session Makeup",
    tagline: "Tailored to suit you",
    description:
      "A full luxury glam session at the studio — skin prep, tailored base, lashes, and a long-lasting finish ready for photos and events.",
  },
  {
    number: "02",
    slug: "home-service",
    name: "Home Service",
    tagline: "We come to you",
    description:
      "Full makeup artistry at your home, hotel, or venue. Ideal for birthdays, dinners, bridal parties, and busy schedules.",
  },
  {
    number: "03",
    slug: "bridal",
    name: "Bridal Makeup",
    tagline: "Your wedding day, perfected",
    description:
      "Luxury bridal artistry for white weddings, traditional ceremonies, and all-inclusive full-day bridal coverage.",
  },
  {
    number: "04",
    slug: "training",
    name: "Training",
    tagline: "Learn the artistry",
    description:
      "Professional, upgrade, and personal makeup classes designed to build technical skill, confidence, and industry-ready finishing.",
  },
];

export default function ServicesPage() {
  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      {/* PAGE HEADER */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-10 border-b border-maple-900/10">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold">
            Services
          </p>
          <h1 className="font-serif text-[42px] sm:text-[56px] md:text-[68px] leading-[1.04] font-medium">
            The Glam <span className="italic text-rust-500">Menu</span>
          </h1>
          <p className="font-sans mt-6 mx-auto max-w-xl text-[15px] md:text-[16px] text-maple-900/75 leading-[1.8]">
            Choose a category below to explore options, details, and booking availability.
          </p>
        </div>
      </section>

      {/* EDITORIAL CATEGORY LIST — NO BOXY CARDS */}
      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="mx-auto max-w-5xl flex flex-col border-t border-maple-900/15">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/services/${cat.slug}`}
              className="group border-b border-maple-900/15 py-10 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start transition-colors hover:bg-cream/40 px-2 md:px-4 -mx-2 md:-mx-4"
            >
              <div className="md:col-span-2 flex items-center md:items-start gap-3">
                <span className="font-brand text-[10px] tracking-[0.2em] text-rust-500">
                  {cat.number}
                </span>
              </div>

              <div className="md:col-span-6">
                <p className="font-brand text-[10px] uppercase tracking-[0.25em] text-rust-500 font-semibold mb-2">
                  {cat.tagline}
                </p>
                <h2 className="font-serif text-[30px] sm:text-[38px] md:text-[44px] text-maple-900 leading-[1.06] font-medium">
                  {cat.name}
                </h2>
              </div>

              <div className="md:col-span-3">
                <p className="font-sans text-[14px] text-maple-900/75 leading-[1.8]">
                  {cat.description}
                </p>
              </div>

              <div className="md:col-span-1 flex md:justify-end items-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maple-900/20 text-maple-900 transition-all group-hover:bg-rust-500 group-hover:border-rust-500 group-hover:text-cream">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BOTTOM BOOKING CTA */}
      <section className="w-full bg-maple-900 pt-20 pb-16 md:pt-24 md:pb-20 px-6 md:px-12 border-t border-khaki-500/20 text-cream">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold">
            Reserve Your Date
          </p>
          <h2 className="font-serif text-[36px] sm:text-[48px] md:text-[60px] leading-[1.05] font-medium mb-9">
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
