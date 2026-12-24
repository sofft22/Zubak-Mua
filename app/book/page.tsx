"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, Calendar, Clock, MapPin, Sparkles } from "lucide-react";

type AddOn = { id: string; label: string; price: number };

type ServiceOption = {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  priceLabel: string;
  addOns?: AddOn[];
  variants?: { id: string; label: string; price: number; priceLabel: string }[];
};

const SERVICES: ServiceOption[] = [
  {
    id: "studio-head",
    name: "Studio Session Makeup — Head Artist",
    category: "Studio",
    basePrice: 30000,
    priceLabel: "₦30,000",
    addOns: [{ id: "gele", label: "Gele Tying", price: 10000 }],
  },
  {
    id: "studio-artist",
    name: "Studio Session Makeup — Studio Artist",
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
    addOns: [
      { id: "gele", label: "Gele Tying", price: 10000 },
    ],
  },
  {
    id: "bridal-all-inclusive",
    name: "All-Inclusive Bridal Makeup",
    category: "Bridal",
    basePrice: 200000,
    priceLabel: "₦200,000",
    addOns: [
      { id: "gele", label: "Extra Gele Styling", price: 10000 },
    ],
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
      { id: "1mo", label: "1 Month", price: 100000, priceLabel: "₦100,000" },
      { id: "2mo", label: "2 Months", price: 150000, priceLabel: "₦150,000" },
      { id: "3mo", label: "3 Months", price: 180000, priceLabel: "₦180,000" },
    ],
  },
  {
    id: "training-upgrade",
    name: "Upgrade Class",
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
      { id: "1-session", label: "1 Session", price: 30000, priceLabel: "₦30,000" },
      { id: "2-sessions", label: "2 Sessions", price: 60000, priceLabel: "₦60,000" },
      { id: "3-sessions", label: "3 Sessions", price: 90000, priceLabel: "₦90,000" },
      { id: "4-sessions", label: "4 Sessions", price: 120000, priceLabel: "₦120,000" },
    ],
  },
];

const formatNaira = (n: number) => `₦${n.toLocaleString()}`;

function BookingFormContent() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "studio-head";

  const [serviceId, setServiceId] = useState(initialService);
  const [variantId, setVariantId] = useState<string>("");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [locationType, setLocationType] = useState("studio");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
          locationType,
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
      <div className="mx-auto max-w-xl text-center bg-cream border border-maple-900/10 p-10">
        <div className="mx-auto w-12 h-12 rounded-full bg-rust-500 text-cream flex items-center justify-center mb-5">
          <Check className="w-5 h-5" />
        </div>
        <h2 className="font-serif text-[34px] text-maple-900 mb-3">
          Booking Request Received
        </h2>
        <p className="font-sans text-[14px] text-maple-900/70 leading-relaxed mb-8">
          We&apos;ve received your request for <strong>{currentService.name}</strong> on {date} at {time}.
          Total: <strong>{formatNaira(total)}</strong> — 50% deposit due: <strong>{formatNaira(deposit)}</strong>.
          We&apos;ll message you on WhatsApp shortly with your deposit link.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-rust-500 px-8 py-3.5 font-brand text-[11px] font-bold uppercase tracking-[0.2em] text-cream hover:bg-rust-700"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl flex flex-col gap-8">

      {/* STEP 1: SERVICE */}
      <div className="bg-cream border border-maple-900/10 p-6 md:p-8">
        <p className="font-brand text-[10px] uppercase tracking-[0.25em] text-rust-500 font-semibold mb-1">
          Step 01
        </p>
        <h2 className="font-serif text-[26px] text-maple-900 mb-5">Choose Your Service</h2>

        <div className="flex flex-col gap-3">
          <select
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="w-full bg-white border border-maple-900/20 px-4 py-3.5 font-sans text-[14px] text-maple-900 outline-none focus:border-rust-500"
          >
            {SERVICES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} — {item.priceLabel}
              </option>
            ))}
          </select>
        </div>

        {/* VARIANTS (Training durations / Personal sessions) */}
        {currentService.variants && currentService.variants.length > 0 && (
          <div className="mt-5">
            <p className="font-brand text-[10px] uppercase tracking-[0.15em] text-maple-900/70 mb-2">
              Select Option
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {currentService.variants.map((v) => {
                const active = variantId === v.id;
                return (
                  <button
                    type="button"
                    key={v.id}
                    onClick={() => setVariantId(v.id)}
                    className={`p-3 border text-center transition-all ${
                      active
                        ? "border-rust-500 bg-rust-500/5 text-rust-500"
                        : "border-maple-900/15 bg-white text-maple-900"
                    }`}
                  >
                    <span className="block font-sans text-[13px] font-medium">{v.label}</span>
                    <span className="block font-brand text-[11px] mt-0.5">{v.priceLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ADD-ONS */}
        {currentService.addOns && currentService.addOns.length > 0 && (
          <div className="mt-5 pt-5 border-t border-maple-900/10">
            <p className="font-brand text-[10px] uppercase tracking-[0.15em] text-maple-900/70 mb-3">
              Optional Add-ons
            </p>
            <div className="flex flex-col gap-2.5">
              {currentService.addOns.map((addon) => {
                const checked = selectedAddOns.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-center justify-between p-3.5 border cursor-pointer transition-all ${
                      checked
                        ? "border-rust-500 bg-rust-500/5"
                        : "border-maple-900/15 bg-white hover:border-maple-900/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddOn(addon.id)}
                        className="accent-rust-500 w-4 h-4"
                      />
                      <span className="font-sans text-[13.5px] text-maple-900">
                        {addon.label}
                      </span>
                    </div>
                    <span className="font-brand text-[12px] font-bold text-rust-500">
                      +{formatNaira(addon.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* STEP 2: DATE & TIME */}
      <div className="bg-cream border border-maple-900/10 p-6 md:p-8">
        <p className="font-brand text-[10px] uppercase tracking-[0.25em] text-rust-500 font-semibold mb-1">
          Step 02
        </p>
        <h2 className="font-serif text-[26px] text-maple-900 mb-5">Date & Time</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-brand text-[10px] uppercase tracking-[0.15em] text-maple-900/70 mb-2">
              Preferred Date
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-rust-500 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white border border-maple-900/20 pl-10 pr-4 py-3 font-sans text-[14px] text-maple-900 outline-none focus:border-rust-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-brand text-[10px] uppercase tracking-[0.15em] text-maple-900/70 mb-2">
              Preferred Time
            </label>
            <div className="relative">
              <Clock className="w-4 h-4 text-rust-500 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-white border border-maple-900/20 pl-10 pr-4 py-3 font-sans text-[14px] text-maple-900 outline-none focus:border-rust-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* STEP 3: DETAILS */}
      <div className="bg-cream border border-maple-900/10 p-6 md:p-8">
        <p className="font-brand text-[10px] uppercase tracking-[0.25em] text-rust-500 font-semibold mb-1">
          Step 03
        </p>
        <h2 className="font-serif text-[26px] text-maple-900 mb-5">Your Details</h2>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block font-brand text-[10px] uppercase tracking-[0.15em] text-maple-900/70 mb-2">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-white border border-maple-900/20 px-4 py-3 font-sans text-[14px] text-maple-900 outline-none focus:border-rust-500"
            />
          </div>

          <div>
            <label className="block font-brand text-[10px] uppercase tracking-[0.15em] text-maple-900/70 mb-2">
              WhatsApp / Phone Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+234..."
              className="w-full bg-white border border-maple-900/20 px-4 py-3 font-sans text-[14px] text-maple-900 outline-none focus:border-rust-500"
            />
          </div>

          <div>
            <label className="block font-brand text-[10px] uppercase tracking-[0.15em] text-maple-900/70 mb-2">
              Location Preference
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setLocationType("studio")}
                className={`flex items-center justify-center gap-2 py-3 border font-brand text-[10px] uppercase tracking-[0.15em] ${
                  locationType === "studio"
                    ? "border-rust-500 bg-rust-500/5 text-rust-500"
                    : "border-maple-900/20 bg-white text-maple-900/70"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                Studio
              </button>
              <button
                type="button"
                onClick={() => setLocationType("mobile")}
                className={`flex items-center justify-center gap-2 py-3 border font-brand text-[10px] uppercase tracking-[0.15em] ${
                  locationType === "mobile"
                    ? "border-rust-500 bg-rust-500/5 text-rust-500"
                    : "border-maple-900/20 bg-white text-maple-900/70"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Home Service
              </button>
            </div>
          </div>

          <div>
            <label className="block font-brand text-[10px] uppercase tracking-[0.15em] text-maple-900/70 mb-2">
              Notes / Inspiration (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us about the occasion, look you want, or any sensitivities..."
              className="w-full bg-white border border-maple-900/20 px-4 py-3 font-sans text-[14px] text-maple-900 outline-none focus:border-rust-500 resize-none"
            />
          </div>
        </div>
      </div>

      {/* STEP 4: SUMMARY + POLICY + SUBMIT */}
      <div className="bg-maple-900 text-cream p-6 md:p-8">
        <p className="font-brand text-[10px] uppercase tracking-[0.25em] text-khaki-500 font-semibold mb-1">
          Step 04
        </p>
        <h2 className="font-serif text-[26px] mb-4">Summary & Deposit</h2>

        <div className="flex flex-col gap-1.5 font-sans text-[13.5px] text-khaki-100/90 mb-5 pb-5 border-b border-khaki-500/20">
          <div className="flex justify-between">
            <span>{currentService.name}{currentVariant ? ` (${currentVariant.label})` : ""}</span>
            <span>{formatNaira(basePrice)}</span>
          </div>
          {selectedAddOns.map((id) => {
            const addon = currentService.addOns?.find((a) => a.id === id);
            if (!addon) return null;
            return (
              <div key={id} className="flex justify-between text-khaki-100/75">
                <span>+ {addon.label}</span>
                <span>{formatNaira(addon.price)}</span>
              </div>
            );
          })}
          <div className="flex justify-between pt-2 mt-2 border-t border-khaki-500/20 text-cream font-semibold">
            <span>Total</span>
            <span>{formatNaira(total)}</span>
          </div>
          <div className="flex justify-between text-rust-500 font-bold">
            <span>50% Deposit Required</span>
            <span>{formatNaira(deposit)}</span>
          </div>
        </div>

        <p className="font-sans text-[13px] text-khaki-100/80 leading-relaxed mb-6">
          A <strong className="text-cream">50% non-refundable deposit</strong> is required to secure your booking. The remaining balance is due on the day of your appointment.
        </p>

        <label className="flex items-start gap-3 cursor-pointer mb-6">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 accent-rust-500"
          />
          <span className="font-sans text-[12px] text-khaki-100/90 leading-relaxed">
            I understand the 50% deposit is non-refundable and I agree to the cancellation & lateness policy.
          </span>
        </label>

        <button
          type="submit"
          disabled={!agreed || submitting}
          className="w-full bg-rust-500 py-4 font-brand text-[11px] font-bold uppercase tracking-[0.2em] text-cream transition-all hover:bg-rust-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {submitting ? "Sending Request..." : "Request Booking & Deposit Link"}
        </button>

        <p className="mt-4 text-center font-sans text-[11px] text-khaki-100/60">
          Prefer to chat first?{" "}
          <a
            href="https://wa.me/2349094471401"
            target="_blank"
            rel="noopener noreferrer"
            className="text-rust-500 underline underline-offset-4"
          >
            Message on WhatsApp
          </a>
        </p>
      </div>

    </form>
  );
}

export default function BookPage() {
  return (
    <main className="w-full bg-background text-maple-900 min-h-screen py-24 md:py-32 px-5 md:px-8">
      <div className="mx-auto max-w-4xl text-center mb-14">
        <p className="font-brand text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-rust-500 mb-4 font-semibold">
          Booking
        </p>
        <h1 className="font-serif text-[42px] sm:text-[56px] md:text-[68px] leading-[1.05] font-medium">
          Book Your <span className="italic text-rust-500">Experience</span>
        </h1>
        <p className="font-sans mt-4 mx-auto max-w-md text-[14px] md:text-[15px] text-maple-900/70 leading-relaxed">
          Pick your service, choose your date, and secure your slot with a 50% deposit.
        </p>
      </div>

      <Suspense fallback={<div className="text-center font-sans text-[14px] text-maple-900/60">Loading booking form...</div>}>
        <BookingFormContent />
      </Suspense>
    </main>
  );
}
