import React from "react";
import Link from "next/link";
import { SITE_INFO } from "@/lib/siteData";

export default function Footer() {
  const quickLinks = [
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
    <footer className="bg-[#F3E8DC] border-t border-[#E6D8CA] text-[#2C1D18] pt-10 pb-20 sm:pt-12 sm:pb-8 mt-10 sm:mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8 sm:mb-10">
        {/* 1. Brand & Tutelle Column */}
        <div className="col-span-1 sm:col-span-2 md:col-span-1 space-y-3 text-center md:text-left flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-[#E6D8CA] bg-white shadow-xs flex items-center justify-center shrink-0">
              <img
                src={SITE_INFO.logoUrl}
                alt="Logo CFP Ndoulo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display-lg-mobile text-xl sm:text-2xl font-bold text-[#63240D]">
              {SITE_INFO.name}
            </span>
          </div>
          <p className="text-sm text-[#6B5E57] leading-relaxed max-w-sm md:max-w-none md:text-justify-pro">
            Établissement public créé en {SITE_INFO.creationYear} ({SITE_INFO.decree}) sous la tutelle du{" "}
            <strong className="text-[#2C1D18] font-semibold">
              {SITE_INFO.ministry}
            </strong>
            .
          </p>
          <a
            href={SITE_INFO.mefptPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ouvrir le portail Smart E-Jokkoo du MEFPT (nouvel onglet)"
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-[#E6D8CA] rounded-full text-xs font-semibold text-[#592500] hover:border-[#63240D] hover:bg-[#FBF2ED] transition-all shadow-2xs min-touch-target"
          >
            <span className="material-symbols-outlined text-[16px] text-[#63240D] shrink-0">
              hub
            </span>
            <span>Portail {SITE_INFO.mefptPortalName} (MEFPT)</span>
            <span className="material-symbols-outlined text-[14px] text-[#6B5E57] shrink-0">
              open_in_new
            </span>
          </a>
        </div>

        {/* 2. Navigation Quick Links */}
        <div className="space-y-3 text-center md:text-left flex flex-col items-center md:items-start">
          <h4 className="font-label-md text-xs uppercase tracking-wider text-[#63240D] font-bold">
            Liens Rapides
          </h4>
          <ul className="text-xs sm:text-sm text-[#6B5E57] grid grid-cols-2 grid-rows-4 grid-flow-col md:grid-flow-row md:grid-rows-none gap-x-8 gap-y-2 md:gap-x-6 w-full max-w-[260px] md:max-w-none items-center md:items-start justify-items-center md:justify-items-start">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-[#63240D] transition-colors py-0.5 inline-block whitespace-nowrap"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Contact Info */}
        <div className="space-y-3 text-center md:text-left flex flex-col items-center md:items-start">
          <h4 className="font-label-md text-xs uppercase tracking-wider text-[#63240D] font-bold">
            Contact &amp; Accès
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#6B5E57] flex flex-col items-center md:items-start">
            <li className="flex items-start gap-2 justify-center md:justify-start">
              <span className="material-symbols-outlined text-[15px] sm:text-base text-[#63240D] shrink-0 mt-0.5">
                location_on
              </span>
              <span className="leading-snug">{SITE_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2 justify-center md:justify-start">
              <span className="material-symbols-outlined text-[15px] sm:text-base text-[#63240D] shrink-0">
                call
              </span>
              <a
                href={SITE_INFO.phoneHref}
                className="whitespace-nowrap hover:text-[#63240D] font-medium transition-colors"
              >
                {SITE_INFO.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2 justify-center md:justify-start">
              <span className="material-symbols-outlined text-[15px] sm:text-base text-[#63240D] shrink-0">
                mail
              </span>
              <a
                href={SITE_INFO.emailHref}
                className="whitespace-nowrap hover:text-[#63240D] font-medium transition-colors"
              >
                {SITE_INFO.email}
              </a>
            </li>
          </ul>
        </div>

        {/* 4. Social Links */}
        <div className="col-span-1 sm:col-span-2 md:col-span-1 space-y-3 text-center md:text-left flex flex-col items-center md:items-start">
          <h4 className="font-label-md text-xs uppercase tracking-wider text-[#63240D] font-bold">
            Suivez-nous
          </h4>
          <div className="grid grid-cols-3 gap-2 w-full max-w-[360px] md:w-fit md:max-w-none md:flex md:flex-col md:items-start md:gap-2.5">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CFP Ndoulo sur Facebook"
              className="flex items-center justify-center md:justify-start gap-1.5 sm:gap-2.5 px-2.5 md:px-3.5 py-2 md:py-1.5 w-full md:w-[135px] bg-white border border-[#E6D8CA] rounded-full hover:border-[#1877F2] hover:shadow-xs transition-all active:scale-95 min-touch-target"
            >
              <span className="w-5 h-5 rounded-full bg-[#1877F2] text-white flex items-center justify-center shrink-0">
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </span>
              <span className="text-[11px] sm:text-xs font-semibold text-[#2C1D18] truncate">Facebook</span>
            </a>

            {/* TikTok */}
            <a
              href={SITE_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CFP Ndoulo sur TikTok"
              className="flex items-center justify-center md:justify-start gap-1.5 sm:gap-2.5 px-2.5 md:px-3.5 py-2 md:py-1.5 w-full md:w-[135px] bg-white border border-[#E6D8CA] rounded-full hover:border-black hover:shadow-xs transition-all active:scale-95 min-touch-target"
            >
              <span className="w-5 h-5 rounded-full bg-[#000000] text-white flex items-center justify-center shrink-0">
                <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </span>
              <span className="text-[11px] sm:text-xs font-semibold text-[#2C1D18] truncate">TikTok</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CFP Ndoulo sur LinkedIn"
              className="flex items-center justify-center md:justify-start gap-1.5 sm:gap-2.5 px-2.5 md:px-3.5 py-2 md:py-1.5 w-full md:w-[135px] bg-white border border-[#E6D8CA] rounded-full hover:border-[#0A66C2] hover:shadow-xs transition-all active:scale-95 min-touch-target"
            >
              <span className="w-5 h-5 rounded-full bg-[#0A66C2] text-white flex items-center justify-center shrink-0">
                <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </span>
              <span className="text-[11px] sm:text-xs font-semibold text-[#2C1D18] truncate">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom Legal Bar */}
      <div className="border-t border-[#E6D8CA] pt-5 sm:pt-6 max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center text-xs text-[#6B5E57] gap-3 sm:gap-4 text-center md:text-left">
        <p>
          © {SITE_INFO.copyrightYear} {SITE_INFO.name}. Tous droits réservés — M. Diongue.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/a-propos" className="hover:underline">
            Identité institutionnelle
          </Link>
          <Link href="/admission" className="hover:underline">
            Admission &amp; Financements
          </Link>
          <Link href="/contact" className="hover:underline">
            Localisation &amp; Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
