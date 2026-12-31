"use client";

import { usePathname } from "next/navigation";
import { AdminNav } from "@/components/admin/AdminNav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-background text-maple-900">

      {/* AdminNav renders BOTH desktop sidebar and mobile bottom nav */}
      <AdminNav />

      {/* MAIN CONTENT */}
      <div className="flex-1 w-full lg:pl-[260px] flex flex-col min-h-screen">

        <header className="sticky top-0 z-40 flex h-[70px] items-center justify-center lg:justify-start lg:px-10 bg-background/85 backdrop-blur-md border-b border-maple-900/10">
          <span
            className="text-[22px] font-semibold uppercase tracking-[0.2em] text-rust-500"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Zabak Mua
          </span>
        </header>

        <main className="flex-1 pb-[90px] lg:pb-0">
          {children}
        </main>
      </div>

    </div>
  );
}
