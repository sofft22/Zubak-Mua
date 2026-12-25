"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function AdminAvailabilityPage() {
  const router = useRouter();
  const [schedule, setSchedule] = useState<any[]>([]);
  const [exceptions, setExceptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [exDate, setExDate] = useState("");
  const [exIsOpen, setExIsOpen] = useState(false);
  const [exStart, setExStart] = useState("09:00");
  const [exEnd, setExEnd] = useState("18:00");

  const loadData = async () => {
    if (localStorage.getItem("ma_admin_logged_in") !== "true") {
      router.push("/admin/login");
      return;
    }
    try {
      const res = await fetch("/api/availability");
      const data = (await res.json()) as { schedule?: any[]; exceptions?: any[] };
      if (data.schedule) setSchedule(data.schedule);
      if (data.exceptions) setExceptions(data.exceptions);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleWeeklyChange = (id: number, field: string, value: any) => {
    setSchedule((prev) =>
      prev.map((day) => (day.id === id ? { ...day, [field]: value } : day))
    );
  };

  const saveWeekly = async () => {
    setSaving(true);
    await fetch("/api/availability", {
      method: "POST",
      body: JSON.stringify({ type: "weekly", schedule }),
    });
    setSaving(false);
    alert("Weekly schedule updated!");
  };

  const addException = async () => {
    if (!exDate) return alert("Please select a date");
    await fetch("/api/availability", {
      method: "POST",
      body: JSON.stringify({
        type: "exception",
        date: exDate,
        isOpen: exIsOpen ? 1 : 0,
        startTime: exStart,
        endTime: exEnd,
      }),
    });
    setExDate("");
    loadData();
  };

  const deleteException = async (id: string) => {
    if (!confirm("Remove this exception?")) return;
    await fetch(`/api/availability?id=${id}`, { method: "DELETE" });
    loadData();
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-khaki-500 border-t-rust-500" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-10 min-h-screen bg-background">

      <div className="mb-10 border-b border-maple-900/10 pb-6">
        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.25em] text-rust-500/80">
          Schedule
        </p>
        <h1 className="mt-1 font-serif text-[34px] text-maple-900 font-medium">
          My Availability
        </h1>
      </div>

      {/* WEEKLY SCHEDULE */}
      <div className="mb-12 rounded-md bg-cream border border-maple-900/10 shadow-sm p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-[24px] text-maple-900">My Standard Week</h2>
          <button
            onClick={saveWeekly}
            disabled={saving}
            className="rounded-md bg-rust-500 px-6 py-2.5 font-brand text-[10px] font-bold uppercase tracking-[0.15em] text-cream hover:bg-rust-700 transition-colors"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        <div className="flex flex-col divide-y divide-maple-900/5">
          {schedule.map((day) => (
            <div key={day.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4 w-40">
                <span className="font-sans text-[14px] font-medium text-maple-900">{DAYS[day.id]}</span>
                <button
                  onClick={() => handleWeeklyChange(day.id, "isOpen", day.isOpen ? 0 : 1)}
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                    day.isOpen ? "bg-rust-500" : "bg-maple-900/20"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-cream transition-transform ${
                      day.isOpen ? "translate-x-[18px]" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>

              {day.isOpen ? (
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    value={day.startTime}
                    onChange={(e) => handleWeeklyChange(day.id, "startTime", e.target.value)}
                    className="rounded-md border border-maple-900/20 bg-background px-3 py-1.5 font-sans text-[13px] outline-none focus:border-rust-500"
                  />
                  <span className="font-sans text-[13px] text-muted">to</span>
                  <input
                    type="time"
                    value={day.endTime}
                    onChange={(e) => handleWeeklyChange(day.id, "endTime", e.target.value)}
                    className="rounded-md border border-maple-900/20 bg-background px-3 py-1.5 font-sans text-[13px] outline-none focus:border-rust-500"
                  />
                  <span className="font-sans text-[11px] text-muted ml-1">(Next day if past midnight)</span>
                </div>
              ) : (
                <span className="font-sans text-[13px] text-muted italic">Closed</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* EXCEPTIONS */}
      <div className="rounded-md bg-cream border border-maple-900/10 shadow-sm p-6 md:p-8">
        <h2 className="font-serif text-[24px] text-maple-900 mb-6">Time Off & Exceptions</h2>

        <div className="rounded-md bg-background p-4 border border-maple-900/10 mb-6 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block font-brand text-[10px] font-bold uppercase tracking-[0.15em] text-maple-900/60 mb-1">
              Date
            </label>
            <input
              type="date"
              value={exDate}
              onChange={(e) => setExDate(e.target.value)}
              className="w-full rounded-md border border-maple-900/20 bg-cream px-4 py-2.5 font-sans text-[13px] outline-none focus:border-rust-500"
            />
          </div>

          <div className="flex items-center gap-2 py-2">
            <button
              onClick={() => setExIsOpen(!exIsOpen)}
              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                exIsOpen ? "bg-rust-500" : "bg-maple-900/20"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-cream transition-transform ${
                  exIsOpen ? "translate-x-[18px]" : "translate-x-0.5"
                }`}
              />
            </button>
            <span className="font-sans text-[12px] text-maple-900 font-medium">
              {exIsOpen ? "Custom Hours" : "Closed"}
            </span>
          </div>

          {exIsOpen && (
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={exStart}
                onChange={(e) => setExStart(e.target.value)}
                className="rounded-md border border-maple-900/20 bg-cream px-3 py-2 font-sans text-[13px] outline-none focus:border-rust-500"
              />
              <span className="font-sans text-[13px] text-muted">to</span>
              <input
                type="time"
                value={exEnd}
                onChange={(e) => setExEnd(e.target.value)}
                className="rounded-md border border-maple-900/20 bg-cream px-3 py-2 font-sans text-[13px] outline-none focus:border-rust-500"
              />
            </div>
          )}

          <button
            onClick={addException}
            className="rounded-md bg-maple-900 px-5 py-2.5 font-brand text-[10px] font-bold uppercase tracking-widest text-cream hover:bg-rust-500 transition-colors"
          >
            Add
          </button>
        </div>

        {exceptions.length === 0 ? (
          <p className="font-sans text-[13px] text-muted text-center py-4">
            No exceptions set. You are following your standard weekly schedule.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {exceptions.map((ex) => (
              <li
                key={ex.id}
                className="flex items-center justify-between rounded-md bg-background p-3 border border-maple-900/10"
              >
                <div>
                  <p className="font-sans text-[14px] font-medium text-maple-900">
                    {new Date(ex.date).toLocaleDateString("en-GB", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <p className="font-sans text-[12px] text-muted mt-0.5">
                    {ex.isOpen ? `${ex.startTime} - ${ex.endTime}` : "Closed all day"}
                  </p>
                </div>
                <button
                  onClick={() => deleteException(ex.id)}
                  className="rounded-md font-brand text-[10px] font-bold uppercase tracking-wider text-red-500 hover:underline px-2 py-1"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
}
