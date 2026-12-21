"use client";

import Link from "next/link";
import { useState } from "react";
import { LegalModal } from "./LegalModal";

const WHATSAPP_NUMBER = "447393157901";
const CITY = "Plymouth";
const INSTAGRAM_HANDLE = "zabak.mua"; // update if different
const TIKTOK_HANDLE = "zabak.mua";    // update if different

export function Footer() {
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalType, setLegalType] = useState<"policies" | "privacy" | null>(null);

  const openLegal = (type: "policies" | "privacy") => {
    setLegalType(type);
    setLegalModalOpen(true);
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Zabak Mua! I have a question about booking a glam session."
  )}`;

  const SERVICE_LINKS = [
    { label: "Bridal Glam", href: "/services?category=bridal" },
    { label: "Editorial & Photoshoot", href: "/services?category=editorial" },
    { label: "Soft Glam / Everyday", href: "/services?category=soft-glam" },
    { label: "Lashes & Brows", href: "/services?category=lashes" },
    { label: "View all services →", href: "/services" },
  ];

  const INFO_LINKS = [
    { label: "Book Your Experience", href: "/book" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Reviews", href: "/#reviews" },
    { label: "About", href: "/#about" },
    { label: "FAQs", href: "/#faq" },
  ];

  return (
    <>
      <footer className="w-full bg-maple-900 pt-20 pb-10 px-6 md:pt-24 md:px-12 text-cream">
        <div className="mx-auto max-w-7xl">

          {/* TOP ROW: 4 columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 pb-16 border-b border-khaki-500/20">

            {/* Column 1: Brand + Location */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-start">
              <Link href="/" className="flex items-baseline mb-3">
                <span
                  className="text-[24px] uppercase leading-none tracking-[0.15em] text-cream"
                  style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 600 }}
                >
                  Zabak Mua
                </span>
              </Link>
              <p
                className="text-[10px] uppercase tracking-[0.15em] mt-1 text-khaki-500"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Luxury Makeup Artistry · {CITY}
              </p>

              {/* LOCATION BLOCK */}
              <div className="mt-6 pt-5 border-t border-khaki-500/20 w-full">
                <h4
                  className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 text-rust-500"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Location
                </h4>
                <p className="text-[12px] text-khaki-100/80 leading-relaxed" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
                  Based in {CITY}, UK.<br />
                  Mobile service available on request.
                </p>
              </div>
            </div>

            {/* Column 2: Services */}
            <div className="flex flex-col gap-3">
              <h4
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 text-rust-500"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Services
              </h4>
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Column 3: Info + Socials */}
            <div className="flex flex-col gap-3">
              <h4
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 text-rust-500"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Explore
              </h4>
              {INFO_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {item.label}
                </Link>
              ))}

              <div className="mt-4 border-t border-khaki-500/20 pt-4 flex flex-col gap-2">
                <a
                  href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  Instagram
                </a>
                <a
                  href={`https://tiktok.com/@${TIKTOK_HANDLE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  TikTok
                </a>
              </div>
            </div>

            {/* Column 4: Contact + Policies */}
            <div className="flex flex-col gap-3">
              <h4
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 text-rust-500"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Contact & Policies
              </h4>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-khaki-100/80 hover:text-cream transition-colors"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                WhatsApp Us
              </a>

              {/* POLICY SUMMARY */}
              <div className="mt-3 pt-4 border-t border-khaki-500/20">
                <p className="text-[11px] text-khaki-100/70 leading-relaxed" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
                  <strong className="text-cream font-semibold">Deposit:</strong> 50% required to secure booking.<br />
                  <strong className="text-cream font-semibold">Cancellation:</strong> Non-refundable.
                </p>
              </div>
            </div>

          </div>

          {/* DM PROMPT & LEGAL */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-b border-khaki-500/20">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-[16px] text-cream/90 hover:text-cream transition-colors"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Have any questions? Send a DM
              <span className="text-maple-900 bg-cream/10 rounded-full p-1.5 group-hover:bg-rust-500 group-hover:text-cream transition-all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </span>
            </a>

            <div className="flex gap-6">
              <button
                onClick={() => openLegal("policies")}
                className="text-[10px] uppercase tracking-[0.18em] text-khaki-500 hover:text-cream transition-colors"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Terms & Policies
              </button>
              <button
                onClick={() => openLegal("privacy")}
                className="text-[10px] uppercase tracking-[0.18em] text-khaki-500 hover:text-cream transition-colors"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Privacy
              </button>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="flex flex-col items-center justify-between pt-6 gap-3 md:flex-row">
            <p
              className="text-[9px] md:text-[10px] uppercase tracking-[0.1em] text-center md:text-left text-khaki-500/70"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              © {new Date().getFullYear()} Zabak Mua. All rights reserved.
            </p>
            <p
              className="text-[9px] md:text-[10px] uppercase tracking-[0.1em] text-khaki-500/60 italic"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Your Glam, Perfected.
            </p>
          </div>

        </div>
      </footer>

      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        type={legalType}
      />
    </>
  );
}
