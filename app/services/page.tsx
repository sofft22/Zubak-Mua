"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Clock, ShieldCheck } from "lucide-react";

const SERVICES = [
  {
    slug: "studio",
    name: "Studio Session Makeup",
    tagline: "Come to the chair, leave glowing.",
    description:
      "A full luxury glam session at the studio — skin prep, perfect base, sculpted eyes, lashes, and a long-lasting finish ready for photos and events.",
    price: "from ₦—",
    duration: "1.5 – 2 hrs",
    includes: ["Skin prep & priming", "Premium long-wear products", "Lashes included", "Studio session"],
  },
  {
    slug: "home-service",
    name: "Home Service",
    tagline: "We bring the glam to your door.",
    description:
      "Full makeup artistry at your home, hotel, or venue. Ideal for birthdays, dinners, bridal parties, and busy schedules.",
    price: "from ₦—",
    duration: "1.5 – 2 hrs",
    includes: ["On-location setup", "Full glam application", "Lashes included", "Travel fee applies by area"],
  },
  {
    slug: "bridal",
    name: "Bridal Makeup",
    tagline: "Your wedding day, perfected.",
    description:
      "Luxury bridal makeup designed to last from ceremony to reception. Includes trial option, skin prep, waterproof base, and touch-up guidance.",
    price: "from ₦—",
    duration: "2.5 – 3 hrs",
    includes: ["Skin prep & priming", "Long-wear bridal base", "Lashes included", "Trial available on request"],
  },
  {
    slug: "training",
    name: "Training",
    tagline: "Learn the artistry.",
    description:
      "One-on-one or small-group makeup training covering skin prep, foundation matching, eyes, brows, lashes, and client-ready hygiene.",
    price: "from ₦—",
    duration: "Half / full day",
    includes: ["Hands-on practical", "Product knowledge", "Client consultation skills", "Certificate on completion"],
  },
];

export default function ServicesPage() {
  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      {/* PAGE HEADER */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 px-5 md:px-8 border-b border-maple-900/10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold">
            Services
          </p>
          <h1 className="font-serif text-[42px] sm:text-[56px] md:text-[72px] leading-[1.05] text-maple-900 font-medium">
            The Glam <span className="italic text-rust-500">Menu</span>
          </h1>
          <p className="font-sans mt-5 mx-auto max-w-xl text-[15px] md:text-[16px] text-maple-900/70 leading-relaxed">
            Studio sessions, home service, bridal artistry and professional training — choose the experience that fits your moment.
          </p>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="py-16 md:py-24 px-5 md:px-8">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="flex flex-col justify-between bg-cream border border-maple-900/10 p-8 md:p-10 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(58,34,20,0.06)]"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="font-brand text-[10px] uppercase tracking-[0.2em] text-rust-500 font-semibold mb-1">
                      {service.tagline}
                    </p>
                    <h2 className="font-serif text-[28px] md:text-[34px] text-maple-900 leading-tight font-medium">
                      {service.name}
                    </h2>
                  </div>
                  <span className="font-brand text-[12px] font-bold text-rust-500 whitespace-nowrap pt-1">
                    {service.price}
                  </span>
                </div>

                <p className="font-sans text-[14px] text-maple-900/70 leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="flex flex-col gap-2.5 mb-8">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 font-sans text-[13px] text-maple-900/80">
                      <Sparkles className="w-3.5 h-3.5 text-rust-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-maple-900/10 flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5 font-brand text-[10px] uppercase tracking-[0.15em] text-maple-900/60">
                  <Clock className="w-3.5 h-3.5" />
                  {service.duration}
                </span>

                <Link
                  href={`/book?service=${service.slug}`}
                  className="inline-flex items-center gap-2 bg-rust-500 px-7 py-3 font-brand text-[10px] font-bold uppercase tracking-[0.18em] text-cream transition-all hover:bg-rust-700 hover:scale-[1.02]"
                >
                  Book This
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* POLICY REMINDER + CTA */}
      <section className="bg-maple-900 text-cream py-16 md:py-20 px-5 md:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 text-khaki-500 font-brand text-[10px] uppercase tracking-[0.25em] mb-4">
            <ShieldCheck className="w-4 h-4 text-rust-500" />
            Booking Policy
          </div>
          <h2 className="font-serif text-[30px] sm:text-[40px] leading-tight mb-4">
            Ready to secure your <span className="italic text-rust-500">date?</span>
          </h2>
          <p className="font-sans text-[14px] text-khaki-100/80 max-w-xl mx-auto leading-relaxed mb-8">
            A 50% non-refundable deposit is required to confirm every booking. Rescheduling is possible with at least 48 hours&apos; notice.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center bg-rust-500 px-10 py-4 font-brand text-[11px] font-bold uppercase tracking-[0.2em] text-cream transition-all hover:bg-rust-700"
            >
              Book Your Experience
            </Link>
            <a
              href="https://wa.me/2349094471401"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-khaki-500/50 px-8 py-4 font-brand text-[11px] font-bold uppercase tracking-[0.2em] text-cream transition-all hover:bg-cream/10"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
