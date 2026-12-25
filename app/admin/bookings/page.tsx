"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminBookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    if (localStorage.getItem("ma_admin_logged_in") !== "true") {
      router.push("/admin/login");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();
      const sorted = Array.isArray(data)
        ? data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        : [];
      setBookings(sorted);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b)));
    await fetch("/api/bookings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: newStatus }),
    });
  };

  const deleteBooking = async (id: string) => {
    if (!confirm("Delete this booking?")) return;
    setBookings(bookings.filter((b) => b.id !== id));
    await fetch(`/api/bookings?id=${id}`, { method: "DELETE" });
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 min-h-screen bg-background">

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-maple-900/10 pb-6">
        <div>
          <p className="font-brand text-[10px] font-bold uppercase tracking-[0.25em] text-rust-500">
            Schedule
          </p>
          <h1 className="mt-1 font-serif text-[32px] text-maple-900 font-medium">
            Bookings
          </h1>
          <p className="mt-2 font-sans text-[13px] text-maple-900/60">
            {bookings.length} total requests
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-24">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-khaki-500 border-t-rust-500" />
        </div>
      ) : bookings.length === 0 ? (
        <div className="py-24 text-center font-sans text-[14px] text-maple-900/60">
          No bookings yet.
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {bookings.map((b) => {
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
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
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
                      <h3 className="font-serif text-[22px] text-maple-900 font-medium">
                        {b.serviceName} {b.variant ? `(${b.variant})` : ""}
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

                {/* DETAILS GRID */}
                <div className="pt-4 border-t border-maple-900/10 grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-[13px] text-maple-900/80">
                  {parsedAddons.length > 0 && (
                    <div>
                      <span className="block font-brand text-[9px] uppercase tracking-[0.18em] text-maple-900/50 mb-1">
                        Add-ons
                      </span>
                      <p>
                        {parsedAddons
                          .map((a: any) => `${a.label || a} (+₦${Number(a.price || 0).toLocaleString()})`)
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
