"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    slug: "studio",
    name: "Studio Session Makeup",
    tagline: "Tailored to suit you",
    description:
      "A full luxury glam session at the studio — skin prep, tailored base, lashes, and a long-lasting finish ready for photos and events.",
  },
  {
    slug: "home-service",
    name: "Home Service",
    tagline: "We come to you",
    description:
      "Full makeup artistry at your home, hotel, or venue. Ideal for birthdays, dinners, bridal parties, and busy schedules.",
  },
  {
    slug: "bridal",
    name: "Bridal Makeup",
    tagline: "Your wedding day, perfected",
    description:
      "Luxury bridal artistry for white weddings, traditional ceremonies, and all-inclusive full-day bridal coverage.",
  },
  {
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

      {/* CATEGORY CARDS */}
      <section className="py-20 md:py-32 px-6 md:px-10">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/services/${cat.slug}`}
              className="group flex flex-col justify-between bg-cream border border-maple-900/10 p-8 md:p-11 transition-all duration-300 hover:shadow-[0_16px_50px_rgba(58,34,20,0.07)] hover:-translate-y-0.5"
            >
              <div>
                <p className="font-brand text-[10px] uppercase tracking-[0.25em] text-rust-500 font-semibold mb-3">
                  {cat.tagline}
                </p>
                <h2 className="font-serif text-[30px] md:text-[38px] text-maple-900 leading-[1.08] font-medium mb-4">
                  {cat.name}
                </h2>
                <p className="font-sans text-[14px] md:text-[15px] text-maple-900/75 leading-[1.8]">
                  {cat.description}
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-maple-900/10 flex items-center justify-between">
                <span className="font-brand text-[10px] font-bold uppercase tracking-[0.22em] text-maple-900 group-hover:text-rust-500 transition-colors">
                  View Options
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maple-900/20 text-maple-900 transition-all group-hover:bg-rust-500 group-hover:border-rust-500 group-hover:text-cream">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}
