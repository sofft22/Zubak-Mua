"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type FilterStatus = "All" | "Pending" | "Confirmed" | "Declined";

export default function AdminBookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>("All");

  const loadBookings = async () => {
    if (localStorage.getItem("ma_admin_logged_in") !== "true") {
      router.push("/admin/login");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();
      const list = Array.isArray(data) ? data : [];

      // Sort: upcoming by date/time ascending first, past at bottom
      const today = new Date().toISOString().split("T")[0];
      list.sort((a, b) => {
        const aPast = a.date < today ? 1 : 0;
        const bPast = b.date < today ? 1 : 0;
        if (aPast !== bPast) return aPast - bPast;
        return `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`);
      });

      setBookings(list);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
    await fetch("/api/bookings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: newStatus }),
    });
  };

  const deleteBooking = async (id: string) => {
    if (!confirm("Delete this booking permanently?")) return;
    setBookings((prev) => prev.filter((b) => b.id !== id));
    await fetch(`/api/bookings?id=${id}`, { method: "DELETE" });
  };

  const counts = {
    All: bookings.length,
    Pending: bookings.filter((b) => (b.status || "Pending") === "Pending").length,
    Confirmed: bookings.filter((b) => b.status === "Confirmed").length,
    Declined: bookings.filter((b) => b.status === "Declined").length,
  };

  const filtered =
    filter === "All"
      ? bookings
      : bookings.filter((b) => (b.status || "Pending") === filter);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 min-h-screen bg-background">

      {/* HEADER */}
      <div className="mb-8 border-b border-maple-900/10 pb-6">
        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.25em] text-rust-500">
          Schedule
        </p>
        <h1 className="mt-1 font-serif text-[34px] text-maple-900 font-medium">
          Bookings
        </h1>
        <p className="mt-1.5 font-sans text-[13px] text-maple-900/60">
          Review requests, approve to lock the slot, or decline to free it.
        </p>
      </div>

      {/* STATS STRIP */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <div className="bg-cream border border-maple-900/10 p-4">
          <p className="font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/55">Total</p>
          <p className="font-serif text-[28px] text-maple-900 leading-none mt-1">{counts.All}</p>
        </div>
        <div className="bg-cream border border-maple-900/10 p-4">
          <p className="font-brand text-[9px] uppercase tracking-[0.2em] text-amber-700/80">Pending</p>
          <p className="font-serif text-[28px] text-amber-700 leading-none mt-1">{counts.Pending}</p>
        </div>
        <div className="bg-cream border border-maple-900/10 p-4">
          <p className="font-brand text-[9px] uppercase tracking-[0.2em] text-green-700/80">Confirmed</p>
          <p className="font-serif text-[28px] text-green-700 leading-none mt-1">{counts.Confirmed}</p>
        </div>
        <div className="bg-cream border border-maple-900/10 p-4">
          <p className="font-brand text-[9px] uppercase tracking-[0.2em] text-red-600/80">Declined</p>
          <p className="font-serif text-[28px] text-red-600 leading-none mt-1">{counts.Declined}</p>
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap gap-2 mb-8">
        {(["All", "Pending", "Confirmed", "Declined"] as FilterStatus[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 font-brand text-[10px] uppercase tracking-[0.16em] border transition-all ${
              filter === tab
                ? "bg-maple-900 text-cream border-maple-900"
                : "bg-transparent text-maple-900/70 border-maple-900/20 hover:border-maple-900/50"
            }`}
          >
            {tab} ({counts[tab]})
          </button>
        ))}
      </div>

      {/* LIST */}
      {loading ? (
        <div className="flex justify-center py-24">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-khaki-500 border-t-rust-500" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center bg-cream border border-maple-900/10">
          <p className="font-serif text-[22px] text-maple-900/70">
            No {filter === "All" ? "" : filter.toLowerCase()} bookings
          </p>
          <p className="font-sans text-[13px] text-maple-900/50 mt-1">
            New booking requests will appear here.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {filtered.map((b) => {
            let parsedAddons: any[] = [];
            try {
              parsedAddons =
                typeof b.addOns === "string" ? JSON.parse(b.addOns || "[]") : b.addOns || [];
            } catch {}

            const cleanPhone = (b.phone || "").replace(/[^0-9]/g, "");
            const waNumber = cleanPhone.startsWith("0")
              ? `234${cleanPhone.slice(1)}`
              : cleanPhone;

            const status = b.status || "Pending";

            return (
              <div
                key={b.id}
                className="bg-cream border border-maple-900/10 p-6 md:p-7 flex flex-col gap-5"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
                  {/* LEFT: DATE + TITLE */}
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center justify-center h-16 w-16 bg-khaki-100 shrink-0 border border-maple-900/10">
                      <span className="font-brand text-[9px] font-bold uppercase text-rust-500">
                        {b.date
                          ? new Date(`${b.date}T00:00:00`).toLocaleDateString("en-GB", {
                              month: "short",
                            })
                          : "—"}
                      </span>
                      <span className="font-serif text-[22px] text-maple-900 leading-none mt-1">
                        {b.date ? new Date(`${b.date}T00:00:00`).getDate() : "—"}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-[22px] text-maple-900 font-medium leading-snug">
                        {b.serviceName}
                        {b.variant ? ` — ${b.variant}` : ""}
                      </h3>

                      <p className="font-sans text-[13.5px] text-maple-900/75 mt-1">
                        {b.customerName} ·{" "}
                        <a
                          href={`https://wa.me/${waNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-rust-500 underline"
                        >
                          {b.phone}
                        </a>
                      </p>

                      <div className="flex flex-wrap items-center gap-2 mt-2.5">
                        <span className="bg-khaki-100 px-2.5 py-1 font-sans text-[11.5px] text-maple-900">
                          {b.startTime}
                          {b.endTime ? ` – ${b.endTime}` : ""}
                        </span>

                        <span
                          className={`px-2.5 py-1 font-brand text-[9px] font-bold uppercase tracking-wider ${
                            status === "Confirmed"
                              ? "bg-green-100 text-green-800"
                              : status === "Declined" || status === "Cancelled"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {status !== "Confirmed" && (
                      <button
                        onClick={() => updateStatus(b.id, "Confirmed")}
                        className="rounded-none bg-rust-500 px-5 py-2.5 font-brand text-[10px] font-bold uppercase tracking-[0.16em] text-cream hover:bg-rust-700 transition-colors"
                      >
                        Approve
                      </button>
                    )}
                    {status !== "Declined" && status !== "Cancelled" && (
                      <button
                        onClick={() => updateStatus(b.id, "Declined")}
                        className="rounded-none border border-maple-900/25 px-5 py-2.5 font-brand text-[10px] font-bold uppercase tracking-[0.16em] text-maple-900 hover:bg-khaki-100 transition-colors"
                      >
                        Decline
                      </button>
                    )}
                    <button
                      onClick={() => deleteBooking(b.id)}
                      className="rounded-none border border-red-200 px-5 py-2.5 font-brand text-[10px] font-bold uppercase tracking-[0.16em] text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* DETAILS */}
                <div className="pt-4 border-t border-maple-900/10 grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-[13px] text-maple-900/80">
                  {parsedAddons.length > 0 && (
                    <div>
                      <span className="block font-brand text-[9px] uppercase tracking-[0.18em] text-maple-900/50 mb-1">
                        Add-ons
                      </span>
                      <p>
                        {parsedAddons
                          .map(
                            (a: any) =>
                              `${a.label || a} (+₦${Number(a.price || 0).toLocaleString()})`
                          )
                          .join(", ")}
                      </p>
                    </div>
                  )}

                  {(b.total > 0 || b.deposit > 0) && (
                    <div>
                      <span className="block font-brand text-[9px] uppercase tracking-[0.18em] text-maple-900/50 mb-1">
                        Total / Deposit
                      </span>
                      <p>
                        ₦{Number(b.total || 0).toLocaleString()} ·{" "}
                        <span className="text-rust-500 font-semibold">
                          Deposit: ₦{Number(b.deposit || 0).toLocaleString()}
                        </span>
                      </p>
                    </div>
                  )}

                  {b.location && (
                    <div>
                      <span className="block font-brand text-[9px] uppercase tracking-[0.18em] text-maple-900/50 mb-1">
                        Detailed Location
                      </span>
                      <p>{b.location}</p>
                    </div>
                  )}

                  {b.notes && (
                    <div className="sm:col-span-2">
                      <span className="block font-brand text-[9px] uppercase tracking-[0.18em] text-maple-900/50 mb-1">
                        Note for Artist
                      </span>
                      <p>{b.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
