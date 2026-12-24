"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

const DATA: Record<string, any> = {
  studio: {
    title: "Studio Session Makeup",
    eyebrow: "Studio Sessions",
    subtitle: "Makeup looks tailored to suit you — choose your artist.",
    image: "/gallery-1.jpg",
    note: "Optional add-on: Gele Tying (+₦10,000) can be added at booking.",
    items: [
      {
        id: "studio-head",
        name: "Studio Session Makeup — Head Artist",
        price: "₦30,000",
        description: "Makeup look tailored to suit you, applied by the head artist.",
        features: ["Skin prep & priming", "Tailored glam look", "Lashes included", "Head artist application"],
      },
      {
        id: "studio-artist",
        name: "Studio Session Makeup — Studio Artist",
        price: "₦20,000",
        description: "Makeup look tailored to suit you, applied by our studio artist.",
        features: ["Skin prep & priming", "Tailored glam look", "Lashes included", "Studio artist application"],
      },
    ],
  },
  "home-service": {
    title: "Home Service",
    eyebrow: "On-Location",
    subtitle: "We bring the full glam experience to your door.",
    image: "/gallery-2.jpg",
    note: "Travel fee applies depending on your location.",
    items: [
      {
        id: "home-service",
        name: "Home Service Makeup",
        price: "On request",
        description:
          "Full makeup application at your home, hotel, or venue. Message us for a quote based on your area.",
        features: ["On-location setup", "Full glam application", "Lashes included", "Travel fee by area"],
      },
    ],
  },
  bridal: {
    title: "Bridal Makeup",
    eyebrow: "Bridal Artistry",
    subtitle: "Your wedding day, perfected.",
    image: "/gallery-3.jpg",
    note: "Touch-up and gele can be added separately at booking.",
    items: [
      {
        id: "bridal-all-inclusive",
        name: "All-Inclusive Bridal Makeup",
        price: "₦200,000",
        description:
          "Full bridal makeup, change of look, touch-up for reception, and bridal gele styling for a single-day event.",
        features: ["Full bridal makeup", "Change of look", "Reception touch-up", "Bridal gele styling"],
      },
      {
        id: "bridal-white",
        name: "White Wedding",
        price: "₦130,000",
        description:
          "White wedding makeup for church joining ceremony (~2 hrs). Does not include touch-up; can be added separately.",
        features: ["Church ceremony makeup", "Long-wear base", "Lashes included", "~2 hours"],
      },
      {
        id: "bridal-traditional",
        name: "Traditional Wedding",
        price: "₦150,000",
        description:
          "Traditional wedding makeup look. Does not include Gele or touch-up; both can be added separately.",
        features: ["Traditional bridal glam", "Rich cultural finish", "Lashes included", "Add gele / touch-up"],
      },
      {
        id: "bridal-change-look",
        name: "Change of Look",
        price: "₦20,000",
        description:
          "Changing of the eye look and/or lipstick for a different outfit or ceremony.",
        features: ["Eye look switch", "Lipstick change", "Quick refresh", "Photo-ready"],
      },
      {
        id: "bridal-touch-up",
        name: "Touch Up",
        price: "On request",
        description:
          "Refreshing and maintaining the bride’s existing makeup with minor corrections. Waiting time applies.",
        features: ["Makeup refresh", "Minor corrections", "Maintains existing look", "Waiting time applies"],
      },
    ],
  },
  training: {
    title: "Training",
    eyebrow: "Academy",
    subtitle: "Learn the artistry — from beginner to pro.",
    image: "/gallery-4.jpg",
    note: "Personal classes: 2 to 3 sessions recommended.",
    items: [
      {
        id: "training-professional",
        name: "Professional Makeup Training",
        price: "₦100,000 – ₦180,000",
        description:
          "For complete beginners looking to build a strong foundation in makeup artistry and develop technical skills to work professionally. No prior experience required.",
        features: ["1 Month — ₦100,000", "2 Months — ₦150,000", "3 Months — ₦180,000", "Hands-on practical"],
      },
      {
        id: "training-upgrade",
        name: "Upgrade Class",
        price: "₦100,000",
        description:
          "For professionals already in the makeup industry looking to refine their skill.",
        features: ["2 weeks intensive", "Advanced refinement", "Industry finishing", "Certificate"],
      },
      {
        id: "training-personal",
        name: "Personal Makeup Class",
        price: "₦30,000 / session",
        description:
          "If you are looking to create flawless makeup looks on yourself, this is for you. Charged per session — 2 to 3 sessions recommended.",
        features: ["1 Session — ₦30,000", "Add 2, 3 or 4+ sessions", "Personalized to your face", "Product guidance"],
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
          className="font-brand text-[11px] uppercase tracking-[0.2em] text-rust-500"
        >
          ← Back to Services
        </Link>
      </main>
    );
  }

  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      {/* SPLIT VISUAL HERO */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 px-6 md:px-10 border-b border-maple-900/10">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          
          <div className="md:col-span-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-brand text-[10px] font-bold uppercase tracking-[0.22em] text-maple-900/60 hover:text-rust-500 transition-colors mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Services
            </Link>

            <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-rust-500 mb-3 font-semibold">
              {category.eyebrow}
            </p>
            <h1 className="font-serif text-[44px] sm:text-[56px] md:text-[64px] leading-[1.02] font-medium">
              {category.title}
            </h1>
            <p className="font-sans mt-5 max-w-md text-[15px] md:text-[16px] text-maple-900/75 leading-[1.8]">
              {category.subtitle}
            </p>
          </div>

          <div className="md:col-span-6 relative h-[320px] sm:h-[420px] md:h-[460px] overflow-hidden rounded-lg bg-maple-900">
            <Image
              src={category.image}
              alt={category.title}
              fill
              unoptimized
              className="object-cover object-[center_25%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maple-900/50 via-transparent to-transparent" />
          </div>

        </div>
      </section>

      {/* SERVICE OPTIONS */}
      <section className="py-16 md:py-24 px-5 md:px-10">
        <div className="mx-auto max-w-5xl flex flex-col gap-6">
          {category.items.map((item: any) => (
            <article
              key={item.id}
              className="bg-cream border border-maple-900/10 p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-7">
                <h2 className="font-serif text-[26px] md:text-[32px] text-maple-900 leading-tight font-medium mb-3">
                  {item.name}
                </h2>
                <p className="font-sans text-[14px] md:text-[15px] text-maple-900/75 leading-[1.8] mb-5">
                  {item.description}
                </p>
                {item.features && (
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {item.features.map((f: string) => (
                      <span
                        key={f}
                        className="inline-flex items-center gap-1.5 font-sans text-[12.5px] text-maple-900/80"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-rust-500 shrink-0" />
                        {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="md:col-span-5 flex md:flex-col md:items-end justify-between items-center gap-4 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-maple-900/10 md:pl-8">
                <span className="font-brand text-[20px] md:text-[22px] font-bold text-rust-500 text-right">
                  {item.price}
                </span>
                <Link
                  href={`/book?service=${item.id}`}
                  className="inline-flex items-center gap-2 bg-rust-500 px-7 py-3.5 font-brand text-[10px] font-bold uppercase tracking-[0.2em] text-cream hover:bg-rust-700 transition-all whitespace-nowrap"
                >
                  Book This
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* EDITORIAL NOTE */}
        {category.note && (
          <div className="mx-auto max-w-xl mt-14 text-center">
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
