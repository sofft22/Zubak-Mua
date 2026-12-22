"use client";

import { useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    question: "How do I secure an appointment?",
    answer:
      "All appointments must be booked in advance via our website or WhatsApp. A minimum 50% deposit is required to confirm your booking. The remaining balance must be paid before makeup application begins on the day of your appointment.",
  },
  {
    question: "What is your lateness and no-show policy?",
    answer:
      "Please arrive at your scheduled time. A 30-minute grace period applies; arriving later may result in a ₦5,000 lateness fee if the artist is still available, or your appointment may be shortened, rescheduled, or cancelled without a refund. Clients who fail to show up without prior notice forfeit their booking and deposit.",
  },
  {
    question: "What is your cancellation and rescheduling policy?",
    answer:
      "Deposits are non-refundable in the event of client cancellation. You may reschedule within three (3) months of the original date, provided at least 48 hours' notice is given. A rescheduling fee of ₦5,000 per client applies to all approved changes, subject to availability.",
  },
  {
    question: "How should I prepare for my makeup appointment?",
    answer:
      "Please arrive with clean, freshly moisturized skin. Avoid heavy oils, grease, or heavy skincare right before your appointment. If you have a specific reference look, skin sensitivity, or allergy, please share it with us beforehand.",
  },
  {
    question: "Do you have health and safety requirements?",
    answer:
      "Yes. You must disclose any allergies, skin sensitivities, or medical conditions beforehand. We reserve the right to decline or postpone any service if there is a reasonable health, safety, or hygiene concern.",
  },
  {
    question: "Do you offer mobile or on-location services?",
    answer:
      "Yes, mobile service is available on request for bridal parties and special occasions. Travel fees may apply depending on your location and party size.",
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
      className="w-full bg-cream py-16 md:py-24 px-5 md:px-8 border-t border-maple-900/10"
    >
      <div className="mx-auto max-w-3xl">

        {/* CENTERED CLEAN HEADER */}
        <div className="mb-10 md:mb-14 text-center">
          <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-3 font-semibold">
            FAQs
          </p>
          <h2 className="font-serif text-[32px] sm:text-[42px] md:text-[50px] text-maple-900 leading-tight font-medium">
            Frequently Asked <span className="italic text-rust-500">Questions</span>
          </h2>
        </div>

        {/* FULL-WIDTH AIRY ACCORDION */}
        <div className="flex flex-col border-t border-maple-900/15">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="border-b border-maple-900/15 group">
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-start justify-between gap-6 py-6 md:py-7 text-left transition-colors"
                >
                  <h3
                    className={`font-serif text-[19px] sm:text-[22px] md:text-[24px] leading-snug transition-colors ${
                      isOpen
                        ? "text-rust-500 font-medium"
                        : "text-maple-900 group-hover:text-rust-500"
                    }`}
                  >
                    {faq.question}
                  </h3>

                  <div
                    className={`mt-1 flex shrink-0 items-center justify-center transition-all duration-300 ${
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

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-[350px] opacity-100 pb-6 md:pb-7" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="font-sans text-[13.5px] md:text-[14.5px] text-maple-900/75 leading-relaxed max-w-2xl">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM WHATSAPP LINK */}
        <div className="mt-10 md:mt-12 flex justify-center">
          <Link
            href="https://wa.me/2349094471401"
            target="_blank"
            rel="noopener noreferrer"
            className="group font-brand inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-rust-500 transition-colors hover:text-maple-900"
          >
            Still have questions? Message us
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
