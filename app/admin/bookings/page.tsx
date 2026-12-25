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
    <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-10 min-h-screen bg-background">

      <div className="mb-8 border-b border-maple-900/10 pb-6">
        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.25em] text-rust-500">Schedule</p>
        <h1 className="mt-1 font-serif text-[32px] text-maple-900 font-medium">Bookings</h1>
      </div>

      {loading ? (
        <div className="flex justify-center py-24">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-khaki-500 border-t-rust-500" />
        </div>
      ) : bookings.length === 0 ? (
        <div className="py-24 text-center font-sans text-[14px] text-maple-900/60">No bookings yet.</div>
      ) : (
        <div className="flex flex-col gap-4">
          {bookings.map((b) => {
            let parsedAddons: any[] = [];
            try {
              parsedAddons = typeof b.addOns === "string" ? JSON.parse(b.addOns) : b.addOns || [];
            } catch {}

            return (
              <div key={b.id} className="bg-cream border border-maple-900/10 p-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center justify-center h-16 w-16 bg-khaki-100 shrink-0 border border-maple-900/10">
                    <span className="font-brand text-[9px] font-bold uppercase text-rust-500">
                      {new Date(b.date).toLocaleDateString("en-GB", { month: "short" })}
                    </span>
                    <span className="font-serif text-[22px] text-maple-900 leading-none mt-1">
                      {new Date(b.date).getDate()}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-serif text-[20px] text-maple-900 font-medium">
                      {b.serviceName} {b.variant ? `(${b.variant})` : ""}
                    </h3>
                    <p className="font-sans text-[13px] text-maple-900/75">
                      {b.customerName} ·{" "}
                      <a href={`https://wa.me/234${b.phone.replace(/^0/, "")}`} target="_blank" className="text-rust-500 underline">
                        {b.phone}
                      </a>
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="bg-khaki-100 px-2 py-1 font-sans text-[11px] text-maple-900">
                        {b.startTime} {b.endTime ? `– ${b.endTime}` : ""}
                      </span>
                      <span className={`px-2 py-1 font-brand text-[9px] font-bold uppercase tracking-wider ${
                        b.status === "Confirmed"
                          ? "bg-green-100 text-green-800"
                          : b.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-800"
                      }`}>
                        {b.status || "Pending"}
                      </span>
                    </div>

                    {/* Additional details */}
                    {(b.location || b.notes || parsedAddons.length > 0) && (
                      <div className="mt-2 pt-2 border-t border-maple-900/10 font-sans text-[12px] text-maple-900/75 flex flex-col gap-1">
                        {b.location && <p><strong className="font-brand text-[9px] uppercase tracking-wider text-maple-900/60">Location:</strong> {b.location}</p>}
                        {parsedAddons.length > 0 && (
                          <p><strong className="font-brand text-[9px] uppercase tracking-wider text-maple-900/60">Add-ons:</strong>{" "}
                            {parsedAddons.map((a: any) => a.label || a).join(", ")}
                          </p>
                        )}
                        {b.notes && <p><strong className="font-brand text-[9px] uppercase tracking-wider text-maple-900/60">Note:</strong> {b.notes}</p>}
                        {b.deposit > 0 && (
                          <p><strong className="font-brand text-[9px] uppercase tracking-wider text-maple-900/60">Total / Deposit:</strong>{" "}
                            ₦{(b.total || 0).toLocaleString()} / <span className="text-rust-500 font-semibold">₦{(b.deposit || 0).toLocaleString()}</span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {b.status !== "Confirmed" && (
                    <button
                      onClick={() => updateStatus(b.id, "Confirmed")}
                      className="rounded-none bg-rust-500 px-5 py-2.5 font-brand text-[10px] font-bold uppercase tracking-[0.16em] text-cream hover:bg-rust-700 transition-colors"
                    >
                      Confirm
                    </button>
                  )}
                  <button
                    onClick={() => updateStatus(b.id, "Cancelled")}
                    className="rounded-none border border-maple-900/20 px-5 py-2.5 font-brand text-[10px] font-bold uppercase tracking-[0.16em] text-maple-900 hover:bg-khaki-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => deleteBooking(b.id)}
                    className="rounded-none border border-red-200 px-5 py-2.5 font-brand text-[10px] font-bold uppercase tracking-[0.16em] text-red-600 hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
