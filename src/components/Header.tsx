"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_INFO } from "@/lib/siteData";

export default function Header() {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const mobileMenuOpen = menuOpenPath === pathname;
  const setMobileMenuOpen = (open: boolean) => {
    setMenuOpenPath(open ? pathname : null);
  };

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "Formations", href: "/formations" },
    { name: "À Propos", href: "/a-propos" },
    { name: "Admission", href: "/admission" },
    { name: "Inscription", href: "/inscription" },
    { name: "Galerie", href: "/galerie" },
    { name: "Boutique", href: "/boutique" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F3EE]/75 backdrop-blur-md border-[#EAE0D5]/70 shadow-xs"
          : "bg-[#F8F3EE] border-[#EAE0D5]"
      }`}
    >
      <div className="flex justify-between items-center lg:grid lg:grid-cols-[1fr_auto_1fr] w-full px-4 py-3 sm:px-6 sm:py-4 max-w-[1280px] mx-auto gap-4 lg:gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 lg:justify-self-start">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#E6D8CA] bg-white shadow-xs group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
            <img
              src={SITE_INFO.logoUrl}
              alt="Logo CFP Ndoulo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-display-lg-mobile text-lg sm:text-xl md:text-2xl font-bold text-[#63240D] whitespace-nowrap">
            CFP Ndoulo
          </span>
        </Link>

        {/* Desktop Navigation — Perfectly Centered */}
        <nav className="hidden lg:flex items-center justify-center lg:justify-self-center gap-4 xl:gap-7">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label-md text-sm transition-all relative py-1 whitespace-nowrap border-b-2 ${
                  isActive
                    ? "text-[#63240D] font-bold border-[#63240D]"
                    : "text-[#6B5E57] font-medium border-transparent hover:text-[#63240D]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Spacer on Desktop for exact centering */}
        <div className="hidden lg:block" aria-hidden="true" />

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-[#63240D] p-2 focus:outline-none rounded-lg hover:bg-[#F3E8DC] transition-colors min-touch-target flex items-center justify-center"
          aria-label="Menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Drawer — Overlay + Slide */}
      <div
        className={`lg:hidden fixed inset-0 top-[calc(3.25rem+1px)] sm:top-[calc(3.75rem+1px)] z-40 transition-all duration-300 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className={`relative bg-[#F8F3EE]/95 backdrop-blur-md border-b border-[#EAE0D5] px-4 pt-3 pb-6 rounded-b-3xl shadow-xl max-h-[calc(100dvh-4rem)] overflow-y-auto transition-transform duration-300 ease-out ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <nav className="flex flex-col items-stretch space-y-1.5 max-w-sm mx-auto">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 px-5 rounded-full font-label-md text-sm transition-colors min-touch-target flex items-center justify-center text-center ${
                    isActive
                      ? "bg-[#63240D] text-white font-bold shadow-xs"
                      : "text-[#2C1D18] hover:bg-[#F3E8DC]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
