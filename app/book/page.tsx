"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, Calendar, Clock, MapPin, Sparkles } from "lucide-react";

const SERVICES = [
  { slug: "bridal", name: "Bridal Glam", price: "from £250" },
  { slug: "editorial", name: "Editorial & Photoshoot", price: "from £150" },
  { slug: "soft-glam", name: "Soft Glam / Everyday", price: "from £90" },
  { slug: "lashes", name: "Lashes & Brows", price: "from £45" },
];

function BookingFormContent() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [service, setService] = useState(initialService);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [locationType, setLocationType] = useState("studio");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitting(true);

    try {
      // Wire this to your /api/bookings endpoint + deposit checkout
      await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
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
          We&apos;ve received your request for <strong>{SERVICES.find((s) => s.slug === service)?.name || "your session"}</strong> on {date} at {time}.
          We&apos;ll message you on WhatsApp shortly with your 50% deposit link to lock in your slot.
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SERVICES.map((item) => {
            const active = service === item.slug;
            return (
              <button
                type="button"
                key={item.slug}
                onClick={() => setService(item.slug)}
                className={`text-left p-4 border transition-all ${
                  active
                    ? "border-rust-500 bg-rust-500/5"
                    : "border-maple-900/15 hover:border-maple-900/40 bg-white"
                }`}
              >
                <span className="block font-serif text-[18px] text-maple-900">
                  {item.name}
                </span>
                <span className="block font-brand text-[10px] uppercase tracking-[0.15em] text-rust-500 mt-1">
                  {item.price}
                </span>
              </button>
            );
          })}
        </div>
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
              placeholder="+44..."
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
                Mobile Service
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

      {/* STEP 4: POLICY + SUBMIT */}
      <div className="bg-maple-900 text-cream p-6 md:p-8">
        <p className="font-brand text-[10px] uppercase tracking-[0.25em] text-khaki-500 font-semibold mb-1">
          Step 04
        </p>
        <h2 className="font-serif text-[26px] mb-4">Confirm & Deposit</h2>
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
            href="https://wa.me/447393157901"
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
