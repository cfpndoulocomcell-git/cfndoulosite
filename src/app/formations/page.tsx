import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  ACTIVE_FILIERES,
  PERSPECTIVE_FILIERES,
} from "@/lib/siteData";

export const metadata = {
  title: "Formations - CFP Ndoulo",
  description:
    "Découvrez les 5 filières actives (Habillement, Restauration, Coiffure, Électricité, Agri-Élevage) et les 6 filières en perspective au CFP Ndoulo.",
};

export default function FormationsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#F8F3EE]">
        {/* 1. Hero Container */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="bg-[#F3E8DC] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 border border-[#E6D8CA] grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div className="space-y-3.5 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#D5C9C1] text-[#592500] text-xs font-bold">
                <span className="material-symbols-outlined text-[15px]">school</span>
                <span>Programmes certifiés par l&apos;État (MEFPT)</span>
              </span>
              <h1 className="font-display-lg text-[32px] sm:text-4xl md:text-5xl font-extrabold text-[#2C1D18] leading-[1.12]">
                Nos Formations
              </h1>
              <p className="text-[13.5px] sm:text-base text-[#6B5E57] leading-relaxed text-center md:text-left md:text-justify-pro">
                Le Centre de Formation Professionnelle de Ndoulo propose 5 filières actives alliant pratique intensive en atelier et certification officielle (CAP, BEP, Attesté / Formation qualifiante), ainsi que 6 nouvelles filières en perspective.
              </p>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center md:justify-start gap-2 sm:gap-2.5 pt-1 w-full max-w-md md:max-w-none">
                <a
                  href="#filieres-actives"
                  className="bg-[#63240D] text-white text-[11px] sm:text-sm font-semibold px-2.5 sm:px-5 py-2.5 rounded-full hover:bg-[#4E1C0A] transition-colors min-touch-target inline-flex items-center justify-center text-center whitespace-nowrap"
                >
                  5 Filières Actives
                </a>
                <a
                  href="#perspectives"
                  className="bg-white border border-[#D5C9C1] text-[#592500] text-[11px] sm:text-sm font-semibold px-2.5 sm:px-5 py-2.5 rounded-full hover:bg-[#FBF2ED] transition-colors min-touch-target inline-flex items-center justify-center text-center whitespace-nowrap"
                >
                  6 Filières à venir
                </a>
              </div>
            </div>
            <div className="h-48 sm:h-64 md:h-80 rounded-2xl overflow-hidden shadow-md border-2 sm:border-4 border-white">
              <img
                alt="Formations professionnelles CFP Ndoulo"
                className="w-full h-full object-cover object-[50%_22%]"
                src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793364571/WhatsApp_Image_2026-10-30_at_12.45.25_20.jpg"
              />
            </div>
          </div>
        </section>

        {/* Bloc 1 — Les 5 filières actives (Fiches détaillées) */}
        <section id="filieres-actives" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-4 text-center md:text-left">
            <div>
              <span className="text-xs font-bold text-[#63240D] uppercase tracking-wider block mb-1">
                Offre de formation ouverte
              </span>
              <h2 className="font-display-lg text-2xl sm:text-3xl font-extrabold text-[#2C1D18]">
                Les 5 filières actives
              </h2>
            </div>
            <p className="text-[13.5px] sm:text-sm text-[#6B5E57] max-w-md mx-auto md:mx-0 leading-relaxed text-center md:text-left md:text-justify-pro">
              Chaque fiche détaille les diplômes préparés, la durée du parcours, les modules clés en atelier et les débouchés métiers.
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {ACTIVE_FILIERES.map((item) => (
              <article
                key={item.id}
                id={item.anchorId}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#E8DDD0] overflow-hidden shadow-sm hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left Image */}
                <div className="lg:col-span-4 relative min-h-[220px] sm:min-h-[260px] bg-[#FAF5F0] overflow-hidden">
                  {item.id === "couture" && <span id="habillement" className="sr-only" />}
                  <img
                    alt={item.officialLabel}
                    className="w-full h-full object-cover object-[50%_22%]"
                    src={item.img}
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <div className="bg-[#63240D] text-white w-9 h-9 rounded-full flex items-center justify-center shadow-md">
                      <span className="material-symbols-outlined text-lg">{item.icon}</span>
                    </div>
                    <span className="bg-white/95 backdrop-blur-xs text-[#592500] text-[11px] font-bold px-3 py-1 rounded-full border border-[#E8DFD9] shadow-xs">
                      {item.diplomaBadge}
                    </span>
                  </div>
                </div>

                {/* Right Detailed Specs */}
                <div className="lg:col-span-8 p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F0E6DC] pb-3.5 text-center sm:text-left items-center">
                      <div>
                        <span className="text-[11px] font-bold text-[#8B4513] uppercase tracking-wider">
                          {item.category}
                        </span>
                        <h3 className="font-headline-sm text-xl sm:text-2xl font-extrabold text-[#2C1D18]">
                          {item.officialLabel}
                        </h3>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FBF2ED] border border-[#E8DFD9] text-[#592500] text-xs font-semibold w-fit">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        <span>{item.duration}</span>
                      </div>
                    </div>

                    <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed text-center sm:text-left sm:text-justify-pro">
                      {item.shortDesc} <span className="text-[#2C1D18] font-medium">({item.accessLevel})</span>.
                    </p>

                    {/* Diplomas + Modules + Careers Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                      {/* Diplômes */}
                      <div className="bg-[#FAF5F0] border border-[#E8DFD9] rounded-xl p-3.5 space-y-2">
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#63240D] flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[15px]">workspace_premium</span>
                          <span>Diplômes préparés</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[#2C1D18]">
                          {item.degrees.map((deg, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="material-symbols-outlined text-[14px] text-[#63240D] shrink-0 mt-0.5">
                                check_circle
                              </span>
                              <span>{deg}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Modules clés */}
                      <div className="bg-[#FAF5F0] border border-[#E8DFD9] rounded-xl p-3.5 space-y-2">
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#63240D] flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[15px]">menu_book</span>
                          <span>Modules clés</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[#6B5E57]">
                          {item.modules.map((mod, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-[#63240D] font-bold">•</span>
                              <span>{mod}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Débouchés métiers */}
                      <div className="bg-[#FAF5F0] border border-[#E8DFD9] rounded-xl p-3.5 space-y-2">
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#63240D] flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[15px]">work</span>
                          <span>Débouchés métiers</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[#6B5E57]">
                          {item.careers.map((job, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-[#15803D] font-bold">→</span>
                              <span>{job}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#F0E6DC] text-center sm:text-left">
                    <span className="text-[11px] text-[#6B5E57]">
                      Dossier : 1 000 FCFA • Inscription annuelle : 15 000 FCFA
                    </span>
                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5 w-full sm:w-auto">
                      <Link
                        href="/admission"
                        className="px-2.5 sm:px-4 py-2.5 rounded-full border border-[#D5C9C1] text-[#2C1D18] text-[11px] sm:text-xs font-semibold hover:bg-[#F5ECE7] transition-colors min-touch-target inline-flex items-center justify-center text-center whitespace-nowrap"
                      >
                        Conditions d&apos;accès
                      </Link>
                      <Link
                        href={`/inscription?filiere=${encodeURIComponent(item.formOptionValue)}`}
                        className="px-2.5 sm:px-5 py-2.5 rounded-full bg-[#63240D] text-white text-[11px] sm:text-xs font-semibold hover:bg-[#4E1C0A] transition-colors inline-flex items-center justify-center gap-1 shadow-xs min-touch-target text-center whitespace-nowrap"
                      >
                        <span>S&apos;inscrire ({item.officialLabel})</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bloc 2 — Formations en perspective */}
        <section
          id="perspectives"
          className="bg-[#F3E8DC] border-t border-[#E6D8CA] py-10 sm:py-16"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D5C9C1] text-[#592500] text-[11px] font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[15px]">upcoming</span>
                <span>Formations en perspective</span>
              </span>
              <h2 className="font-display-lg text-2xl sm:text-3xl font-extrabold text-[#2C1D18]">
                6 filières à venir
              </h2>
              <p className="text-sm text-[#6B5E57] leading-relaxed">
                Dans le cadre du développement de notre carte de formation, ces 6 filières sont en perspectives selon la demande. Manifestez votre intérêt dès maintenant pour être informé en priorité de l&apos;ouverture des inscriptions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {PERSPECTIVE_FILIERES.map((filiere) => (
                <div
                  key={filiere.id}
                  className="bg-white rounded-2xl border border-[#E8DFD9] p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#FBF2ED] border border-[#E8DFD9] text-[#63240D] flex items-center justify-center">
                        <span className="material-symbols-outlined text-2xl">
                          {filiere.icon}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#D97706] text-[10px] font-bold uppercase tracking-wider">
                        En perspective
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-lg font-bold text-[#2C1D18]">
                      {filiere.name}
                    </h3>
                    <p className="text-xs text-[#6B5E57] leading-relaxed">
                      {filiere.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F0E6DC]">
                    <Link
                      href={`/inscription?interet=${encodeURIComponent(filiere.name)}`}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#63240D] text-white text-xs font-semibold hover:bg-[#4E1C0A] transition-colors text-center block"
                    >
                      Pré-inscription / Manifestation d&apos;intérêt
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
