"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const DATA: Record<string, any> = {
  studio: {
    title: "Studio Session Makeup",
    eyebrow: "01 · Studio Sessions",
    subtitle: "Makeup looks tailored to suit you — choose your artist.",
    note: "Optional add-on: Gele Tying (+₦10,000) can be added at booking.",
    items: [
      {
        id: "studio-head",
        name: "Head Artist Session",
        price: "₦30,000",
        description: "Makeup look tailored to suit you, applied by the head artist.",
      },
      {
        id: "studio-artist",
        name: "Studio Artist Session",
        price: "₦20,000",
        description: "Makeup look tailored to suit you, applied by our studio artist.",
      },
    ],
  },
  "home-service": {
    title: "Home Service",
    eyebrow: "02 · On-Location",
    subtitle: "We bring the full glam experience to your door.",
    note: "Travel fee applies depending on your location.",
    items: [
      {
        id: "home-service",
        name: "Home Service Makeup",
        price: "On request",
        description:
          "Full makeup application at your home, hotel, or venue. Message us for a quote based on your area.",
      },
    ],
  },
  bridal: {
    title: "Bridal Makeup",
    eyebrow: "03 · Bridal Artistry",
    subtitle: "Your wedding day, perfected.",
    note: "Touch-up and gele can be added separately at booking.",
    items: [
      {
        id: "bridal-all-inclusive",
        name: "All-Inclusive Bridal Makeup",
        price: "₦200,000",
        description:
          "Full bridal makeup, change of look, touch-up for reception, and bridal gele styling for a single-day event.",
      },
      {
        id: "bridal-white",
        name: "White Wedding",
        price: "₦130,000",
        description:
          "White wedding makeup for church joining ceremony (~2 hrs). Touch-up can be added separately.",
      },
      {
        id: "bridal-traditional",
        name: "Traditional Wedding",
        price: "₦150,000",
        description:
          "Traditional wedding makeup look. Does not include Gele or touch-up; both can be added separately.",
      },
      {
        id: "bridal-change-look",
        name: "Change of Look",
        price: "₦20,000",
        description:
          "Changing of the eye look and/or lipstick for a different outfit or ceremony.",
      },
      {
        id: "bridal-touch-up",
        name: "Touch Up",
        price: "On request",
        description:
          "Refreshing and maintaining the bride’s existing makeup with minor corrections. Waiting time applies.",
      },
    ],
  },
  training: {
    title: "Training",
    eyebrow: "04 · Academy",
    subtitle: "Learn the artistry — from beginner to pro.",
    note: "Personal classes: 2 to 3 sessions recommended.",
    items: [
      {
        id: "training-professional",
        name: "Professional Makeup Training",
        price: "₦100,000 – ₦180,000",
        description:
          "For complete beginners looking to build a strong foundation in makeup artistry. No prior experience required. 1 Month ₦100k · 2 Months ₦150k · 3 Months ₦180k.",
      },
      {
        id: "training-upgrade",
        name: "Upgrade Class",
        price: "₦100,000",
        description:
          "2-week intensive for professionals already in the makeup industry looking to refine their skill.",
      },
      {
        id: "training-personal",
        name: "Personal Makeup Class",
        price: "₦30,000 / session",
        description:
          "Create flawless makeup looks on yourself. Charged per session — 2 to 3 sessions recommended.",
      },
    ],
  },
};

export default function ServiceSubcategoryPage() {
  const params = useParams();
  const slug = String(params?.slug || "");
  const category = DATA[slug];

  if (!category) {
    return (
      <main className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-[36px] text-maple-900 mb-4">Category not found</h1>
        <Link
          href="/services"
          className="font-brand text-[11px] uppercase tracking-[0.2em] text-rust-500 hover:text-maple-900 transition-colors"
        >
          ← Back to Services
        </Link>
      </main>
    );
  }

  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      {/* HEADER */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-10 border-b border-maple-900/10">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-brand text-[10px] font-bold uppercase tracking-[0.22em] text-maple-900/60 hover:text-rust-500 transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Services
          </Link>

          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold">
            {category.eyebrow}
          </p>
          <h1 className="font-serif text-[40px] sm:text-[52px] md:text-[64px] leading-[1.04] font-medium">
            {category.title}
          </h1>
          <p className="font-sans mt-5 max-w-xl text-[15px] md:text-[16px] text-maple-900/75 leading-[1.8]">
            {category.subtitle}
          </p>
        </div>
      </section>

      {/* EDITORIAL MENU LIST */}
      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="mx-auto max-w-5xl flex flex-col border-t border-maple-900/15">
          {category.items.map((item: any) => (
            <div
              key={item.id}
              className="border-b border-maple-900/15 py-9 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-baseline"
            >
              <div className="md:col-span-5">
                <h2 className="font-serif text-[24px] md:text-[30px] text-maple-900 leading-tight font-medium">
                  {item.name}
                </h2>
              </div>

              <div className="md:col-span-5">
                <p className="font-sans text-[14px] md:text-[15px] text-maple-900/75 leading-[1.8]">
                  {item.description}
                </p>
              </div>

              <div className="md:col-span-2 flex md:flex-col md:items-end items-center justify-between gap-3 pt-2 md:pt-0">
                <span className="font-brand text-[15px] md:text-[17px] font-bold text-rust-500 text-right leading-snug">
                  {item.price}
                </span>
                <Link
                  href={`/book?service=${item.id}`}
                  className="inline-flex items-center gap-1.5 font-brand text-[10px] font-bold uppercase tracking-[0.2em] text-maple-900 hover:text-rust-500 transition-colors whitespace-nowrap"
                >
                  Book
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* EDITORIAL NOTE */}
        {category.note && (
          <div className="mx-auto max-w-xl mt-14 md:mt-18 text-center">
            <div className="mx-auto w-10 h-[1px] bg-rust-500/50 mb-4" />
            <p className="font-serif text-[16px] md:text-[18px] italic text-maple-900/75 leading-relaxed">
              {category.note}
            </p>
          </div>
        )}
      </section>

    </main>
  );
}
