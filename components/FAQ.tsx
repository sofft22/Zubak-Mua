"use client";

import { useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    question: "How do I secure an appointment?",
    answer:
      "All appointments must be booked in advance via our booking page or WhatsApp. Your appointment is only confirmed once the required 50% booking deposit has been received. The remaining balance is paid on the day of your appointment.",
  },
  {
    question: "What is your cancellation and lateness policy?",
    answer:
      "We require at least 48 hours' notice for cancellations or rescheduling to transfer your deposit. A 15-minute grace period is allowed for lateness; however, arriving later than this may result in a lateness fee, or your appointment being shortened, rescheduled, or cancelled. All deposits are non-refundable.",
  },
  {
    question: "How should I prepare for my makeup appointment?",
    answer:
      "Please arrive with clean, freshly moisturized skin. Do not apply heavy oils, grease, or heavy skincare right before your appointment. If you have a specific reference look or skin sensitivities, please share them with us before your session.",
  },
  {
    question: "Do you have health and safety requirements?",
    answer:
      "Yes. For lash, brow, and makeup services, you must disclose any allergies, skin sensitivities, or medical conditions beforehand. We reserve the right to decline or postpone any service if there is a reasonable health, safety, or hygiene concern.",
  },
  {
    question: "Do you offer mobile or on-location services?",
    answer:
      "Yes, mobile service is available on request for bridal parties and special occasions. Travel fees may apply depending on your location and party size.",
  },
  {
    question: "Can I bring my own products or reference photos?",
    answer:
      "Absolutely! Reference photos are always helpful so we can align on the exact vibe you want. If you have a specific foundation or product you love, let us know beforehand so we can accommodate it.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="w-full bg-background py-20 px-5 md:py-28 md:px-8 border-t border-maple-900/10"
    >
      <div className="mx-auto max-w-3xl">

        {/* HEADER */}
        <div className="mb-14 flex flex-col items-center text-center">
          <p
            className="text-rust-500 text-[10px] font-bold uppercase tracking-[0.35em] mb-3"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            ✦ Support
          </p>
          <h2
            className="text-[32px] sm:text-[44px] text-maple-900 leading-tight"
            style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 500 }}
          >
            Frequently Asked <span className="italic text-rust-500">Questions</span>
          </h2>
        </div>

        {/* ACCORDION LIST */}
        <div className="flex flex-col border-t border-maple-900/10">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="border-b border-maple-900/10 group">
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-start justify-between py-6 text-left transition-colors"
                >
                  <h3
                    className={`text-[16px] md:text-[18px] pr-8 transition-colors ${
                      isOpen
                        ? "text-rust-500 font-medium"
                        : "text-maple-900 group-hover:text-rust-500"
                    }`}
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {faq.question}
                  </h3>

                  {/* MINIMALIST + / - ICON */}
                  <div
                    className={`mt-0.5 flex shrink-0 items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "text-rust-500 rotate-180"
                        : "text-maple-900/30 group-hover:text-rust-500"
                    }`}
                  >
                    {isOpen ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="h-5 w-5"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="h-5 w-5"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    )}
                  </div>
                </button>

                {/* ANSWER DROPDOWN */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-[350px] opacity-100 mb-6" : "max-h-0 opacity-0"
                  }`}
                >
                  <p
                    className="text-[13px] md:text-[14px] text-muted leading-relaxed pr-12"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM WHATSAPP LINK */}
        <div className="mt-12 flex justify-center">
          <Link
            href="https://wa.me/447393157901"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-rust-500 transition-colors hover:text-maple-900"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Still have questions? Message us
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
