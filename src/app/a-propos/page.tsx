import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { OFFICIAL_PARTNERS, SITE_INFO } from "@/lib/siteData";

export const metadata = {
  title: "À Propos - CFP Ndoulo",
  description:
    "Identité institutionnelle, arrêté de création (2011), parcours en 3 étapes et partenaires techniques et financiers du CFP Ndoulo.",
};

export default function AboutPage() {
  const parcoursSteps = [
    {
      step: "01",
      title: "Dès l'inscription : choix d'une formation reconnue",
      desc: "Vous êtes orienté vers l'une de nos filières officielles (CAP, BEP, Attesté ou Formation qualifiante) adaptée à votre niveau scolaire et à votre projet professionnel.",
      icon: "fact_check",
    },
    {
      step: "02",
      title: "Pendant la formation : maîtrise du savoir-faire",
      desc: "Vous pratiquez de manière intensive en atelier équipé ou en ferme d'application, encadré par des formateurs qualifiés et des mises en situation professionnelles réelles.",
      icon: "handyman",
    },
    {
      step: "03",
      title: "Après la formation : prêt à entreprendre ou intégrer une entreprise",
      desc: "Vous obtenez votre certification officielle d'État et bénéficiez d'un accompagnement à l'insertion professionnelle ou à la création de votre propre activité.",
      icon: "rocket_launch",
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#F8F3EE]">
        {/* 1. Hero Container */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="bg-[#F3E8DC] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 border border-[#E6D8CA] grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div className="space-y-3.5 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#D5C9C1] text-[#592500] text-xs font-bold">
                <span className="material-symbols-outlined text-[15px]">account_balance</span>
                <span>Établissement public • Créé en {SITE_INFO.creationYear}</span>
              </span>
              <h1 className="font-display-lg text-[32px] sm:text-4xl md:text-5xl font-extrabold text-[#2C1D18] leading-[1.12]">
                À Propos du CFP Ndoulo
              </h1>
              <p className="text-[13.5px] sm:text-base text-[#6B5E57] leading-relaxed text-center md:text-left md:text-justify-pro">
                Centre de Formation Professionnelle de Ndoulo — sous la tutelle du{" "}
                <strong className="text-[#2C1D18]">{SITE_INFO.ministry}</strong>. Nous œuvrons chaque jour pour faire de la formation professionnelle un levier d&apos;insertion et de développement en milieu rural.
              </p>
            </div>
            <div className="h-48 sm:h-64 md:h-80 rounded-2xl overflow-hidden shadow-md border-2 sm:border-4 border-white">
              <img
                alt="Apprenants en atelier pratique au CFP Ndoulo"
                className="w-full h-full object-cover object-[50%_22%]"
                src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793362775/kjkhjk.jpg"
              />
            </div>
          </div>
        </section>

        {/* 2. Bloc 1 — Identité institutionnelle */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12">
            {/* Left Image Montage */}
            <div className="w-full lg:w-1/2 space-y-3 sm:space-y-4">
              <div className="h-44 sm:h-56 rounded-2xl overflow-hidden shadow-md border border-[#E6D8CA]">
                <img
                  className="w-full h-full object-cover object-[50%_28%]"
                  alt="Atelier Restauration du CFP Ndoulo"
                  src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793366163/Restau.jpg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="h-28 sm:h-36 rounded-xl overflow-hidden shadow-sm border border-[#E6D8CA]">
                  <img
                    className="w-full h-full object-cover object-[50%_26%]"
                    alt="Atelier Électricité CFP Ndoulo"
                    src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793366164/Elect.jpg"
                  />
                </div>
                <div className="h-28 sm:h-36 rounded-xl overflow-hidden shadow-sm border border-[#E6D8CA]">
                  <img
                    className="w-full h-full object-cover object-[50%_38%]"
                    alt="Ferme d'application Agri-Élevage CFP Ndoulo"
                    src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793366162/AGri_2.jpg"
                  />
                </div>
              </div>
            </div>

            {/* Right Institutional Identity */}
            <div className="w-full lg:w-1/2 space-y-5">
              <div className="text-center lg:text-left">
                <span className="text-xs font-bold text-[#63240D] uppercase tracking-wider block mb-1">
                  Identité institutionnelle
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-extrabold text-[#2C1D18]">
                  Un centre public ancré au cœur de Ndoulo
                </h2>
              </div>

              <p className="text-[13.5px] sm:text-base text-[#6B5E57] leading-relaxed text-center lg:text-left lg:text-justify-pro">
                Créé en <strong className="text-[#2C1D18]">2011</strong> et officialisé par l&apos;<strong className="text-[#2C1D18]">{SITE_INFO.decree}</strong>, le Centre de Formation Professionnelle de Ndoulo est un <strong className="text-[#2C1D18]">établissement public</strong> placé sous la tutelle du <strong className="text-[#2C1D18]">{SITE_INFO.ministry}</strong>.
              </p>

              {/* Key Institutional Facts Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-white border border-[#E8DFD9] rounded-2xl p-4 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4513]">
                    Statut &amp; Tutelle
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-[#2C1D18]">
                    Établissement Public — MEFPT
                  </p>
                  <a
                    href={SITE_INFO.mefptPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ouvrir le portail Smart E-Jokkoo du MEFPT (nouvel onglet)"
                    className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-semibold text-[#63240D] hover:underline"
                  >
                    <span>Portail {SITE_INFO.mefptPortalName}</span>
                    <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                  </a>
                </div>
                <div className="bg-white border border-[#E8DFD9] rounded-2xl p-4 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4513]">
                    Création &amp; Texte Officiel
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-[#2C1D18]">
                    2011 ({SITE_INFO.decree})
                  </p>
                </div>
              </div>

              {/* Vision Card */}
              <div className="bg-[#FBF2ED] border border-[#E8DFD9] border-l-4 border-l-[#63240D] rounded-2xl p-5 space-y-1.5">
                <h3 className="text-xs sm:text-sm font-extrabold text-[#592500] flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">visibility</span>
                  <span>Notre Vision</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#2C1D18] leading-relaxed text-justify-pro">
                  Faire du CFP de Ndoulo un centre de référence en zone rurale, offrant aux jeunes et aux adultes des compétences techniques certifiées, utiles à l&apos;insertion socio-économique et à l&apos;entrepreneuriat local.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Bloc 2 — Notre promesse & Parcours en 3 étapes */}
        <section className="bg-[#F3E8DC] border-y border-[#E6D8CA] py-10 sm:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-2">
              <span className="text-[11px] sm:text-xs font-bold text-[#63240D] uppercase tracking-wider block">
                Notre promesse
              </span>
              <h2 className="font-display-lg text-2xl sm:text-3xl font-extrabold text-[#2C1D18]">
                Votre parcours en 3 étapes
              </h2>
              <p className="text-sm text-[#6B5E57] leading-relaxed">
                Un accompagnement structuré depuis votre arrivée au centre jusqu&apos;à votre insertion professionnelle.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {parcoursSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl border border-[#E8DFD9] p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-4 relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#63240D] text-white flex items-center justify-center shadow-xs">
                        <span className="material-symbols-outlined text-xl">{item.icon}</span>
                      </div>
                      <span className="font-display-lg text-3xl font-extrabold text-[#E8DFD9]">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-base sm:text-lg font-bold text-[#2C1D18] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B5E57] leading-relaxed text-justify-pro">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/inscription"
                className="inline-flex items-center gap-2 bg-[#63240D] text-white text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-[#4E1C0A] transition-colors shadow-sm"
              >
                <span>Démarrer votre parcours</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Bloc 3 — Nos Partenaires */}
        <section id="partenaires" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-2">
            <span className="text-[11px] sm:text-xs font-bold text-[#63240D] uppercase tracking-wider block">
              Réseau &amp; Appuis
            </span>
            <h2 className="font-display-lg text-2xl sm:text-3xl font-extrabold text-[#2C1D18]">
              Nos Partenaires Techniques &amp; Financiers
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5E57]">
              Le CFP Ndoulo s&apos;appuie sur des institutions nationales, internationales et locales engagées pour la qualification et l&apos;emploi des jeunes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {OFFICIAL_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="bg-white rounded-2xl border border-[#E8DFD9] p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FBF2ED] border border-[#E8DFD9] text-[#63240D] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">{partner.icon}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-headline-sm text-base sm:text-lg font-extrabold text-[#592500]">
                      {partner.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-[#F5ECE7] text-[#6C2F00] text-[10px] font-bold">
                      {partner.role}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-[#2C1D18]">
                    {partner.fullName}
                  </p>
                  <p className="text-xs text-[#6B5E57] leading-relaxed text-justify-pro">
                    {partner.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
