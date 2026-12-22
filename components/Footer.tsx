"use client";

import Link from "next/link";
import { useState } from "react";
import { LegalModal } from "./LegalModal";

const WHATSAPP_NUMBER = "2349094471401"; // Zabak Mua WhatsApp
const DEV_WHATSAPP = "2347072789513"; // Soft Dev WhatsApp
const INSTAGRAM_HANDLE = "zabak.mua";
const TIKTOK_HANDLE = "zabak.mua";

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

  const devWhatsappLink = `https://wa.me/${DEV_WHATSAPP}?text=${encodeURIComponent(
    "Hi Soft Dev! I'm messaging you from the Zabak Mua website."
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
    { label: "About", href: "/#about" },
    { label: "Reviews", href: "/#reviews" },
    { label: "FAQs", href: "/#faq" },
  ];

  return (
    <>
      <footer className="w-full bg-maple-900 pt-20 pb-10 px-6 md:pt-24 md:px-12 text-cream">
        <div className="mx-auto max-w-6xl">

          {/* MAIN FOOTER CARD */}
          <div className="bg-maple-800/60 border border-khaki-500/15 rounded-2xl p-8 md:p-12 mb-10">
            
            {/* 5-COLUMN GRID */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-y-12 gap-x-8">

              {/* Column 1: Brand */}
              <div className="col-span-2 md:col-span-1 flex flex-col items-start">
                <Link href="/" className="flex items-baseline mb-2">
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
                  Luxury Makeup Artistry
                </p>
              </div>

              {/* Column 2: Services */}
              <div className="flex flex-col gap-3">
                <h4
                  className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-rust-500"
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

              {/* Column 3: Explore */}
              <div className="flex flex-col gap-3">
                <h4
                  className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-rust-500"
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
              </div>

              {/* Column 4: Policies */}
              <div className="flex flex-col gap-3">
                <h4
                  className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-rust-500"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Policies
                </h4>

                <button
                  onClick={() => openLegal("policies")}
                  className="text-left text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  50% Deposit Policy
                </button>
                <button
                  onClick={() => openLegal("policies")}
                  className="text-left text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  Cancellation & Rescheduling
                </button>
                <button
                  onClick={() => openLegal("policies")}
                  className="text-left text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  Lateness & No-Show
                </button>
                <button
                  onClick={() => openLegal("policies")}
                  className="text-left text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  Booking Terms & Conditions
                </button>
                <button
                  onClick={() => openLegal("privacy")}
                  className="text-left text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  Privacy Policy
                </button>
              </div>

              {/* Column 5: Socials + WhatsApp */}
              <div className="flex flex-col gap-3">
                <h4
                  className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-rust-500"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Socials
                </h4>

                <a
                  href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors flex items-center gap-2"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  Instagram
                </a>

                <a
                  href={`https://tiktok.com/@${TIKTOK_HANDLE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors flex items-center gap-2"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  TikTok
                </a>

                <div className="mt-3 pt-3 border-t border-khaki-500/20 flex flex-col gap-1.5">
                  <span
                    className="text-[9px] uppercase tracking-[0.2em] text-khaki-500/70"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    WhatsApp
                  </span>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] text-khaki-100/85 hover:text-cream transition-colors font-medium"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    +234 909 447 1401
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="flex flex-col items-center justify-between gap-3 md:flex-row pt-2">
            <p
              className="text-[9px] md:text-[10px] uppercase tracking-[0.1em] text-center md:text-left text-khaki-500/70"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              © {new Date().getFullYear()} Zabak Mua. All rights reserved.
            </p>

            <a
              href={devWhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] md:text-[10px] uppercase tracking-[0.12em] text-khaki-500/60 hover:text-cream transition-colors italic"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Built by Soft Dev
            </a>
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
