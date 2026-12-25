"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, Sparkles } from "lucide-react";

type AddOn = { id: string; label: string; price: number };
type Variant = { id: string; label: string; price: number };

type ServiceOption = {
  id: string;
  name: string;
  category: "Studio" | "Home Service" | "Bridal" | "Training";
  basePrice: number;
  priceLabel: string;
  addOns?: AddOn[];
  variants?: Variant[];
};

const SERVICES: ServiceOption[] = [
  {
    id: "studio-head",
    name: "Studio Session — Head Artist",
    category: "Studio",
    basePrice: 30000,
    priceLabel: "₦30,000",
    addOns: [{ id: "gele", label: "Gele Tying", price: 10000 }],
  },
  {
    id: "studio-artist",
    name: "Studio Session — Studio Artist",
    category: "Studio",
    basePrice: 20000,
    priceLabel: "₦20,000",
    addOns: [{ id: "gele", label: "Gele Tying", price: 10000 }],
  },
  {
    id: "home-service",
    name: "Home Service Makeup",
    category: "Home Service",
    basePrice: 0,
    priceLabel: "On request",
    addOns: [{ id: "gele", label: "Gele Tying", price: 10000 }],
  },
  {
    id: "bridal-all-inclusive",
    name: "All-Inclusive Bridal",
    category: "Bridal",
    basePrice: 200000,
    priceLabel: "₦200,000",
  },
  {
    id: "bridal-white",
    name: "White Wedding",
    category: "Bridal",
    basePrice: 130000,
    priceLabel: "₦130,000",
    addOns: [
      { id: "touch-up", label: "Touch Up", price: 20000 },
      { id: "gele", label: "Gele Tying", price: 10000 },
    ],
  },
  {
    id: "bridal-traditional",
    name: "Traditional Wedding",
    category: "Bridal",
    basePrice: 150000,
    priceLabel: "₦150,000",
    addOns: [
      { id: "touch-up", label: "Touch Up", price: 20000 },
      { id: "gele", label: "Gele Tying", price: 10000 },
      { id: "change-look", label: "Change of Look", price: 20000 },
    ],
  },
  {
    id: "bridal-change-look",
    name: "Change of Look",
    category: "Bridal",
    basePrice: 20000,
    priceLabel: "₦20,000",
  },
  {
    id: "bridal-touch-up",
    name: "Touch Up",
    category: "Bridal",
    basePrice: 20000,
    priceLabel: "On request",
  },
  {
    id: "training-professional",
    name: "Professional Makeup Training",
    category: "Training",
    basePrice: 100000,
    priceLabel: "from ₦100,000",
    variants: [
      { id: "1mo", label: "1 Month", price: 100000 },
      { id: "2mo", label: "2 Months", price: 150000 },
      { id: "3mo", label: "3 Months", price: 180000 },
    ],
  },
  {
    id: "training-upgrade",
    name: "Upgrade Class (2 Weeks)",
    category: "Training",
    basePrice: 100000,
    priceLabel: "₦100,000",
  },
  {
    id: "training-personal",
    name: "Personal Makeup Class",
    category: "Training",
    basePrice: 30000,
    priceLabel: "₦30,000 / session",
    variants: [
      { id: "1-session", label: "1 Session", price: 30000 },
      { id: "2-sessions", label: "2 Sessions", price: 60000 },
      { id: "3-sessions", label: "3 Sessions", price: 90000 },
      { id: "4-sessions", label: "4 Sessions", price: 120000 },
    ],
  },
];

const CATEGORIES: ServiceOption["category"][] = [
  "Studio",
  "Home Service",
  "Bridal",
  "Training",
];

const formatNaira = (n: number) => `₦${n.toLocaleString()}`;

function BookingExperience() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const serviceParam = searchParams.get("service");

  const categoryMap: Record<string, ServiceOption["category"]> = {
    studio: "Studio",
    "home-service": "Home Service",
    bridal: "Bridal",
    training: "Training",
  };

  const initialCategory = categoryParam ? categoryMap[categoryParam] || "Studio" : "Studio";
  const initialService =
    serviceParam ||
    SERVICES.find((s) => s.category === initialCategory)?.id ||
    "studio-head";

  const [activeCategory, setActiveCategory] = useState<ServiceOption["category"]>(
    SERVICES.find((s) => s.id === initialService)?.category || initialCategory
  );
  const [serviceId, setServiceId] = useState(initialService);
  const [variantId, setVariantId] = useState("");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const categoryServices = SERVICES.filter((s) => s.category === activeCategory);
  const currentService = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const currentVariant = currentService.variants?.find((v) => v.id === variantId);

  useEffect(() => {
    setVariantId(currentService.variants?.[0]?.id || "");
    setSelectedAddOns([]);
  }, [serviceId]);

  const basePrice = currentVariant ? currentVariant.price : currentService.basePrice;
  const addOnsTotal = selectedAddOns.reduce((sum, id) => {
    const found = currentService.addOns?.find((a) => a.id === id);
    return sum + (found?.price || 0);
  }, 0);

  const total = basePrice + addOnsTotal;
  const deposit = Math.round(total / 2);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitting(true);

    try {
      await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: serviceId,
          variant: variantId,
          addOns: selectedAddOns,
          total,
          deposit,
          date,
          time,
          name,
          phone,
          notes,
          depositAgreed: true,
        }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl text-center bg-cream border border-maple-900/10 p-10 md:p-14 my-16">
        <div className="mx-auto w-12 h-12 rounded-full bg-rust-500 text-cream flex items-center justify-center mb-6">
          <Check className="w-5 h-5" />
        </div>
        <p className="font-brand text-[10px] uppercase tracking-[0.3em] text-rust-500 mb-2 font-semibold">
          Request Sent
        </p>
        <h2 className="font-serif text-[34px] md:text-[40px] text-maple-900 mb-4 font-medium">
          We&apos;ve got your <span className="italic text-rust-500">request.</span>
        </h2>
        <p className="font-sans text-[14px] text-maple-900/75 leading-[1.8] mb-8">
          Your request for <strong>{currentService.name}</strong> on <strong>{date}</strong> at <strong>{time}</strong> has been received.
          We&apos;ll message you on WhatsApp shortly with your deposit link ({formatNaira(deposit)}).
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-rust-500 px-10 py-4 font-brand text-[11px] font-bold uppercase tracking-[0.2em] text-cream hover:bg-rust-700 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div>

      {/* TOP FORM CONTAINER */}
      <div className="mx-auto max-w-6xl px-5 md:px-10 pb-16">

        <Link
          href="/services"
          className="inline-flex items-center gap-2 font-brand text-[10px] font-bold uppercase tracking-[0.2em] text-maple-900/60 hover:text-rust-500 transition-colors mb-10"
        >
          ← Back to Services
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* LEFT: CLEAR SECTIONS 01–04 */}
          <div className="lg:col-span-7 flex flex-col gap-14">

            {/* SECTION 01: CATEGORY */}
            <section className="pb-10 border-b border-maple-900/15">
              <p className="font-brand text-[10px] uppercase tracking-[0.32em] text-rust-500 font-semibold mb-1.5">
                01 · Category
              </p>
              <h2 className="font-serif text-[28px] md:text-[36px] text-maple-900 leading-[1.06] font-medium mb-6">
                Choose your <span className="italic text-rust-500">category</span>
              </h2>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2.5 font-brand text-[10px] uppercase tracking-[0.16em] border transition-all ${
                      activeCategory === cat
                        ? "bg-maple-900 text-cream border-maple-900"
                        : "bg-transparent text-maple-900/70 border-maple-900/20 hover:border-maple-900/50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </section>

            {/* SECTION 02: SERVICE */}
            <section className="pb-10 border-b border-maple-900/15">
              <p className="font-brand text-[10px] uppercase tracking-[0.32em] text-rust-500 font-semibold mb-1.5">
                02 · Service
              </p>
              <h2 className="font-serif text-[28px] md:text-[36px] text-maple-900 leading-[1.06] font-medium mb-6">
                Select your <span className="italic text-rust-500">service</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categoryServices.map((item) => {
                  const active = serviceId === item.id;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setServiceId(item.id)}
                      className={`text-left p-5 border transition-all ${
                        active
                          ? "bg-cream border-rust-500 shadow-[0_8px_30px_rgba(181,80,47,0.08)]"
                          : "bg-cream/50 border-maple-900/10 hover:border-maple-900/30"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-serif text-[19px] leading-snug text-maple-900 font-medium">
                          {item.name}
                        </span>
                        {active && (
                          <span className="h-4 w-4 rounded-full bg-rust-500 text-cream flex items-center justify-center shrink-0 mt-1">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                      <span className="block font-brand text-[11px] font-bold text-rust-500 mt-2">
                        {item.priceLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* SECTION 03: OPTIONS / ADD-ONS (only if present) */}
            {(currentService.variants?.length || currentService.addOns?.length) ? (
              <section className="pb-10 border-b border-maple-900/15">
                <p className="font-brand text-[10px] uppercase tracking-[0.32em] text-rust-500 font-semibold mb-1.5">
                  03 · Options & Add-ons
                </p>
                <h2 className="font-serif text-[28px] md:text-[36px] text-maple-900 leading-[1.06] font-medium mb-6">
                  Customize your <span className="italic text-rust-500">session</span>
                </h2>

                {/* VARIANTS */}
                {currentService.variants && currentService.variants.length > 0 && (
                  <div className="mb-8">
                    <p className="font-brand text-[10px] uppercase tracking-[0.2em] text-maple-900/60 mb-3">
                      Duration / Sessions
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {currentService.variants.map((v) => {
                        const active = variantId === v.id;
                        return (
                          <button
                            type="button"
                            key={v.id}
                            onClick={() => setVariantId(v.id)}
                            className={`px-4 py-2.5 border font-sans text-[13px] transition-all ${
                              active
                                ? "border-rust-500 bg-rust-500/5 text-rust-500 font-semibold"
                                : "border-maple-900/15 bg-cream text-maple-900"
                            }`}
                          >
                            {v.label} — <span className="font-brand text-[11px] font-bold">{formatNaira(v.price)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ADD-ONS */}
                {currentService.addOns && currentService.addOns.length > 0 && (
                  <div>
                    <p className="font-brand text-[10px] uppercase tracking-[0.2em] text-maple-900/60 mb-3">
                      Optional Add-ons
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {currentService.addOns.map((addon) => {
                        const active = selectedAddOns.includes(addon.id);
                        return (
                          <button
                            type="button"
                            key={addon.id}
                            onClick={() => toggleAddOn(addon.id)}
                            className={`inline-flex items-center gap-2 px-4 py-2.5 border font-sans text-[13px] transition-all ${
                              active
                                ? "border-rust-500 bg-rust-500 text-cream"
                                : "border-maple-900/15 bg-cream text-maple-900 hover:border-maple-900/40"
                            }`}
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            {addon.label}
                            <span className="font-brand text-[11px] font-bold opacity-90">
                              +{formatNaira(addon.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            ) : null}

            {/* SECTION 04: DATE, TIME & DETAILS */}
            <section>
              <p className="font-brand text-[10px] uppercase tracking-[0.32em] text-rust-500 font-semibold mb-1.5">
                04 · Date & Details
              </p>
              <h2 className="font-serif text-[28px] md:text-[36px] text-maple-900 leading-[1.06] font-medium mb-6">
                When & <span className="italic text-rust-500">who?</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                <div>
                  <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-transparent border-b border-maple-900/25 py-2.5 font-sans text-[15px] text-maple-900 placeholder:text-maple-900/35 focus:border-rust-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-2">
                    WhatsApp / Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234..."
                    className="w-full bg-transparent border-b border-maple-900/25 py-2.5 font-sans text-[15px] text-maple-900 placeholder:text-maple-900/35 focus:border-rust-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent border-b border-maple-900/25 py-2.5 font-sans text-[15px] text-maple-900 focus:border-rust-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-2">
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-transparent border-b border-maple-900/25 py-2.5 font-sans text-[15px] text-maple-900 focus:border-rust-500 outline-none transition-colors"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-2">
                    Notes / Occasion (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about the occasion, look you want, or any sensitivities..."
                    className="w-full bg-transparent border-b border-maple-900/25 py-2.5 font-sans text-[15px] text-maple-900 placeholder:text-maple-900/35 focus:border-rust-500 outline-none transition-colors resize-none"
                  />
                </div>
              </div>
            </section>

          </div>

          {/* RIGHT (desktop only summary placeholder spacing) */}
          <div className="hidden lg:block lg:col-span-5" />
        </div>
      </div>

      {/* SECTION 05: FULL-BLEED SUMMARY (EDGE TO EDGE ON MOBILE & DESKTOP) */}
      <section className="w-full bg-maple-900 text-cream border-t border-khaki-500/25">
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-14 md:py-20">
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">

            <p className="font-brand text-[10px] uppercase tracking-[0.35em] text-rust-500 font-semibold mb-2">
              05 · Reservation Summary
            </p>
            <h3 className="font-serif text-[34px] md:text-[44px] leading-[1.05] font-medium mb-9">
              Your <span className="italic text-rust-500">Experience</span>
            </h3>

            {/* LINE ITEMS */}
            <div className="flex flex-col gap-4 pb-8 border-b border-khaki-500/20 font-sans text-[15px] text-khaki-100/90">
              <div className="flex justify-between gap-4 items-start">
                <span className="leading-snug">
                  {currentService.name}
                  {currentVariant ? ` (${currentVariant.label})` : ""}
                </span>
                <span className="font-brand text-[14px] font-semibold shrink-0">
                  {formatNaira(basePrice)}
                </span>
              </div>

              {selectedAddOns.map((id) => {
                const addon = currentService.addOns?.find((a) => a.id === id);
                if (!addon) return null;
                return (
                  <div key={id} className="flex justify-between text-khaki-100/70">
                    <span>+ {addon.label}</span>
                    <span className="font-brand text-[13px] shrink-0">
                      +{formatNaira(addon.price)}
                    </span>
                  </div>
                );
              })}

              {(!date || !time) && (
                <p className="text-[12px] text-khaki-500/80 italic pt-2">
                  Fill in your date & time above to complete the reservation.
                </p>
              )}
            </div>

            {/* TOTALS */}
            <div className="py-8 flex flex-col gap-4 border-b border-khaki-500/20">
              <div className="flex justify-between items-baseline font-sans text-[15px] text-khaki-100/75">
                <span>Total</span>
                <span>{formatNaira(total)}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-brand text-[11px] font-bold uppercase tracking-[0.2em] text-rust-500">
                  50% Deposit Due
                </span>
                <span className="font-serif text-[34px] md:text-[42px] font-medium text-rust-500 leading-none">
                  {formatNaira(deposit)}
                </span>
              </div>
            </div>

            {/* POLICY CHECKBOX */}
            <label className="flex items-start gap-3 cursor-pointer my-8">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 accent-rust-500 w-4 h-4"
              />
              <span className="font-sans text-[13px] text-khaki-100/80 leading-relaxed">
                I understand the 50% deposit is non-refundable and I agree to the{" "}
                <Link
                  href="/#faq"
                  className="text-cream underline underline-offset-2 hover:text-rust-500 transition-colors"
                >
                  booking terms
                </Link>
                .
              </span>
            </label>

            {/* CTA */}
            <button
              type="submit"
              disabled={!agreed || submitting}
              className="w-full bg-rust-500 py-4.5 font-brand text-[12px] font-bold uppercase tracking-[0.22em] text-cream transition-all hover:bg-rust-700 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              {submitting ? "Sending Request..." : "Request Reservation"}
            </button>

            <p className="mt-5 text-center font-sans text-[12px] text-khaki-100/60">
              Or message us directly on{" "}
              <a
                href="https://wa.me/2349094471401"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rust-500 underline underline-offset-4 hover:text-cream transition-colors"
              >
                WhatsApp
              </a>
            </p>

          </form>
        </div>
      </section>

    </div>
  );
}

export default function BookPage() {
  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      {/* HERO BANNER WITH MINIMAL TEXT */}
      <section
        id="book-hero"
        className="relative w-full h-[48vh] md:h-[58vh] min-h-[360px] bg-maple-900 overflow-hidden"
      >
        <Image
          src="/hero.jpeg"
          alt="Zabak Mua Booking"
          fill
          priority
          className="object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maple-900/90 via-maple-900/40 to-maple-900/20" />

        <div className="relative z-10 flex h-full items-center justify-center px-6 md:px-10">
          <h1 className="font-serif text-[44px] sm:text-[62px] md:text-[76px] text-cream leading-[1.02] font-medium tracking-tight text-center drop-shadow-[0_2px_20px_rgba(58,34,20,0.55)]">
            Book Your <span className="italic text-rust-500">Experience</span>
          </h1>
        </div>
      </section>

      {/* BOOKING FLOW */}
      <div className="pt-12 md:pt-16">
        <Suspense fallback={<div className="text-center font-sans text-[14px] text-maple-900/60 py-16">Loading...</div>}>
          <BookingExperience />
        </Suspense>
      </div>

    </main>
  );
}
