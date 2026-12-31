"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV_ITEMS = [
  { label: "Bookings", href: "/admin/bookings", icon: "calendar" },
  { label: "Services", href: "/admin/services", icon: "services" },
  { label: "Availability", href: "/admin/availability", icon: "clock" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("ma_admin_logged_in");
    router.push("/admin/login");
  };

  const renderIcon = (name: string) => {
    const cls = "h-5 w-5";
    switch (name) {
      case "services":
        return (
          <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 4l-2 2m0 0L6 12m6-6l4 4m-4-4l-2 2m8 0l-4 4m4-4l-2-2m0 0l-2 2m-6 6l-4 4m4-4l2 2m-2-2l-2-2m8 0l-2 2m2-2l2-2m-2 2l-4 4m4-4l4 4m-8 0l-2-2m2 2l2 2" />
          </svg>
        );
      case "calendar":
        return (
          <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
          </svg>
        );
      case "clock":
        return (
          <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex w-64 flex-col bg-cream h-screen sticky top-0 fixed inset-y-0 left-0 z-50 border-r border-maple-900/10">
        <div className="flex h-[72px] items-center px-8 border-b border-maple-900/10">
          <span
            className="text-[20px] font-semibold uppercase tracking-[0.15em] text-rust-500"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Zabak Mua
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-md px-4 py-3 font-sans text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-rust-500 text-cream"
                    : "text-maple-900/75 hover:bg-khaki-100 hover:text-maple-900"
                }`}
              >
                {renderIcon(item.icon)}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-maple-900/10">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-4 py-3 font-sans text-[13px] font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Log Out
          </button>
        </div>
      </aside>

      {/* MOBILE BOTTOM NAV */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-[100] flex h-[64px] items-center justify-around border-t border-maple-900/10 bg-cream shadow-[0_-4px_20px_rgba(58,34,20,0.08)]">
        {NAV_ITEMS.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 w-20 h-full transition-colors ${
                active ? "text-rust-500" : "text-maple-900/45"
              }`}
            >
              {renderIcon(item.icon)}
              <span className="font-brand text-[9px] font-bold uppercase tracking-[0.1em]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export default AdminNav;
