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

      {/* DESKTOP SIDEBAR */}
      <div className="hidden lg:block lg:w-[260px] fixed inset-y-0 left-0 z-50 border-r border-maple-900/10 bg-cream">
        <AdminNav />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 w-full lg:pl-[260px] flex flex-col min-h-screen">

        {/* STICKY HEADER */}
        <header className="sticky top-0 z-40 flex h-[70px] items-center justify-center lg:justify-start lg:px-10 bg-background/85 backdrop-blur-md border-b border-maple-900/10">
          <span
            className="text-[22px] font-semibold uppercase tracking-[0.2em] text-rust-500"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Zabak Mua
          </span>
        </header>

        {/* PAGE CONTENT — extra bottom padding so mobile bottom nav doesn't overlap */}
        <main className="flex-1 pb-[90px] lg:pb-0">
          {children}
        </main>
      </div>

    </div>
  );
}
