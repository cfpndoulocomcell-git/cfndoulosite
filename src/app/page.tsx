import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import PartnersTicker from "@/components/PartnersTicker";
import AnimatedCounter from "@/components/AnimatedCounter";
import { ACTIVE_FILIERES, PERSPECTIVE_FILIERES, SITE_INFO } from "@/lib/siteData";

export default function Home() {
  const perspectiveNames = PERSPECTIVE_FILIERES.map((p) => p.name).join(", ");

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* 1. Hero Section */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-20 flex flex-col md:flex-row items-center gap-8 md:gap-12 relative overflow-hidden">
          <div className="flex-1 flex flex-col items-center text-center md:items-start md:text-left gap-5 sm:gap-6 z-10 w-full">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FBF2ED] border border-[#E6D8CA] text-[#592500] text-xs font-bold">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>Établissement public • Tutelle {SITE_INFO.ministryShort}</span>
            </div>

            <h1 className="font-display-lg text-[26px] sm:text-4xl md:text-[38px] lg:text-[46px] xl:text-[51px] text-[#2C1D18] leading-[1.12] font-extrabold tracking-tight w-full max-w-md md:max-w-[540px] text-center md:text-left">
              <span className="block">CFP de Ndoulo : votre</span>
              <span className="block">Hub d&apos;Excellence où la</span>
              <span className="text-[#63240D] block">
                Formation devient{" "}
                <span className="grid w-full md:inline-grid md:w-auto align-baseline py-[0.08em] -my-[0.08em]">
                  <span className="col-start-1 row-start-1 justify-self-center md:justify-self-start word-write-item word-write-item-a">
                    <span className="animate-word-swap">employabilité</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="col-start-1 row-start-1 justify-self-center md:justify-self-start word-write-item word-write-item-b"
                  >
                    <span className="animate-word-swap-alt">métier</span>
                  </span>
                </span>
              </span>
            </h1>

            <p className="font-body-lg text-[13.5px] sm:text-base md:text-lg text-[#6B5E57] w-full max-w-md md:max-w-[540px] leading-relaxed text-justify-pro">
              Établissement public de référence créé en 2011 sous la tutelle du MEFPT. Formez-vous aux métiers porteurs avec du matériel de pointe et des formateurs qualifiés.
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1 sm:pt-2 w-full max-w-md md:max-w-[540px]">
              <Link
                href="/inscription"
                className="bg-[#63240D] text-white font-label-md text-xs sm:text-sm px-3 sm:px-6 py-3 sm:py-3.5 rounded-full hover:bg-[#4E1C0A] transition-all shadow-md font-semibold text-center min-touch-target flex items-center justify-center whitespace-nowrap"
              >
                S&apos;inscrire maintenant
              </Link>
              <Link
                href="/formations"
                className="bg-[#F8F3EE] border border-[#D5C6B7] text-[#2C1D18] font-label-md text-xs sm:text-sm px-3 sm:px-6 py-3 sm:py-3.5 rounded-full hover:bg-[#F3E8DC] transition-colors font-semibold text-center min-touch-target flex items-center justify-center whitespace-nowrap"
              >
                Découvrir nos filières
              </Link>
            </div>

            {/* Key institutional highlights row below CTA */}
            <div className="grid grid-cols-3 divide-x divide-[#E6D8CA] pt-6 sm:pt-8 mt-1 sm:mt-3 border-t border-[#EAE0D5] w-full max-w-md md:max-w-[540px] text-center md:text-left">
              <div className="px-2 sm:px-4 first:pl-0">
                <span className="font-display-lg text-lg sm:text-xl md:text-2xl font-bold text-[#2C1D18] block">
                  <AnimatedCounter target={2011} duration={1300} />
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#6B5E57] uppercase tracking-wider font-semibold leading-tight block mt-0.5">
                  Établissement agréé
                </span>
              </div>
              <div className="px-2 sm:px-4">
                <span className="font-display-lg text-lg sm:text-xl md:text-2xl font-bold text-[#2C1D18] block">
                  <AnimatedCounter target={5} duration={1000} suffix=" Filières" />
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#6B5E57] uppercase tracking-wider font-semibold leading-tight block mt-0.5">
                  Ateliers actifs
                </span>
              </div>
              <div className="px-2 sm:px-4 last:pr-0">
                <span className="font-display-lg text-lg sm:text-xl md:text-2xl font-bold text-[#2C1D18] block">
                  <AnimatedCounter target={100} duration={1200} suffix="%" />
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#6B5E57] uppercase tracking-wider font-semibold leading-tight block mt-0.5">
                  Certifié par l&apos;État
                </span>
              </div>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="flex-1 relative min-h-[300px] sm:min-h-[380px] md:min-h-[520px] w-full flex items-center justify-center py-4 sm:py-6">
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] md:max-w-[500px] h-[300px] sm:h-[380px] md:h-[500px]">
              {/* Card 1: Top Center Vertical */}
              <div className="absolute top-0 left-[22%] w-[52%] h-[68%] rounded-[1.5rem] sm:rounded-[2.2rem] overflow-hidden shadow-xl border-[3px] sm:border-4 border-white z-20 group transition-all duration-500 ease-out hover:scale-105 hover:-translate-y-2 hover:z-50 hover:shadow-2xl hover:rotate-1 cursor-pointer">
                <img
                  alt="Restauration — élèves en atelier culinaire CFP Ndoulo"
                  className="w-full h-full object-cover object-[50%_28%] transition-transform duration-700 group-hover:scale-110"
                  src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793366163/Restau.jpg"
                />
              </div>

              {/* Floating Badge 1: Top-Left Peach Circle with Arrow */}
              <div className="absolute top-[-10px] left-[18%] z-40 bg-[#F99F7A] text-[#2C1D18] w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shadow-lg border-2 border-white transition-transform duration-300 hover:scale-115 hover:rotate-12 cursor-pointer hidden sm:flex">
                <span className="material-symbols-outlined text-base sm:text-lg font-bold">south_east</span>
              </div>

              {/* Card 2: Right Vertical (Agri-élevage) */}
              <div className="absolute top-8 sm:top-12 right-0 w-[50%] h-[72%] rounded-[1.5rem] sm:rounded-[2.2rem] overflow-hidden shadow-xl border-[3px] sm:border-4 border-white z-10 group transition-all duration-500 ease-out hover:scale-105 hover:-translate-y-2 hover:z-50 hover:shadow-2xl hover:-rotate-1 cursor-pointer">
                <img
                  alt="Agri-Élevage — apprenant en activité au CFP Ndoulo"
                  className="w-full h-full object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-110"
                  src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793366162/AGri_2.jpg"
                />
              </div>

              {/* Floating Badge 2: Bottom-Right Peach Pill Badge */}
              <div className="absolute bottom-6 sm:bottom-8 right-1 sm:right-2 z-40 bg-[#F99F7A] text-[#2C1D18] px-3 sm:px-4 py-1 sm:py-1.5 rounded-full font-bold shadow-lg border-2 border-white flex items-center gap-1 transition-transform duration-300 hover:scale-110 cursor-pointer hidden sm:flex">
                <div className="flex gap-1 items-center">
                  <span className="w-2 h-2 rounded-full border-2 border-[#2C1D18]"></span>
                  <span className="w-2 h-2 rounded-full border-2 border-[#2C1D18]"></span>
                  <span className="w-2 h-2 rounded-full border-2 border-[#2C1D18]"></span>
                </div>
              </div>

              {/* Decorative Soft Peach Dot */}
              <div className="absolute -bottom-2 right-10 w-4 h-4 bg-[#FCE2D6] rounded-full z-30 animate-pulse hidden sm:block"></div>

              {/* Card 3: Bottom Left Horizontal (Électricité) */}
              <div className="absolute bottom-0 left-0 w-[58%] h-[56%] rounded-[1.5rem] sm:rounded-[2.2rem] overflow-hidden shadow-2xl border-[3px] sm:border-4 border-white z-30 group transition-all duration-500 ease-out hover:scale-105 hover:-translate-y-2 hover:z-50 hover:shadow-2xl hover:rotate-1 cursor-pointer">
                <img
                  alt="Électricité — travaux d'installation CFP Ndoulo"
                  className="w-full h-full object-cover object-[50%_26%] transition-transform duration-700 group-hover:scale-110"
                  src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793366164/Elect.jpg"
                />
              </div>

              {/* Decorative Watermark */}
              <div className="absolute bottom-[48%] left-2 z-10 text-[#63240D]/15 font-bold text-xl tracking-widest pointer-events-none select-none items-center gap-1 hidden md:flex">
                <span className="material-symbols-outlined text-2xl">spa</span>
                <span>CFP</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Partners Ticker */}
        <section className="bg-[#F3E8DC] py-5 sm:py-6 border-y border-[#E6D8CA]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 text-center mb-3 sm:mb-4">
            <p className="text-[11px] sm:text-[12px] font-bold text-[#6B5E57] uppercase tracking-[0.2em]">
              Partenaires Institutionnels &amp; Techniques
            </p>
          </div>
          <PartnersTicker />
        </section>

        {/* 2b. Portail numérique du MEFPT — Smart E-Jokkoo */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-5 sm:pt-6">
          <div className="bg-[#FBF2ED] border border-[#E8DFD9] rounded-2xl px-4 sm:px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2C1D18]">
              <span className="material-symbols-outlined text-[#8B4513] text-lg shrink-0">
                hub
              </span>
              <p>
                <strong className="font-bold text-[#592500]">
                  {SITE_INFO.mefptPortalName} ({SITE_INFO.ministryShort}) :
                </strong>{" "}
                <span className="text-[#6B5E57]">
                  vous ne trouvez pas votre métier ? Trouvez-le sur le portail officiel.
                </span>
              </p>
            </div>
            <a
              href={SITE_INFO.mefptPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Accéder au portail Smart E-Jokkoo du MEFPT (nouvel onglet)"
              className="bg-white border border-[#D5C9C1] text-[#592500] hover:border-[#63240D] hover:bg-[#F3E8DC] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Accéder au portail</span>
              <span className="material-symbols-outlined text-[14px]">open_in_new</span>
            </a>
          </div>
        </section>

        {/* 3. Bandeau Chiffres Clés */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            <div className="bg-[#F7EFE8] p-4 sm:p-7 rounded-2xl text-center border border-[#E6D8CA] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-[#F3E6D8] rounded-full flex items-center justify-center text-[#63240D] mb-2.5 sm:mb-4">
                <span className="material-symbols-outlined text-xl sm:text-2xl">account_balance</span>
              </div>
              <h3 className="font-display-lg text-2xl sm:text-3xl font-bold text-[#2C1D18] mb-1">
                <AnimatedCounter target={2011} duration={1500} />
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#592500]">
                Année de création
              </p>
              <p className="text-[11px] sm:text-xs text-[#6B5E57] mt-1">
                Établissement public agréé
              </p>
            </div>

            <div className="bg-[#F7EFE8] p-4 sm:p-7 rounded-2xl text-center border border-[#E6D8CA] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-[#F3E6D8] rounded-full flex items-center justify-center text-[#63240D] mb-2.5 sm:mb-4">
                <span className="material-symbols-outlined text-xl sm:text-2xl">school</span>
              </div>
              <h3 className="font-display-lg text-2xl sm:text-3xl font-bold text-[#2C1D18] mb-1">
                <AnimatedCounter target={500} duration={1500} suffix="+" />
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#592500]">
                Diplômés formés
              </p>
              <p className="text-[11px] sm:text-xs text-[#6B5E57] mt-1">
                Jeunes et adultes qualifiés
              </p>
            </div>

            <div className="bg-[#F7EFE8] p-4 sm:p-7 rounded-2xl text-center border border-[#E6D8CA] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-[#F3E6D8] rounded-full flex items-center justify-center text-[#63240D] mb-2.5 sm:mb-4">
                <span className="material-symbols-outlined text-xl sm:text-2xl">verified</span>
              </div>
              <h3 className="font-display-lg text-2xl sm:text-3xl font-bold text-[#2C1D18] mb-1">
                <AnimatedCounter target={100} duration={1400} suffix="%" />
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#592500]">
                Programmes certifiés par l&apos;État
              </p>
              <p className="text-[11px] sm:text-xs text-[#6B5E57] mt-1">
                CAP / BEP / Attesté
              </p>
            </div>

            <div className="bg-[#F7EFE8] p-4 sm:p-7 rounded-2xl text-center border border-[#E6D8CA] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-[#F3E6D8] rounded-full flex items-center justify-center text-[#63240D] mb-2.5 sm:mb-4">
                <span className="material-symbols-outlined text-xl sm:text-2xl">work</span>
              </div>
              <h3 className="font-display-lg text-2xl sm:text-3xl font-bold text-[#2C1D18] mb-1">
                <AnimatedCounter target={90} duration={1400} suffix="%" />
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#592500]">
                Insertion Professionnelle
              </p>
              <p className="text-[11px] sm:text-xs text-[#6B5E57] mt-1">
                Emploi &amp; entrepreneuriat
              </p>
            </div>
          </div>
        </section>

        {/* 4. "Explorez nos filières" */}
        <section className="py-10 sm:py-16 bg-[#F8F3EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="font-display-lg text-2xl sm:text-3xl md:text-4xl font-bold text-[#2C1D18] mb-2 sm:mb-3">
                Explorez nos filières
              </h2>
              <p className="text-sm md:text-base text-[#6B5E57] max-w-xl mx-auto leading-relaxed">
                Découvrez nos 5 filières officielles actives et choisissez la voie diplômante ou qualifiante adaptée à votre projet.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
              {ACTIVE_FILIERES.map((filiere) => (
                <Link
                  key={filiere.id}
                  href={`/formations#${filiere.anchorId}`}
                  className="bg-[#FAF5F0] border border-[#EAE0D5] rounded-2xl p-5 sm:p-6 text-center hover:bg-white hover:shadow-md transition-all group flex flex-col items-center justify-between"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 mx-auto bg-[#F3E6D8] rounded-full flex items-center justify-center text-[#63240D] mb-3.5 group-hover:bg-[#63240D] group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">
                        {filiere.icon}
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-base sm:text-lg font-bold text-[#2C1D18] mb-1.5">
                      {filiere.officialLabel}
                    </h3>
                    <span className="inline-block px-3 py-0.5 rounded-full bg-[#F5ECE7] border border-[#D5C9C1] text-[#592500] text-[11px] font-bold tracking-wide mb-2.5">
                      {filiere.diplomaBadge}
                    </span>
                    <p className="text-sm sm:text-xs text-[#6B5E57] leading-relaxed">
                      {filiere.shortDesc}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-[#63240D] inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
                    Voir le programme
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </span>
                </Link>
              ))}
            </div>

            {/* Discreet Banner for Perspective Filières */}
            <div className="mt-6 sm:mt-8 bg-[#FBF2ED] border border-[#E8DFD9] rounded-2xl px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2C1D18]">
                <span className="material-symbols-outlined text-[#8B4513] text-lg shrink-0">
                  upcoming
                </span>
                <p>
                  <strong className="font-bold text-[#592500]">Bientôt disponibles :</strong>{" "}
                  <span className="text-[#6B5E57]">{perspectiveNames}</span>
                </p>
              </div>
              <Link
                href="/formations#perspectives"
                className="text-xs font-bold text-[#63240D] hover:underline whitespace-nowrap inline-flex items-center gap-1 shrink-0"
              >
                <span>Découvrir les filières à venir</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 5. "Nos Réalisations" */}
        <section className="py-10 sm:py-16 bg-[#F3E8DC] border-y border-[#E6D8CA]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-[11px] sm:text-[12px] font-bold text-[#63240D] uppercase tracking-wider block mb-1">
                Projets Élèves
              </span>
              <h2 className="font-display-lg text-2xl sm:text-3xl md:text-4xl font-bold text-[#2C1D18]">
                Nos Réalisations
              </h2>
              <p className="text-sm text-[#6B5E57] max-w-xl mx-auto mt-2 leading-relaxed">
                Découvrez le talent de nos apprenants à travers leurs travaux pratiques en atelier et commandes locales.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
              {/* Project 1 — Couture */}
              <div className="bg-white rounded-2xl border border-[#E6D8CA] overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                <div className="h-44 sm:h-48 relative overflow-hidden">
                  <img
                    alt="Réalisation de blouses scolaires — Couture CFP Ndoulo"
                    className="w-full h-full object-cover object-[50%_22%] group-hover:scale-105 transition-transform duration-500"
                    src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793364559/WhatsApp_Image_2026-10-30_at_12.45.25_10.jpg"
                  />
                  <span className="absolute top-3 left-3 bg-[#63240D] text-white text-[11px] font-bold px-3 py-1 rounded-md">
                    Habillement
                  </span>
                </div>
                <div className="p-5 sm:p-6 text-center md:text-left">
                  <h3 className="font-headline-sm text-base sm:text-lg font-bold text-[#2C1D18] mb-2 md:min-h-[3.25rem]">
                    Réalisation de blouses pour les lycées et collèges
                  </h3>
                  <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed text-justify-pro">
                    Chaque point de couture raconte une histoire de savoir-faire. Nos apprenantes confectionnent des blouses scolaires et tenues sur mesure, alliant rigueur technique et fierté du travail bien fait.
                  </p>
                </div>
              </div>

              {/* Project 2 — Coiffure */}
              <div className="bg-white rounded-2xl border border-[#E6D8CA] overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                <div className="h-44 sm:h-48 relative overflow-hidden">
                  <img
                    alt="Soins capillaires et tresses — Coiffure CFP Ndoulo"
                    className="w-full h-full object-cover object-[50%_22%] group-hover:scale-105 transition-transform duration-500"
                    src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793364558/WhatsApp_Image_2026-10-30_at_12.45.25_9.jpg"
                  />
                  <span className="absolute top-3 left-3 bg-[#63240D] text-white text-[11px] font-bold px-3 py-1 rounded-md">
                    Coiffure
                  </span>
                </div>
                <div className="p-5 sm:p-6 text-center md:text-left">
                  <h3 className="font-headline-sm text-base sm:text-lg font-bold text-[#2C1D18] mb-2 md:min-h-[3.25rem]">
                    Soins capillaires &amp; mise en beauté
                  </h3>
                  <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed text-justify-pro">
                    Entre tresses, soins et coiffures modernes, nos élèves apprennent à sublimer chaque chevelure. Un art de précision au service de nos clientes.
                  </p>
                </div>
              </div>

              {/* Project 3 — Restauration */}
              <div className="bg-white rounded-2xl border border-[#E6D8CA] overflow-hidden shadow-sm hover:shadow-md transition-shadow group sm:col-span-2 md:col-span-1">
                <div className="h-44 sm:h-48 relative overflow-hidden">
                  <img
                    alt="Cuisine et arts culinaires — Restauration CFP Ndoulo"
                    className="w-full h-full object-cover object-[50%_22%] group-hover:scale-105 transition-transform duration-500"
                    src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793364570/WhatsApp_Image_2026-10-30_at_12.45.25_21.jpg"
                  />
                  <span className="absolute top-3 left-3 bg-[#63240D] text-white text-[11px] font-bold px-3 py-1 rounded-md">
                    Restauration
                  </span>
                </div>
                <div className="p-5 sm:p-6 text-center md:text-left">
                  <h3 className="font-headline-sm text-base sm:text-lg font-bold text-[#2C1D18] mb-2 md:min-h-[3.25rem]">
                    Arts culinaires &amp; service traiteur
                  </h3>
                  <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed text-justify-pro">
                    Du feu à l&apos;assiette, nos apprenants maîtrisent les techniques de cuisine et le service traiteur pour événements, avec hygiène et créativité.
                  </p>
                </div>
              </div>
            </div>

            {/* Link to Boutique */}
            <div className="mt-8 sm:mt-10 text-center">
              <Link
                href="/boutique"
                className="inline-flex items-center justify-center gap-2 bg-[#63240D] text-white font-label-md text-xs sm:text-sm px-7 py-3.5 rounded-full hover:bg-[#4E1C0A] transition-all shadow-md font-semibold min-touch-target"
              >
                <span className="material-symbols-outlined text-lg">storefront</span>
                <span>Commander une prestation / Visiter la Boutique</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 6. "Autonomiser la jeunesse par la compétence" */}
        <section className="py-10 sm:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-8 sm:gap-12">
            {/* Arch-shaped left image */}
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="w-full max-w-sm sm:max-w-md h-[280px] sm:h-[340px] md:h-[400px] rounded-t-full rounded-b-2xl overflow-hidden shadow-lg border border-[#E6D8CA]">
                <img
                  alt="Apprenants CFP Ndoulo en atelier pratique"
                  className="w-full h-full object-cover object-[50%_22%]"
                  src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793362775/kjkhjk.jpg"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="w-full md:w-1/2 space-y-4 sm:space-y-5">
              <div className="text-center md:text-left space-y-2">
                <span className="text-xs font-bold text-[#63240D] uppercase tracking-wider block">
                  À Propos de Nous
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl md:text-4xl font-bold text-[#2C1D18]">
                  Autonomiser la jeunesse par la compétence
                </h2>
              </div>
              <p className="text-[13.5px] sm:text-base text-[#6B5E57] leading-relaxed text-center md:text-left md:text-justify-pro">
                Créé en 2011 (Arrêté n° 17499 du 05/11/2013), le Centre de Formation Professionnelle de Ndoulo œuvre pour l&apos;insertion socio-économique des jeunes et des adultes en milieu rural. Sous la tutelle du Ministère de l&apos;Emploi, de la Formation Professionnelle et Technique (MEFPT), nous misons sur la pratique intensive en atelier pour former des professionnels autonomes et de futurs entrepreneurs.
              </p>

              <ul className="space-y-4 pt-1 sm:pt-2">
                <li className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-2 md:gap-3">
                  <div className="w-6 h-6 md:w-5 md:h-5 rounded-full bg-[#63240D] text-white flex items-center justify-center flex-shrink-0 md:mt-0.5">
                    <span className="material-symbols-outlined text-xs">check</span>
                  </div>
                  <div>
                    <strong className="text-sm font-bold text-[#2C1D18] block">
                      Ateliers Pratiques
                    </strong>
                    <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed">
                      Apprentissage intensif sur équipements professionnels en atelier et ferme d&apos;application.
                    </p>
                  </div>
                </li>
                <li className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-2 md:gap-3">
                  <div className="w-6 h-6 md:w-5 md:h-5 rounded-full bg-[#63240D] text-white flex items-center justify-center flex-shrink-0 md:mt-0.5">
                    <span className="material-symbols-outlined text-xs">check</span>
                  </div>
                  <div>
                    <strong className="text-sm font-bold text-[#2C1D18] block">
                      Formateurs Qualifiés
                    </strong>
                    <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed">
                      Encadrement rigoureux par des formateurs expérimentés et certifiés.
                    </p>
                  </div>
                </li>
                <li className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-2 md:gap-3">
                  <div className="w-6 h-6 md:w-5 md:h-5 rounded-full bg-[#63240D] text-white flex items-center justify-center flex-shrink-0 md:mt-0.5">
                    <span className="material-symbols-outlined text-xs">check</span>
                  </div>
                  <div>
                    <strong className="text-sm font-bold text-[#2C1D18] block">
                      Accompagnement à l&apos;Entrepreneuriat
                    </strong>
                    <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed">
                      Préparation à l&apos;auto-emploi, gestion d&apos;atelier et accès aux dispositifs de financement.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="pt-2 sm:pt-3 flex justify-center md:justify-start">
                <Link
                  href="/a-propos"
                  className="bg-[#63240D] text-white font-label-md text-sm px-7 py-3.5 rounded-full hover:bg-[#4E1C0A] transition-colors shadow-md inline-flex items-center justify-center font-semibold w-full sm:w-auto min-touch-target"
                >
                  Découvrir l&apos;établissement
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Actualités & Vie du Centre */}
        <section className="py-10 sm:py-16 bg-[#F8F3EE] border-t border-[#E6D8CA]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 sm:mb-10 text-center md:text-left gap-3">
              <div>
                <span className="text-xs font-bold text-[#63240D] uppercase tracking-wider block mb-1">
                  Notre Centre
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl md:text-4xl font-bold text-[#2C1D18]">
                  Actualités &amp; Rendez-vous
                </h2>
              </div>
              <Link
                href="/galerie"
                className="hidden md:flex text-[#63240D] font-bold text-sm items-center gap-1 hover:gap-2 transition-all"
              >
                Voir la galerie <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              <article className="bg-[#F7EFE8] border border-[#E8DDD0] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col items-center text-center md:items-start md:text-left justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#63240D] mb-2 block">
                    Calendrier Officiel
                  </span>
                  <h3 className="font-headline-sm text-base sm:text-lg font-bold text-[#2C1D18] mb-2">
                    Inscriptions &amp; Tests d&apos;entrée
                  </h3>
                  <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed mb-4">
                    Dépôt des dossiers de fin septembre à mi-octobre, test d&apos;entrée fin octobre et rentrée début novembre.
                  </p>
                </div>
                <Link
                  href="/inscription"
                  className="text-xs sm:text-sm font-bold text-[#63240D] hover:underline inline-flex items-center justify-center md:justify-start gap-1 min-touch-target"
                >
                  Préparer mon dossier <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </article>

              <article className="bg-[#F7EFE8] border border-[#E8DDD0] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col items-center text-center md:items-start md:text-left justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#63240D] mb-2 block">
                    Bourses &amp; Prise en charge
                  </span>
                  <h3 className="font-headline-sm text-base sm:text-lg font-bold text-[#2C1D18] mb-2">
                    Appui du 3FPT &amp; Partenaires
                  </h3>
                  <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed mb-4">
                    Possibilité de prise en charge des frais de formation via le 3FPT et nos partenaires (ONFP, FIT Sénégal, LuxDev).
                  </p>
                </div>
                <Link
                  href="/admission#financements"
                  className="text-xs sm:text-sm font-bold text-[#63240D] hover:underline inline-flex items-center justify-center md:justify-start gap-1 min-touch-target"
                >
                  Voir les conditions <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </article>

              <article className="bg-[#F7EFE8] border border-[#E8DDD0] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col items-center text-center md:items-start md:text-left justify-between sm:col-span-2 md:col-span-1">
                <div>
                  <span className="text-xs font-semibold text-[#63240D] mb-2 block">
                    Savoir-faire local
                  </span>
                  <h3 className="font-headline-sm text-base sm:text-lg font-bold text-[#2C1D18] mb-2">
                    Prestations de nos ateliers
                  </h3>
                  <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed mb-4">
                    Blouses scolaires sur mesure, service traiteur, coiffure et installations électriques : commandez directement auprès de nos ateliers.
                  </p>
                </div>
                <Link
                  href="/boutique"
                  className="text-xs sm:text-sm font-bold text-[#63240D] hover:underline inline-flex items-center justify-center md:justify-start gap-1 min-touch-target"
                >
                  Visiter la Boutique <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </article>
            </div>

            {/* Mobile link */}
            <div className="mt-6 text-center md:hidden">
              <Link
                href="/galerie"
                className="text-[#63240D] font-bold text-sm inline-flex items-center gap-1"
              >
                Voir la galerie <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 8. Témoignages */}
        <section className="py-12 sm:py-16 md:py-20 bg-[#F3E8DC] border-y border-[#E6D8CA] overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 mb-8 sm:mb-10 text-center">
            <span className="text-[11px] sm:text-[12px] font-bold text-[#63240D] uppercase tracking-wider block mb-1">
              Témoignages
            </span>
            <h2 className="font-display-lg text-2xl sm:text-3xl md:text-4xl font-bold text-[#2C1D18]">
              Ils nous font confiance
            </h2>
          </div>

          <TestimonialsCarousel />
        </section>

        {/* 9. CTA Banner */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="bg-[#63240D] text-white rounded-2xl sm:rounded-3xl py-10 sm:py-14 px-6 sm:px-8 md:px-16 text-center shadow-xl relative overflow-hidden">
            <h2 className="font-display-lg text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 sm:mb-4">
              Prêt à débuter votre carrière ?
            </h2>
            <p className="text-sm md:text-base max-w-xl mx-auto mb-6 sm:mb-8 opacity-90 leading-relaxed">
              Les pré-inscriptions sont ouvertes. Choisissez l&apos;une de nos 5 filières certifiées et préparez votre avenir professionnel au CFP Ndoulo.
            </p>
            <Link
              href="/inscription"
              className="bg-white text-[#63240D] font-bold px-8 py-3.5 rounded-full hover:bg-[#F7EFE8] transition-colors shadow-md text-sm inline-flex items-center justify-center w-full sm:w-auto min-touch-target"
            >
              S&apos;inscrire maintenant
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
