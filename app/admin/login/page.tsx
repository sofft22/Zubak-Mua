"use client";

import { AdminLoginForm } from "@/components/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen w-full bg-background text-maple-900 flex items-center justify-center px-5 py-16">

      <div className="w-full max-w-md bg-cream border border-maple-900/15 p-8 md:p-10 shadow-[0_16px_50px_rgba(58,34,20,0.08)]">

        {/* BRAND HEADER */}
        <div className="text-center mb-8">
          <p className="font-brand text-[10px] uppercase tracking-[0.35em] text-rust-500 font-semibold mb-2">
            Zabak Mua
          </p>
          <h1 className="font-serif text-[36px] sm:text-[42px] leading-[1.05] text-maple-900 font-medium">
            Admin <span className="italic text-rust-500">Portal</span>
          </h1>
        </div>

        <AdminLoginForm />

        <p className="mt-8 text-center font-sans text-[11px] text-maple-900/55">
          Authorized access only
        </p>

      </div>

    </main>
  );
}
