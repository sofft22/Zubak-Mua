"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    slug: "studio",
    name: "Studio Session Makeup",
    tagline: "Come to the chair, leave glowing.",
    description:
      "A full luxury glam session at the studio, tailored to suit your features, skin tone, and occasion.",
  },
  {
    slug: "home-service",
    name: "Home Service",
    tagline: "We bring the glam to your door.",
    description:
      "Full makeup artistry at your home, hotel, or venue for events, dinners, and bridal parties.",
  },
  {
    slug: "bridal",
    name: "Bridal Makeup",
    tagline: "Your wedding day, perfected.",
    description:
      "Luxury bridal artistry for white weddings, traditional ceremonies, and full-day bridal coverage.",
  },
  {
    slug: "training",
    name: "Training",
    tagline: "Learn the artistry.",
    description:
      "Professional, upgrade, and personal makeup classes designed to build skill and confidence.",
  },
];

export default function ServicesPage() {
  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      {/* PAGE HEADER */}
      <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-5 md:px-8 border-b border-maple-900/10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold">
            Services
          </p>
          <h1 className="font-serif text-[42px] sm:text-[56px] md:text-[68px] leading-[1.05] text-maple-900 font-medium">
            The Glam <span className="italic text-rust-500">Menu</span>
          </h1>
          <p className="font-sans mt-5 mx-auto max-w-xl text-[15px] md:text-[16px] text-maple-900/70 leading-relaxed">
            Choose a category below to explore details, pricing, and booking options.
          </p>
        </div>
      </section>

      {/* 4 CATEGORY CARDS */}
      <section className="py-16 md:py-24 px-5 md:px-8">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/services/${cat.slug}`}
              className="group flex flex-col justify-between bg-cream border border-maple-900/10 p-8 md:p-10 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(58,34,20,0.07)] hover:-translate-y-0.5"
            >
              <div>
                <p className="font-brand text-[10px] uppercase tracking-[0.22em] text-rust-500 font-semibold mb-2">
                  {cat.tagline}
                </p>
                <h2 className="font-serif text-[28px] md:text-[34px] text-maple-900 leading-tight font-medium mb-4">
                  {cat.name}
                </h2>
                <p className="font-sans text-[14px] text-maple-900/75 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-maple-900/10 flex items-center justify-between">
                <span className="font-brand text-[10px] font-bold uppercase tracking-[0.2em] text-maple-900 group-hover:text-rust-500 transition-colors">
                  View Options
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-maple-900/20 text-maple-900 transition-all group-hover:bg-rust-500 group-hover:border-rust-500 group-hover:text-cream">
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
