"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles, Clock } from "lucide-react";

const DATA: Record<string, any> = {
  studio: {
    title: "Studio Session Makeup",
    eyebrow: "Studio Sessions",
    subtitle: "Makeup looks tailored to suit you — choose your artist.",
    note: "Optional add-on: Gele Tying (+₦10,000) for either option.",
    items: [
      {
        id: "studio-head",
        name: "Studio Session Makeup — Head Artist",
        price: "₦30,000",
        description: "Makeup look tailored to suit you, applied by the head artist.",
      },
      {
        id: "studio-artist",
        name: "Studio Session Makeup — Studio Artist",
        price: "₦20,000",
        description: "Makeup look tailored to suit you, applied by our studio artist.",
      },
    ],
  },
  "home-service": {
    title: "Home Service",
    eyebrow: "On-Location",
    subtitle: "We bring the full glam experience to your door.",
    note: "Travel fee applies depending on your location.",
    items: [
      {
        id: "home-service",
        name: "Home Service Makeup",
        price: "On request",
        description: "Full makeup application at your home, hotel, or venue. Message us for a quote based on your area.",
      },
    ],
  },
  bridal: {
    title: "Bridal Makeup",
    eyebrow: "Bridal Artistry",
    subtitle: "Your wedding day, perfected.",
    note: "Touch-up and gele can be added separately to selected packages.",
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
          "White wedding makeup for church joining ceremony (~2 hrs). Does not include touch-up; touch-up can be added separately.",
      },
      {
        id: "bridal-traditional",
        name: "Traditional Wedding",
        price: "₦150,000",
        description:
          "Traditional wedding makeup look for traditional ceremony. Does not include Gele or touch-up; can be added separately.",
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
          "Refreshing and maintaining the bride’s existing makeup with minor corrections. Does not include creating a new makeup look. Waiting time applies.",
      },
    ],
  },
  training: {
    title: "Training",
    eyebrow: "Academy",
    subtitle: "Learn the artistry — from beginner to pro.",
    note: "Personal classes: 2 to 3 sessions recommended.",
    items: [
      {
        id: "training-professional",
        name: "Professional Makeup Training",
        price: "1 Month ₦100,000 · 2 Months ₦150,000 · 3 Months ₦180,000",
        description:
          "For complete beginners looking to build a strong foundation in makeup artistry and develop technical skills to work professionally. No prior experience required.",
      },
      {
        id: "training-upgrade",
        name: "Upgrade Class",
        price: "₦100,000 (2 weeks)",
        description:
          "For professionals already in the makeup industry looking to refine their skill.",
      },
      {
        id: "training-personal",
        name: "Personal Makeup Class",
        price: "₦30,000 / session",
        description:
          "If you are looking to create flawless makeup looks on yourself, this is for you. Charged per session — 2 to 3 sessions recommended (can add 2, 3, or 4+).",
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
        <h1 className="font-serif text-[36px] text-maple-900 mb-3">Category not found</h1>
        <Link
          href="/services"
          className="font-brand text-[11px] uppercase tracking-[0.2em] text-rust-500"
        >
          ← Back to Services
        </Link>
      </main>
    );
  }

  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      {/* BACK LINK + HEADER */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16 px-5 md:px-8 border-b border-maple-900/10">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-brand text-[10px] font-bold uppercase tracking-[0.2em] text-maple-900/60 hover:text-rust-500 transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Services
          </Link>

          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-3 font-semibold">
            {category.eyebrow}
          </p>
          <h1 className="font-serif text-[38px] sm:text-[50px] md:text-[60px] leading-[1.05] font-medium">
            {category.title}
          </h1>
          <p className="font-sans mt-4 max-w-xl text-[15px] text-maple-900/70 leading-relaxed">
            {category.subtitle}
          </p>
        </div>
      </section>

      {/* ITEMS */}
      <section className="py-14 md:py-20 px-5 md:px-8">
        <div className="mx-auto max-w-4xl flex flex-col gap-5">
          {category.items.map((item: any) => (
            <article
              key={item.id}
              className="bg-cream border border-maple-900/10 p-7 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="max-w-2xl">
                <h2 className="font-serif text-[24px] md:text-[28px] text-maple-900 font-medium mb-2">
                  {item.name}
                </h2>
                <p className="font-sans text-[14px] text-maple-900/75 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex md:flex-col items-center md:items-end justify-between gap-4 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-maple-900/10 md:pl-8">
                <span className="font-brand text-[15px] md:text-[16px] font-bold text-rust-500 text-right">
                  {item.price}
                </span>
                <Link
                  href={`/book?service=${item.id}`}
                  className="inline-flex items-center gap-2 bg-rust-500 px-6 py-3 font-brand text-[10px] font-bold uppercase tracking-[0.18em] text-cream hover:bg-rust-700 transition-all whitespace-nowrap"
                >
                  Book This
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* NOTE */}
        {category.note && (
          <div className="mx-auto max-w-4xl mt-8">
            <p className="flex items-center gap-2 font-sans text-[13px] text-maple-900/70 bg-khaki-100 border border-khaki-500/30 px-5 py-3">
              <Sparkles className="w-4 h-4 text-rust-500 shrink-0" />
              {category.note}
            </p>
          </div>
        )}
      </section>

    </main>
  );
}
