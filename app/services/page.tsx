"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    number: "01",
    slug: "studio",
    name: "Studio Session Makeup",
    priceHint: "From ₦20,000",
    description:
      "A full luxury glam session at the studio — skin prep, tailored base, lashes, and a long-lasting finish ready for photos and events.",
  },
  {
    number: "02",
    slug: "home-service",
    name: "Home Service",
    priceHint: "On request",
    description:
      "Full makeup artistry at your home, hotel, or venue. Ideal for birthdays, dinners, bridal parties, and busy schedules.",
  },
  {
    number: "03",
    slug: "bridal",
    name: "Bridal Makeup",
    priceHint: "From ₦130,000",
    description:
      "Luxury bridal artistry for white weddings, traditional ceremonies, and all-inclusive full-day bridal coverage.",
  },
  {
    number: "04",
    slug: "training",
    name: "Training",
    priceHint: "From ₦30,000",
    description:
      "Professional, upgrade, and personal makeup classes designed to build technical skill, confidence, and industry-ready finishing.",
  },
];

const BRIDAL_ENQUIRY_URL =
  "https://wa.me/2349050259268?text=" +
  encodeURIComponent("Hi Zabak Mua! I have a question about bridal makeup before booking.");

export default function ServicesPage() {
  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      {/* HERO BANNER */}
      <section
        id="services-hero"
        className="relative w-full h-[52vh] md:h-[64vh] min-h-[400px] bg-maple-900 overflow-hidden"
      >
        <Image
          src="/hero.jpeg"
          alt="Zabak Mua Services"
          fill
          priority
          className="object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maple-900/90 via-maple-900/40 to-maple-900/20" />
        <div className="relative z-10 flex h-full items-center justify-center px-6 md:px-10">
          <h1 className="font-serif text-[46px] sm:text-[64px] md:text-[80px] text-cream leading-[1.02] font-medium tracking-tight text-center drop-shadow-[0_2px_20px_rgba(58,34,20,0.55)]">
            The Glam <span className="italic text-rust-500">Menu</span>
          </h1>
        </div>
      </section>

      {/* CATEGORY LIST */}
      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="mx-auto max-w-5xl flex flex-col border-t border-maple-900/15">
          {CATEGORIES.map((cat) => (
            <div key={cat.slug} className="border-b border-maple-900/15">
              <Link
                href={`/book?category=${cat.slug}`}
                className="group py-10 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start transition-colors hover:bg-cream/50 px-3 md:px-5 -mx-3 md:-mx-5"
              >
                <div className="md:col-span-1 flex items-center md:items-start justify-between md:justify-start">
                  <span className="font-brand text-[11px] tracking-[0.22em] text-rust-500 font-semibold">
                    {cat.number}
                  </span>
                  <span className="md:hidden font-brand text-[10px] font-bold uppercase tracking-[0.15em] text-maple-900/60">
                    {cat.priceHint}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <h2 className="font-serif text-[30px] sm:text-[38px] md:text-[44px] text-maple-900 leading-[1.06] font-medium">
                    {cat.name}
                  </h2>
                </div>

                <div className="md:col-span-4">
                  <p className="font-sans text-[14px] text-maple-900/75 leading-[1.8]">
                    {cat.description}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:flex-col md:items-end items-center justify-between gap-3 pt-2 md:pt-0">
                  <span className="hidden md:inline-block font-brand text-[10px] font-bold uppercase tracking-[0.15em] text-maple-900/60 text-right">
                    {cat.priceHint}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maple-900/20 text-maple-900 transition-all group-hover:bg-rust-500 group-hover:border-rust-500 group-hover:text-cream shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>

              {/* BRIDAL ENQUIRY LINK */}
              {cat.slug === "bridal" && (
                <div className="pb-6 px-3 md:px-5 -mt-4">
                  <a
                    href={BRIDAL_ENQUIRY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-brand text-[10px] font-bold uppercase tracking-[0.18em] text-rust-500 hover:text-maple-900 transition-colors"
                  >
                    Bridal Enquiry → Ask questions before booking
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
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
