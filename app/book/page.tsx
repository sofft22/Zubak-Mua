"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, ChevronDown } from "lucide-react";
import { LegalModal } from "@/components/LegalModal";

type AddOn = { id: string; label: string; price: number };
type Variant = { id: string; label: string; price: number };

type ServiceOption = {
  id: string;
  name: string;
  category: "Studio" | "Home Service" | "Bridal" | "Training";
  basePrice: number;
  priceLabel: string;
  note?: string;
  addOns?: AddOn[];
  variants?: Variant[];
  duration?: number;
  blocksSlot?: number;
};

const WHATSAPP_NUMBER = "2349050259268";
const CATEGORIES: ServiceOption["category"][] = [
  "Studio",
  "Home Service",
  "Bridal",
  "Training",
];

const formatNaira = (n: number) => `₦${n.toLocaleString()}`;

function parseJsonArray(val: any): any[] {
  try {
    if (Array.isArray(val)) return val;
    if (!val) return [];
    return JSON.parse(val);
  } catch {
    return [];
  }
}

function timeToMinutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

function minutesToTime(mins: number) {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function formatTime12(t: string) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function BookingExperience() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const serviceParam = searchParams.get("service");

  const [services, setServices] = useState<ServiceOption[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);

  const categoryMap: Record<string, ServiceOption["category"]> = {
    studio: "Studio",
    "home-service": "Home Service",
    bridal: "Bridal",
    training: "Training",
  };

  const initialCategory = categoryParam
    ? categoryMap[categoryParam] || "Studio"
    : "Studio";

  const [activeCategory, setActiveCategory] =
    useState<ServiceOption["category"]>(initialCategory);
  const [serviceId, setServiceId] = useState<string>("");
  const [variantId, setVariantId] = useState("");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [slots, setSlots] = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [dayClosed, setDayClosed] = useState(false);
  const [availabilityNote, setAvailabilityNote] = useState("");
  const [isFullDayOption, setIsFullDayOption] = useState(false);

  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalType, setLegalType] = useState<"policies" | "privacy" | null>(null);

  const openLegal = (type: "policies" | "privacy") => {
    setLegalType(type);
    setLegalModalOpen(true);
  };

  const todayStr = new Date().toISOString().split("T")[0];

  useEffect(() => {
    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped: ServiceOption[] = data
            .filter((s: any) => s.inStock !== 0)
            .map((s: any) => ({
              id: s.id,
              name: s.title || s.name || "Service",
              category: (s.category as ServiceOption["category"]) || "Studio",
              basePrice: Number(s.basePrice ?? s.base_price ?? 0),
              priceLabel:
                s.priceLabel ||
                s.price_label ||
                (Number(s.basePrice ?? s.base_price) > 0
                  ? `₦${Number(s.basePrice ?? s.base_price).toLocaleString()}`
                  : "On request"),
              note: s.note || "",
              variants: parseJsonArray(s.options ?? s.variants),
              addOns: parseJsonArray(s.addOns ?? s.add_ons),
              duration: Number(s.duration ?? 120),
              blocksSlot: Number(s.blocksSlot ?? s.blocks_slot ?? 1),
            }));

          setServices(mapped);

          const matchedService =
            (serviceParam && mapped.find((x) => x.id === serviceParam)?.id) ||
            mapped.find((x) => x.category === initialCategory)?.id ||
            mapped[0]?.id ||
            "";
          setServiceId(matchedService);
        }
      })
      .catch((err) => console.error("Failed to fetch services:", err))
      .finally(() => setLoadingServices(false));
  }, [serviceParam, initialCategory]);

  const categoryServices = services.filter((s) => s.category === activeCategory);
  const currentService =
    services.find((s) => s.id === serviceId) || categoryServices[0] || services[0];
  const currentVariant = currentService?.variants?.find((v) => v.id === variantId);

  useEffect(() => {
    setVariantId(currentService?.variants?.[0]?.id || "");
    setSelectedAddOns([]);
  }, [serviceId, currentService?.id]);

  useEffect(() => {
    if (!date) {
      setSlots([]);
      setDayClosed(false);
      setIsFullDayOption(false);
      setAvailabilityNote("");
      setTime("");
      setTimeDropdownOpen(false);
      return;
    }

    if (date < todayStr) {
      setSlots([]);
      setDayClosed(false);
      setIsFullDayOption(false);
      setTime("");
      setAvailabilityNote("Past dates cannot be booked. Please choose today or a future date.");
      return;
    }

    const serviceDuration = currentService?.duration || 120;
    const blocksSlot = currentService?.blocksSlot !== 0;

    if (!blocksSlot) {
      setSlots([]);
      setDayClosed(false);
      setIsFullDayOption(false);
      setAvailabilityNote("Training sessions are arranged separately — enter your preferred time.");
      return;
    }

    setSlotsLoading(true);
    setAvailabilityNote("");
    setIsFullDayOption(false);

    fetch(`/api/bookings?date=${date}`)
      .then((res) => res.json())
      .then((data) => {
        const weekly = data?.weeklySchedule || [];
        const exception = data?.exception || null;
        const existingBookings = data?.bookings || [];

        const dayOfWeek = new Date(`${date}T00:00:00`).getDay();
        const schedule = weekly.find((w: any) => Number(w.id) === dayOfWeek);

        let isClosed = false;
        let openStart = "09:00";
        let openEnd = "18:00";

        if (exception) {
          if (Number(exception.isOpen) === 0) {
            isClosed = true;
          } else {
            openStart = exception.startTime || "09:00";
            openEnd = exception.endTime || "18:00";
          }
        } else if (schedule) {
          if (Number(schedule.isOpen) === 0) {
            isClosed = true;
          } else {
            openStart = schedule.startTime || "09:00";
            openEnd = schedule.endTime || "18:00";
          }
        }

        if (isClosed) {
          setDayClosed(true);
          setSlots([]);
          setTime("");
          setAvailabilityNote("Closed on this date. Please choose another day.");
          return;
        }

        setDayClosed(false);

        const startMin = timeToMinutes(openStart);
        const endMin = timeToMinutes(openEnd);
        const dayLength = endMin - startMin;

        const occupied = existingBookings
          .filter((b: any) => b.status !== "Cancelled" && b.status !== "Declined")
          .map((b: any) => ({
            start: timeToMinutes(b.startTime || "00:00"),
            end: b.endTime
              ? timeToMinutes(b.endTime)
              : timeToMinutes(b.startTime || "00:00") + serviceDuration,
          }));

        if (serviceDuration > dayLength) {
          setIsFullDayOption(true);
          const fullDayFree = !occupied.some(
            (o) => startMin < o.end && endMin > o.start
          );
          if (fullDayFree) {
            setSlots([openStart]);
            setTime(openStart);
            setAvailabilityNote(
              `Full-day service (${Math.round(serviceDuration / 60)} hours) — runs beyond regular closing time.`
            );
          } else {
            setSlots([]);
            setAvailabilityNote("Date already has another booking — please choose another day.");
          }
          return;
        }

        const available: string[] = [];
        for (let t = startMin; t + serviceDuration <= endMin; t += 30) {
          const conflict = occupied.some(
            (o) => t < o.end && t + serviceDuration > o.start
          );
          if (!conflict) {
            available.push(minutesToTime(t));
          }
        }

        setSlots(available);
        if (available.length === 0) {
          setAvailabilityNote("No available slots for this duration on this date.");
        }
      })
      .catch(() => {
        setAvailabilityNote("Could not load availability. Try another date.");
      })
      .finally(() => setSlotsLoading(false));
  }, [date, currentService?.id, currentService?.duration, currentService?.blocksSlot, todayStr]);

  const basePrice = currentVariant
    ? currentVariant.price
    : currentService?.basePrice || 0;
  const addOnsTotal = selectedAddOns.reduce((sum, id) => {
    const found = currentService?.addOns?.find((a) => a.id === id);
    return sum + (found?.price || 0);
  }, 0);

  const total = basePrice + addOnsTotal;
  const deposit = Math.round(total / 2);

  const computedEndTime =
    currentService?.blocksSlot !== 0 && time
      ? minutesToTime(timeToMinutes(time) + (currentService?.duration || 120))
      : "";

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed || !currentService || submitting) return;
    if (date < todayStr) {
      setAvailabilityNote("Past dates cannot be booked.");
      return;
    }

    setSubmitting(true);

    const selectedAddonObjects = selectedAddOns
      .map((id) => currentService.addOns?.find((x) => x.id === id))
      .filter(Boolean);

    const addonLabels = selectedAddonObjects
      .map((a: any) => `${a.label} (+${formatNaira(a.price)})`)
      .join(", ");

    const payload = {
      serviceId: currentService.id,
      serviceName: currentService.name,
      variant: currentVariant?.label || "",
      addOns: selectedAddonObjects,
      total,
      deposit,
      customerName: name,
      phone,
      date,
      startTime: time,
      endTime: computedEndTime,
      location,
      notes,
    };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!res.ok) {
        console.error("Booking save failed:", result);
        alert("Could not save booking: " + (result.error || "Unknown error"));
        setSubmitting(false);
        return;
      }
    } catch (err) {
      console.error("Failed to save booking:", err);
      alert("Network error saving booking");
      setSubmitting(false);
      return;
    }

    const message =
      `Hi Zabak Mua, I'd like to book and I'm sending my deposit receipt.\n\n` +
      `Service: ${currentService.name}${currentVariant ? ` (${currentVariant.label})` : ""}\n` +
      `Add-ons: ${addonLabels || "None"}\n` +
      `Date & Time: ${date} at ${time}${computedEndTime ? ` – ${computedEndTime}` : ""}\n` +
      `Total: ${formatNaira(total)}\n` +
      `50% Deposit: ${formatNaira(deposit)}\n\n` +
      `Name: ${name}\n` +
      `Number: ${phone}\n` +
      `Location: ${location || "Studio"}\n` +
      `Note: ${notes || "None"}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setSubmitting(false);
  };

  if (loadingServices) {
    return (
      <div className="flex justify-center py-24">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-khaki-500 border-t-rust-500" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-10 pb-16">

      <Link
        href="/services"
        className="inline-flex items-center gap-2 font-brand text-[10px] font-bold uppercase tracking-[0.2em] text-maple-900/60 hover:text-rust-500 transition-colors mb-10"
      >
        ← Back to Services
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-7 flex flex-col gap-12">

          {/* 01 · CATEGORY */}
          <section className="pb-9 border-b border-maple-900/15">
            <p className="font-brand text-[10px] uppercase tracking-[0.32em] text-rust-500 font-semibold mb-5">
              01 · Category
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-md px-4 py-2.5 font-brand text-[10px] uppercase tracking-[0.16em] border transition-all ${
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

          {/* 02 · SERVICE */}
          <section className="pb-9 border-b border-maple-900/15">
            <p className="font-brand text-[10px] uppercase tracking-[0.32em] text-rust-500 font-semibold mb-5">
              02 · Service
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categoryServices.map((item) => {
                const active = serviceId === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setServiceId(item.id)}
                    className={`rounded-md text-left p-5 border transition-all ${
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
                    {item.note && (
                      <span className="block font-sans text-[12px] text-maple-900/65 leading-snug mt-2">
                        {item.note}
                      </span>
                    )}
                    <span className="block font-brand text-[11px] font-bold text-rust-500 mt-2.5">
                      {item.priceLabel}
                    </span>
                    {item.blocksSlot !== 0 && item.duration ? (
                      <span className="block font-sans text-[11px] text-maple-900/50 mt-1">
                        Duration: {Math.round((item.duration || 120) / 60)}h
                      </span>
                    ) : (
                      <span className="block font-sans text-[11px] text-maple-900/50 mt-1">
                        No appointment slot blocked
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 03 · OPTIONS */}
          {(currentService?.variants?.length || currentService?.addOns?.length) ? (
            <section className="pb-9 border-b border-maple-900/15">
              <p className="font-brand text-[10px] uppercase tracking-[0.32em] text-rust-500 font-semibold mb-5">
                03 · Options
              </p>

              {currentService.variants && currentService.variants.length > 0 && (
                <div className="mb-7">
                  <p className="font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/55 mb-3">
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
                          className={`rounded-md px-4 py-2.5 border font-sans text-[13px] transition-all ${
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

              {currentService.addOns && currentService.addOns.length > 0 && (
                <div>
                  <p className="font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/55 mb-3">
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
                          className={`rounded-md inline-flex items-center gap-2 px-4 py-2.5 border font-sans text-[13px] transition-all ${
                            active
                              ? "border-rust-500 bg-rust-500 text-cream"
                              : "border-maple-900/15 bg-cream text-maple-900 hover:border-maple-900/40"
                          }`}
                        >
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

          {/* 04 · DETAILS */}
          <section>
            <p className="font-brand text-[10px] uppercase tracking-[0.32em] text-rust-500 font-semibold mb-5">
              04 · Your Details
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
              <div>
                <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/65 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-md bg-cream border border-maple-900/20 px-4 py-3 font-sans text-[14.5px] text-maple-900 placeholder:text-maple-900/35 outline-none transition-colors focus:border-rust-500 focus:ring-1 focus:ring-rust-500/25"
                />
              </div>

              <div>
                <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/65 mb-2">
                  Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234..."
                  className="w-full rounded-md bg-cream border border-maple-900/20 px-4 py-3 font-sans text-[14.5px] text-maple-900 placeholder:text-maple-900/35 outline-none transition-colors focus:border-rust-500 focus:ring-1 focus:ring-rust-500/25"
                />
              </div>

              <div>
                <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/65 mb-2">
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  min={todayStr}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setTime("");
                    setTimeDropdownOpen(false);
                  }}
                  className="w-full rounded-md bg-cream border border-maple-900/20 px-4 py-3 font-sans text-[14.5px] text-maple-900 outline-none transition-colors focus:border-rust-500 focus:ring-1 focus:ring-rust-500/25"
                />
                <p className="mt-1.5 font-sans text-[11px] text-maple-900/50">
                  Past dates are disabled
                </p>
              </div>

              {/* CLEAN TIME SELECTOR */}
              <div className="relative">
                <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/65 mb-2">
                  {isFullDayOption ? "Full-Day Booking" : "Select Time"}
                </label>

                {!date ? (
                  <div className="w-full rounded-md bg-cream/60 border border-maple-900/15 px-4 py-3 font-sans text-[13.5px] text-maple-900/45">
                    Pick a date first
                  </div>
                ) : date < todayStr ? (
                  <div className="w-full rounded-md bg-red-50/60 border border-red-200 px-4 py-3 font-sans text-[13.5px] text-red-600">
                    Past date not allowed
                  </div>
                ) : currentService?.blocksSlot === 0 ? (
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-md bg-cream border border-maple-900/20 px-4 py-3 font-sans text-[14.5px] text-maple-900 outline-none transition-colors focus:border-rust-500 focus:ring-1 focus:ring-rust-500/25"
                  />
                ) : slotsLoading ? (
                  <div className="w-full rounded-md bg-cream/60 border border-maple-900/15 px-4 py-3 font-sans text-[13.5px] text-maple-900/50">
                    Loading times...
                  </div>
                ) : dayClosed ? (
                  <div className="w-full rounded-md bg-red-50/60 border border-red-200 px-4 py-3 font-sans text-[13.5px] text-red-600">
                    Closed on this day
                  </div>
                ) : isFullDayOption && slots.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setTime(slots[0])}
                    className="w-full rounded-md border border-rust-500 bg-rust-500 text-cream px-4 py-3.5 font-brand text-[10.5px] font-bold uppercase tracking-[0.18em] hover:bg-rust-700 transition-colors"
                  >
                    Full Day Booking — {formatTime12(slots[0])} Start
                  </button>
                ) : slots.length > 0 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setTimeDropdownOpen((o) => !o)}
                      className="w-full rounded-md bg-cream border border-maple-900/20 px-4 py-3 flex items-center justify-between font-sans text-[14.5px] text-maple-900 outline-none transition-colors focus:border-rust-500"
                    >
                      <span className={time ? "text-maple-900" : "text-maple-900/40"}>
                        {time ? formatTime12(time) : "Choose an available time"}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-maple-900/50 transition-transform ${
                          timeDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {timeDropdownOpen && (
                      <div className="absolute left-0 right-0 z-30 mt-1 max-h-56 overflow-y-auto rounded-md bg-cream border border-maple-900/20 shadow-xl">
                        {slots.map((s) => {
                          const active = time === s;
                          return (
                            <button
                              type="button"
                              key={s}
                              onClick={() => {
                                setTime(s);
                                setTimeDropdownOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2.5 font-sans text-[13.5px] transition-colors flex items-center justify-between ${
                                active
                                  ? "bg-rust-500 text-cream font-semibold"
                                  : "text-maple-900 hover:bg-khaki-100"
                              }`}
                            >
                              {formatTime12(s)}
                              {active && <Check className="w-3.5 h-3.5" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="w-full rounded-md bg-red-50/60 border border-red-200 px-4 py-3 font-sans text-[13.5px] text-red-600">
                    No times available for this date
                  </div>
                )}
              </div>

              {availabilityNote && date && (
                <div className="sm:col-span-2">
                  <p className="font-sans text-[12.5px] text-maple-900/65 italic">
                    {availabilityNote}
                  </p>
                </div>
              )}

              <div className="sm:col-span-2">
                <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/65 mb-2">
                  Detailed Location (if Home Service)
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="House address / estate / landmark"
                  className="w-full rounded-md bg-cream border border-maple-900/20 px-4 py-3 font-sans text-[14.5px] text-maple-900 placeholder:text-maple-900/35 outline-none transition-colors focus:border-rust-500 focus:ring-1 focus:ring-rust-500/25"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/65 mb-2">
                  Note for Artist
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Occasion, inspiration, skin sensitivities..."
                  className="w-full rounded-md bg-cream border border-maple-900/20 px-4 py-3 font-sans text-[14.5px] text-maple-900 placeholder:text-maple-900/35 outline-none transition-colors focus:border-rust-500 focus:ring-1 focus:ring-rust-500/25 resize-none"
                />
              </div>
            </div>
          </section>

        </div>

        {/* RIGHT: SUMMARY */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <form
            onSubmit={handleWhatsAppSubmit}
            className="rounded-md bg-maple-900 text-cream lg:border lg:border-khaki-500/20 w-screen relative left-1/2 -translate-x-1/2 lg:w-auto lg:left-0 lg:translate-x-0 px-7 py-12 lg:p-10"
          >
            <p className="font-brand text-[9px] uppercase tracking-[0.32em] text-khaki-500 mb-2">
              Reservation Summary
            </p>
            <h3 className="font-serif text-[28px] md:text-[32px] leading-[1.05] font-medium mb-8 text-cream">
              Your Experience
            </h3>

            <div className="flex flex-col gap-3 pb-7 border-b border-khaki-500/15 font-sans text-[13.5px] text-khaki-100/85">
              <div className="flex justify-between gap-4 items-start">
                <span className="leading-snug">
                  {currentService?.name || "Select a service"}
                  {currentVariant ? ` (${currentVariant.label})` : ""}
                </span>
                <span className="font-brand text-[12.5px] text-cream shrink-0">
                  {formatNaira(basePrice)}
                </span>
              </div>

              {selectedAddOns.map((id) => {
                const addon = currentService?.addOns?.find((a) => a.id === id);
                if (!addon) return null;
                return (
                  <div key={id} className="flex justify-between text-khaki-100/65">
                    <span>+ {addon.label}</span>
                    <span className="font-brand text-[12px] shrink-0">
                      +{formatNaira(addon.price)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="py-7 flex flex-col gap-3 border-b border-khaki-500/15">
              <div className="flex justify-between items-baseline font-sans text-[13.5px] text-khaki-100/70">
                <span>Total</span>
                <span>{formatNaira(total)}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-sans text-[13.5px] text-rust-500 font-medium">
                  50% Deposit Due
                </span>
                <span className="font-serif text-[22px] text-rust-500 leading-none">
                  {formatNaira(deposit)}
                </span>
              </div>
            </div>

            <div className="my-6 rounded-md bg-cream/10 border border-khaki-500/25 p-4">
              <p className="font-brand text-[9px] uppercase tracking-[0.22em] text-rust-500 font-semibold mb-2.5">
                Transfer Deposit To
              </p>
              <div className="font-sans text-[13.5px] text-cream leading-[1.85]">
                <p className="font-brand text-[15px] font-bold tracking-wider text-cream">
                  1487778976
                </p>
                <p className="text-khaki-100/85">ACCESS BANK</p>
                <p className="text-khaki-100/85">Akanbi Zainab Bukola</p>
              </div>
              <p className="font-sans text-[11px] text-khaki-100/60 leading-relaxed mt-3 pt-2.5 border-t border-khaki-500/20">
                Send receipt directly on WhatsApp after transferring.
              </p>
            </div>

            <label className="flex items-start gap-3 cursor-pointer mb-7">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 accent-rust-500 w-3.5 h-3.5"
              />
              <span className="font-sans text-[11.5px] text-khaki-100/70 leading-relaxed">
                I understand the 50% deposit is non-refundable and agree to the{" "}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    openLegal("policies");
                  }}
                  className="text-cream underline underline-offset-2 hover:text-rust-500 transition-colors"
                >
                  booking terms
                </button>
                .
              </span>
            </label>

            <button
              type="submit"
              disabled={!agreed || !currentService || !date || !time || date < todayStr || submitting}
              className="w-full rounded-md bg-rust-500 py-4 font-brand text-[10.5px] font-bold uppercase tracking-[0.2em] text-cream transition-all hover:bg-rust-700 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              {submitting ? "Saving Booking..." : "Send Booking & Receipt on WhatsApp"}
            </button>

            <p className="mt-4 text-center font-sans text-[11px] text-khaki-100/55 leading-relaxed">
              Attach your transfer receipt in the WhatsApp chat.
            </p>
          </form>
        </div>

      </div>

      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        type={legalType}
      />
    </div>
  );
}

export default function BookPage() {
  return (
    <main className="w-full bg-background text-maple-900 min-h-screen">

      <section
        id="book-hero"
        className="relative w-full h-[46vh] md:h-[54vh] min-h-[340px] bg-maple-900 overflow-hidden"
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
          <h1 className="font-serif text-[42px] sm:text-[58px] md:text-[72px] text-cream leading-[1.02] font-medium tracking-tight text-center drop-shadow-[0_2px_20px_rgba(58,34,20,0.55)]">
            Book Your <span className="italic text-rust-500">Experience</span>
          </h1>
        </div>
      </section>

      <div className="pt-12 md:pt-16">
        <Suspense fallback={<div className="text-center font-sans text-[14px] text-maple-900/60 py-16">Loading...</div>}>
          <BookingExperience />
        </Suspense>
      </div>

    </main>
  );
}
