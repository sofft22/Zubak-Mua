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
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-start">

          {/* LEFT: STICKY EDITORIAL TITLE */}
          <div className="md:col-span-4 md:sticky md:top-28">
            <p className="font-brand text-[10px] uppercase tracking-[0.35em] text-rust-500 mb-3 font-semibold">
              ✦ Support
            </p>
            <h2 className="font-serif text-[34px] sm:text-[42px] md:text-[46px] text-maple-900 leading-[1.06] font-medium">
              Everything
              <br />
              You Need
              <br />
              <span className="italic text-rust-500">To Know</span>
            </h2>
            <div className="mt-5 w-12 h-[1px] bg-khaki-500/60" />
            <p className="font-sans mt-5 text-[13px] text-maple-900/65 leading-relaxed max-w-xs">
              Deposits, lateness, rescheduling, and preparation — all clearly laid out so your appointment runs smoothly.
            </p>

            <Link
              href="https://wa.me/2349094471401"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 font-brand text-[10px] font-bold uppercase tracking-[0.18em] text-rust-500 transition-colors hover:text-maple-900"
            >
              Still have questions? Message us
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>

          {/* RIGHT: NUMBERED EDITORIAL ACCORDION */}
          <div className="md:col-span-8 flex flex-col border-t border-maple-900/15">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div key={idx} className="border-b border-maple-900/15 group">
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full flex items-start justify-between gap-6 py-6 text-left transition-colors"
                  >
                    <div className="flex items-start gap-4 md:gap-5">
                      <span
                        className={`font-brand text-[10px] tracking-[0.2em] pt-1.5 shrink-0 transition-colors ${
                          isOpen ? "text-rust-500" : "text-maple-900/35 group-hover:text-rust-500"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <h3
                        className={`font-serif text-[20px] md:text-[24px] leading-snug transition-colors ${
                          isOpen
                            ? "text-rust-500 font-medium"
                            : "text-maple-900 group-hover:text-rust-500"
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>

                    {/* MINIMALIST + / - ICON */}
                    <div
                      className={`mt-1.5 flex shrink-0 items-center justify-center transition-all duration-300 ${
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
                      isOpen ? "max-h-[350px] opacity-100 pb-6" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="font-sans text-[13.5px] md:text-[14px] text-maple-900/75 leading-relaxed pl-9 md:pl-10 pr-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
