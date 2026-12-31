"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ServiceFormModal } from "@/components/admin/ServiceFormModal";

export default function AdminServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<any | null>(null);

  const loadServices = async () => {
    if (localStorage.getItem("ma_admin_logged_in") !== "true") {
      router.push("/admin/login");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/services");
      const data = await res.json();
      setServices(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleDelete = async (
    e: React.MouseEvent,
    id: string,
    title: string
  ) => {
    e.stopPropagation();
    if (confirm(`Delete "${title}"?`)) {
      setServices(services.filter((s) => s.id !== id));
      await fetch(`/api/services?id=${id}`, { method: "DELETE" });
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 min-h-screen bg-background">

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-maple-900/10 pb-6">
        <div>
          <p className="font-brand text-[10px] font-bold uppercase tracking-[0.25em] text-rust-500">
            Service Menu
          </p>
          <h1 className="mt-1 font-serif text-[32px] text-maple-900 font-medium">
            Manage Services
          </h1>
          <p className="mt-2 font-sans text-[13px] text-maple-900/60">
            {services.length} services available for booking
          </p>
        </div>

        <button
          onClick={() => {
            setEditingService(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-md bg-rust-500 px-6 py-3 font-brand text-[10px] font-bold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-rust-700"
        >
          + Add Service
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-24">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-khaki-500 border-t-rust-500" />
        </div>
      ) : services.length === 0 ? (
        <div className="py-24 text-center font-sans text-[14px] text-maple-900/60">
          No services yet. Click "Add Service" to create one.
        </div>
      ) : (
        <div className="rounded-md bg-cream border border-maple-900/10 overflow-hidden">
          <ul className="flex flex-col">
            {services.map((s) => {
              let minPrice = Number(s.basePrice || 0);
              try {
                const parsed =
                  typeof s.options === "string"
                    ? JSON.parse(s.options || "[]")
                    : s.options;
                if (Array.isArray(parsed) && parsed.length > 0) {
                  const optionMin = Math.min(
                    ...parsed.map((o: any) => Number(o.price) || 0)
                  );
                  if (minPrice === 0 || optionMin < minPrice) {
                    minPrice = optionMin;
                  }
                }
              } catch {}

              return (
                <li
                  key={s.id}
                  onClick={() => {
                    setEditingService(s);
                    setIsModalOpen(true);
                  }}
                  className="group flex items-center justify-between border-b border-maple-900/10 last:border-0 py-5 px-6 hover:bg-khaki-100/60 cursor-pointer transition-colors"
                >
                  <div>
                    <p className="font-serif text-[20px] text-maple-900 font-medium">
                      {s.title}
                    </p>
                    <span className="inline-block mt-1 rounded-md font-brand text-[9px] font-bold uppercase tracking-wider bg-khaki-100 text-maple-900/70 px-2 py-0.5">
                      {s.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <p className="font-brand text-[9px] font-bold uppercase tracking-widest text-maple-900/50">
                        From
                      </p>
                      <p className="font-serif text-[16px] text-rust-500 font-medium">
                        {minPrice > 0
                          ? `₦${minPrice.toLocaleString()}`
                          : "On request"}
                      </p>
                    </div>

                    <button
                      onClick={(e) => handleDelete(e, s.id, s.title)}
                      className="opacity-0 group-hover:opacity-100 text-maple-900/30 hover:text-red-600 transition-all p-2"
                    >
                      ✕
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {isModalOpen && (
        <ServiceFormModal
          service={editingService}
          onClose={() => setIsModalOpen(false)}
          onSave={loadServices}
        />
      )}
    </div>
  );
}
