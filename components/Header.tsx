"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/app/CartContext";

const WHATSAPP_NUMBER = "447393157901"; 

function whatsappLink() {
  const text = "Hi Zubak Mua! I'd love to ask a question about booking a glam session.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function Header() {
  const { cartCount, setIsCartOpen } = useCart();
  const router = useRouter();
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Mobile states for dropdowns
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  
  // Desktop states for hover
  const [desktopShopOpen, setDesktopShopOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);

  const [scrolled, setScrolled] = useState(0);
  const [heroHeight, setHeroHeight] = useState(0);

  const [bannerText, setBannerText] = useState("");
  const [bannerActive, setBannerActive] = useState(false);
  const [isBannerClosed, setIsBannerClosed] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileShopOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.bannerActive === 1 && data.bannerText) {
          setBannerText(data.bannerText);
          setBannerActive(true);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const measure = () => {
      const el = document.getElementById("hero");
      if (el) setHeroHeight(el.offsetHeight);
      else setHeroHeight(0);
    };
    setTimeout(measure, 100);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = heroHeight > 0 && scrolled < heroHeight - 40;
  const textClass = overHero ? "text-cream" : "text-maple-900";
  const logoClass = overHero ? "text-cream" : "text-rust-500";

  const NAV = [
    { 
      label: "Services", 
      href: "/services",
      dropdown: [
        { label: "Bridal Glam", href: "/services?category=bridal" },
        { label: "Editorial & Photoshoot", href: "/services?category=editorial" },
        { label: "Soft Glam / Everyday", href: "/services?category=soft-glam" },
        { label: "Lashes & Brows", href: "/services?category=lashes" },
      ]
    },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Book Now", href: "/book" },
  ];

  const showBanner =
    bannerActive && !isBannerClosed && (pathname === "/" || pathname === "/shop");

  return (
    <>
      <header
        className="fixed left-0 right-0 top-0 z-40 transition-colors duration-300 ease-out flex flex-col"
        style={{
          backgroundColor: overHero ? "transparent" : "var(--background)",
          borderBottom: overHero ? "1px solid transparent" : "1px solid rgba(107, 66, 38, 0.1)",
        }}
      >
        {/* ANNOUNCEMENT BANNER */}
        {showBanner && (
          <div
            className={`w-full flex h-[32px] items-center justify-center relative overflow-hidden transition-colors duration-300 ${
              overHero ? "text-cream" : "text-maple-900"
            }`}
          >
            <div className="flex-1 overflow-hidden relative h-full flex items-center">
              <div className="animate-marquee whitespace-nowrap absolute flex">
                <span className="mx-4 font-brand text-[10px] font-bold uppercase tracking-[0.15em]">{bannerText}</span>
                <span className="mx-4 font-brand text-[10px] font-bold uppercase tracking-[0.15em]">{bannerText}</span>
                <span className="mx-4 font-brand text-[10px] font-bold uppercase tracking-[0.15em]">{bannerText}</span>
                <span className="mx-4 font-brand text-[10px] font-bold uppercase tracking-[0.15em]">{bannerText}</span>
              </div>
            </div>
            <button onClick={() => setIsBannerClosed(true)} className="flex-shrink-0 px-4 opacity-50 hover:opacity-100 z-10 transition-opacity">
              <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            {!overHero && <div className="absolute bottom-0 left-0 w-full h-[1px] bg-maple-900/10" />}
          </div>
        )}

        {/* DESKTOP HEADER */}
        <div className="mx-auto hidden h-[72px] w-full max-w-7xl grid-cols-3 items-center px-8 lg:grid">
          <div className="flex justify-start">
            <Link href="/" className="flex items-center">
              <span
                className={`font-serif uppercase leading-none tracking-[0.15em] transition-colors duration-300 text-[22px] font-semibold ${logoClass}`}
              >
                Zubak Mua
              </span>
            </Link>
          </div>

          <nav className="flex items-center justify-center gap-7">
            {NAV.map((item) => {
              const isDropdown = !!item.dropdown;
              const isServices = item.label === "Services";
              const isDropdownOpen = isServices ? desktopServicesOpen : false;
              
              const setDropdownOpen = (val: boolean) => {
                if (isServices) setDesktopServicesOpen(val);
              };

              return (
                <div
                  key={item.label}
                  className="relative group h-full py-6 flex items-center"
                  onMouseEnter={() => isDropdown && setDropdownOpen(true)}
                  onMouseLeave={() => isDropdown && setDropdownOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`whitespace-nowrap font-sans text-[11px] font-medium tracking-[0.15em] uppercase transition-colors duration-300 hover:text-rust-500 flex items-center gap-1 ${textClass}`}
                  >
                    {item.label}
                    {item.dropdown && (
                      <svg
                        className={`h-3 w-3 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {/* DESKTOP DROPDOWN */}
                  {item.dropdown && isDropdownOpen && (
                    <div className="absolute top-[60px] left-1/2 -translate-x-1/2 w-56 flex flex-col gap-1 rounded-xl bg-cream p-2 shadow-xl border border-maple-900/10 transition-all duration-200">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="rounded-lg px-4 py-2.5 font-sans text-[12px] font-medium text-maple-900 hover:bg-khaki-100 transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex justify-end items-center gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 font-brand text-[10px] font-bold uppercase tracking-[0.15em] transition-all ${
                overHero ? "bg-cream text-rust-500 hover:bg-khaki-50" : "bg-rust-500 text-cream hover:bg-rust-700"
              }`}
            >
              <WhatsAppIcon />
              Ask a Question
            </a>

            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Cart"
              className={`relative flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:opacity-70 ${textClass}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
                <path d="M6 8h12l-1 12H7L6 8z" />
                <path d="M9 8V6a3 3 0 016 0v2" />
              </svg>
              {cartCount > 0 && (
                <span className={`absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none transition-colors duration-300 ${overHero ? "bg-cream text-maple-900" : "bg-rust-500 text-cream"}`}>
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE HEADER */}
        <div className="mx-auto flex h-[56px] w-full max-w-7xl items-center justify-between px-5 lg:hidden">
          <div className="flex w-16 items-center justify-start">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className={`-ml-2 flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:opacity-70 ${textClass}`}
            >
              {mobileMenuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-[18px] w-[18px]">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-[18px] w-[18px]">
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>

          <div className="flex flex-1 items-center justify-center">
            <Link href="/" className="flex items-center">
              <span
                className={`font-serif uppercase leading-none tracking-[0.15em] transition-colors duration-300 text-[18px] font-semibold ${logoClass}`}
              >
                Zubak Mua
              </span>
            </Link>
          </div>

          <div className="flex w-16 items-center justify-end gap-1">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask a Question on WhatsApp"
              className={`flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:opacity-70 ${textClass}`}
            >
              <WhatsAppIcon />
            </a>
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Cart"
              className={`relative flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:opacity-70 ${textClass}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
                <path d="M6 8h12l-1 12H7L6 8z" />
                <path d="M9 8V6a3 3 0 016 0v2" />
              </svg>
              {cartCount > 0 && (
                <span className={`absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none transition-colors duration-300 ${overHero ? "bg-cream text-maple-900" : "bg-rust-500 text-cream"}`}>
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        <div
          className={`absolute left-4 right-4 z-50 overflow-hidden rounded-2xl bg-cream shadow-2xl transition-all duration-300 ease-in-out lg:hidden border border-maple-900/10 ${
            mobileMenuOpen
              ? "max-h-[85vh] opacity-100 translate-y-0"
              : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
          } ${showBanner ? "top-[88px]" : "top-[56px]"}`}
        >
          <nav className="flex flex-col p-2">
            {NAV.map((item) => {
              const isServices = item.label === "Services";
              const isDropdownOpen = isServices ? mobileServicesOpen : false;
              
              const setDropdownOpen = (val: boolean) => {
                if (isServices) setMobileServicesOpen(val);
              };

              return (
                <div key={item.label} className="flex flex-col">
                  {item.dropdown ? (
                    <>
                      <button
                        onClick={() => setDropdownOpen(!isDropdownOpen)}
                        className="flex items-center justify-between rounded-xl px-4 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-maple-900 transition-colors hover:bg-khaki-100 w-full text-left"
                      >
                        {item.label}
                        <svg
                          className={`h-4 w-4 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ${isDropdownOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
                      >
                        <div className="flex flex-col ml-4 pl-4 border-l border-maple-900/10 mb-2">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="rounded-lg px-4 py-3 font-sans text-[12px] font-medium text-maple-900/70 transition-colors hover:text-maple-900 hover:bg-khaki-100"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href || "#"}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-maple-900 transition-colors hover:bg-khaki-100"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}

            {/* MOBILE WHATSAPP CTA */}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-rust-500 px-4 py-4 font-brand text-[12px] font-bold uppercase tracking-[0.15em] text-cream transition-colors hover:bg-rust-700"
            >
              <WhatsAppIcon />
              Ask a Question
            </a>
          </nav>
        </div>
      </header>

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
