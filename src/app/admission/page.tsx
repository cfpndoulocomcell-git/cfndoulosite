import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ACADEMIC_CALENDAR, SITE_INFO, TUITION_FEES } from "@/lib/siteData";

export const metadata = {
  title: "Admission - CFP Ndoulo",
  description:
    "Conditions d'accès par diplôme (CAP, BEP, Filière Attestée), financements et bourses 3FPT, pièces à fournir et calendrier d'admission au CFP Ndoulo.",
};

export default function AdmissionPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#FDFBF9]">
        {/* 1. Hero Section */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8 sm:pb-12">
          <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 lg:gap-14">
            {/* Colonne Gauche Texte & Actions */}
            <div className="flex-1 space-y-4 sm:space-y-5 flex flex-col items-center text-center lg:items-start lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF2ED] border border-[#E8DFD9] text-[#592500] text-xs font-bold">
                <span className="material-symbols-outlined text-[15px]">how_to_reg</span>
                <span>Accès ouvert • Filières diplômantes &amp; attestées</span>
              </span>
              <h1 className="font-display-lg text-[32px] sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#2C1D18] leading-[1.12] tracking-tight">
                Admission au <span className="text-[#63240D]">CFP Ndoulo</span>
              </h1>
              <p className="text-[13.5px] sm:text-[15px] text-[#6B5E57] leading-relaxed max-w-lg text-center lg:text-left lg:text-justify-pro">
                Que vous soyez titulaire du niveau 4ème / BFEM ou jeune sans barrière de diplôme souhaitant apprendre un métier, le CFP Ndoulo vous propose un parcours adapté et des solutions de financement.
              </p>
              <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2 sm:gap-3.5 pt-2 w-full max-w-md sm:max-w-none">
                <Link
                  href="/inscription"
                  className="bg-[#63240D] hover:bg-[#4E1C0A] text-white text-[11px] sm:text-xs font-semibold px-2.5 sm:px-6 py-3 rounded-full shadow-sm transition-all text-center min-touch-target flex items-center justify-center whitespace-nowrap"
                >
                  Pré-inscription
                </Link>
                <a
                  href={SITE_INFO.pdfFichePath}
                  download
                  className="bg-transparent border border-[#D5C9C1] hover:border-[#63240D] text-[#2C1D18] text-[11px] sm:text-xs font-semibold px-2.5 sm:px-6 py-3 rounded-full transition-colors text-center min-touch-target flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-sm sm:text-base text-[#63240D]">download</span>
                  <span>Fiche (PDF)</span>
                </a>
              </div>
            </div>

            {/* Colonne Droite Image */}
            <div className="w-full lg:w-[520px] h-[220px] sm:h-[280px] lg:h-[360px] rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-xs border border-[#F0E6DC] relative shrink-0">
              <img
                src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793364571/WhatsApp_Image_2026-10-30_at_12.45.25_20.jpg"
                alt="Formateurs et apprenants au CFP Ndoulo"
                className="w-full h-full object-cover object-[50%_22%]"
              />
            </div>
          </div>
        </section>

        {/* 2. Bloc 1 — Conditions d'accès par diplôme */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="text-center mb-8 sm:mb-10 space-y-2">
            <span className="text-[11px] sm:text-xs font-bold text-[#63240D] uppercase tracking-wider block">
              Critères pédagogiques
            </span>
            <h2 className="font-display-lg text-xl sm:text-2xl md:text-3xl font-extrabold text-[#2C1D18] tracking-tight">
              Conditions d&apos;accès par diplôme
            </h2>
            <p className="text-sm text-[#6B5E57] max-w-xl mx-auto leading-relaxed">
              Le CFP Ndoulo offre deux voies d&apos;accès pour permettre à chaque jeune de se former selon son parcours scolaire.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-[1080px] mx-auto">
            {/* Filière CAP / BEP */}
            <div className="bg-white border border-[#E8DFD9] rounded-2xl p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#63240D] text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">school</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FBF2ED] border border-[#D5C9C1] text-[#592500] text-[11px] font-bold">
                  Filière CAP / BEP
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-extrabold text-[#2C1D18]">
                  Niveau minimum 4ème (BFEM souhaité)
                </h3>
                <p className="text-xs sm:text-sm text-[#6B5E57] leading-relaxed text-justify-pro">
                  Destinée aux candidats justifiant au minimum d&apos;une classe de <strong className="text-[#2C1D18]">4ème</strong> accomplie (le <strong className="text-[#2C1D18]">BFEM</strong> est souhaité, notamment pour le BEP). Elle conduit aux examens officiels d&apos;État.
                </p>
              </div>
              <div className="pt-3 border-t border-[#F0E6DC] flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#FAF5F0] border border-[#E8DFD9] text-[11px] font-semibold text-[#592500]">
                  Coiffure (CAP)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF5F0] border border-[#E8DFD9] text-[11px] font-semibold text-[#592500]">
                  Restauration (CAP)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF5F0] border border-[#E8DFD9] text-[11px] font-semibold text-[#592500]">
                  Habillement (CAP)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF5F0] border border-[#E8DFD9] text-[11px] font-semibold text-[#592500]">
                  Électricité (CAP / BEP)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF5F0] border border-[#E8DFD9] text-[11px] font-semibold text-[#592500]">
                  Agri-Élevage (CAP)
                </span>
              </div>
            </div>

            {/* Filière Attestée */}
            <div className="bg-[#FAF5F0] border border-[#E8DFD9] rounded-2xl p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#8B4513] text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">workspace_premium</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">
                  Filière Attestée &amp; Qualifiante
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-extrabold text-[#2C1D18]">
                  Accessible sans barrière de diplôme
                </h3>
                <p className="text-xs sm:text-sm text-[#6B5E57] leading-relaxed text-justify-pro">
                  Ouverte aux jeunes ayant un niveau scolaire <strong className="text-[#2C1D18]">inférieur à la 4ème</strong>, aux déscolarisés et aux adultes souhaitant acquérir rapidement un métier pratique et opérationnel.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E8DFD9] flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#E8DFD9] text-[11px] font-semibold text-[#592500]">
                  Coiffure (Attesté)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#E8DFD9] text-[11px] font-semibold text-[#592500]">
                  Restauration (Attesté)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#E8DFD9] text-[11px] font-semibold text-[#592500]">
                  Habillement (Attesté)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#E8DFD9] text-[11px] font-semibold text-[#592500]">
                  Agri-Élevage (Attesté)
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Bloc 2 — Financements et Bourses */}
        <section id="financements" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-10">
          <div className="max-w-[1080px] mx-auto bg-[#5C230C] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-md relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
              <div className="lg:col-span-8 space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-[11px] font-bold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[15px]">account_balance_wallet</span>
                  <span>Financements et Bourses</span>
                </span>
                <h2 className="font-display-lg text-xl sm:text-2xl md:text-3xl font-extrabold">
                  Des solutions de prise en charge avec le 3FPT et nos partenaires
                </h2>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed text-justify-pro">
                  Au-delà des frais d&apos;établissement très accessibles, les candidats peuvent bénéficier d&apos;une prise en charge partielle ou totale de leur formation grâce aux guichets de financement du{" "}
                  <strong>3FPT (Fonds de Financement de la Formation Professionnelle et Technique)</strong> et des programmes partenaires (<strong>ONFP, FIT Sénégal, LuxDev</strong>).
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <div className="bg-white/10 border border-white/20 rounded-xl p-4 space-y-1">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-white/75">
                    Accompagnement secrétariat
                  </span>
                  <p className="text-xs text-white/95 leading-relaxed text-justify-pro">
                    Notre équipe oriente les candidats éligibles lors de la constitution de leur demande de bourse 3FPT.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="bg-white text-[#63240D] font-bold text-xs px-5 py-3 rounded-full text-center hover:bg-[#F7EFE8] transition-colors shadow-sm"
                >
                  Se renseigner sur les bourses
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Le Processus d'Admission en 4 étapes */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="text-center mb-8 sm:mb-10 space-y-2">
            <h2 className="font-display-lg text-xl sm:text-2xl md:text-3xl font-extrabold text-[#2C1D18] tracking-tight">
              Le Processus d&apos;Admission
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5E57] max-w-xl mx-auto leading-relaxed">
              Quatre étapes simples pour intégrer notre centre et démarrer votre formation professionnelle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-[1080px] mx-auto">
            {/* Étape 01 */}
            <div className="bg-[#FFFDFB] border border-[#EFE5DA] rounded-2xl p-5 sm:p-6 shadow-2xs flex gap-3.5 sm:gap-4 relative">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#63240D] text-white flex items-center justify-center shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-lg sm:text-xl">explore</span>
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-[#6B5E57] tracking-wider uppercase">
                  ÉTAPE 01
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#2C1D18]">
                  Information &amp; Orientation
                </h3>
                <p className="text-xs text-[#6B5E57] leading-relaxed text-justify-pro">
                  Découvrez nos 5 filières actives, vérifiez votre niveau d&apos;accès (CAP/BEP ou Attesté) et choisissez le métier qui correspond à vos objectifs.
                </p>
              </div>
            </div>

            {/* Étape 02 */}
            <div className="bg-[#FAF5F0] border border-[#EFE5DA] rounded-2xl p-5 sm:p-6 shadow-2xs flex gap-3.5 sm:gap-4 relative">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#EDE0D4] text-[#2C1D18] flex items-center justify-center shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-lg sm:text-xl text-[#2C1D18]">folder_open</span>
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-[#6B5E57] tracking-wider uppercase">
                  ÉTAPE 02
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#2C1D18]">
                  Dépôt du dossier &amp; Pré-inscription
                </h3>
                <p className="text-xs text-[#6B5E57] leading-relaxed text-justify-pro">
                  Préparez les 4 pièces demandées (fin septembre – mi-octobre) ou effectuez votre pré-inscription en ligne sur la page dédiée.
                </p>
              </div>
            </div>

            {/* Étape 03 */}
            <div className="bg-[#FFFDFB] border border-[#EFE5DA] rounded-2xl p-5 sm:p-6 shadow-2xs flex gap-3.5 sm:gap-4 relative overflow-hidden">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#63240D] text-white flex items-center justify-center shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-lg sm:text-xl">groups</span>
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-[#6B5E57] tracking-wider uppercase">
                  ÉTAPE 03
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#2C1D18]">
                  Test d&apos;entrée &amp; Entretien (Fin octobre)
                </h3>
                <p className="text-xs text-[#6B5E57] leading-relaxed text-justify-pro">
                  Évaluation de positionnement et entretien de motivation avec notre équipe pédagogique pour valider votre intégration.
                </p>
              </div>
            </div>

            {/* Étape 04 */}
            <div className="bg-[#5C230C] text-white rounded-2xl p-5 sm:p-6 shadow-sm flex gap-3.5 sm:gap-4 relative overflow-hidden bg-[radial-gradient(#ffffff18_1.5px,transparent_1.5px)] [background-size:14px_14px]">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-white/15 text-white flex items-center justify-center shrink-0 mt-0.5 border border-white/20 backdrop-blur-xs">
                <span className="material-symbols-outlined text-lg sm:text-xl text-white">badge</span>
              </div>
              <div className="space-y-1.5 relative z-10">
                <span className="text-[10px] font-bold text-white/70 tracking-wider uppercase">
                  ÉTAPE 04
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Inscription définitive &amp; Rentrée
                </h3>
                <p className="text-xs text-white/90 leading-relaxed font-light">
                  Finalisez votre inscription annuelle ({TUITION_FEES.inscriptionAnnuelle}) et démarrez les cours dès début novembre (début octobre pour les anciens).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Section Basse : Pièces & Calendrier officiel */}
        <section className="bg-[#EFE7DD] py-10 sm:py-14 px-4 sm:px-6 border-t border-[#E8DDD0]">
          <div className="max-w-[1080px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
            {/* Carte Gauche : Pièces & Coûts */}
            <div className="bg-white p-5 sm:p-7 md:p-8 rounded-2xl border border-[#E4D7CA] shadow-2xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F0E6DC] pb-3.5">
                <span className="material-symbols-outlined text-[#63240D] text-lg">description</span>
                <h2 className="text-base md:text-lg font-bold text-[#2C1D18]">
                  Pièces à fournir &amp; Coûts
                </h2>
              </div>

              <ul className="space-y-3 pt-1 text-xs text-[#2C1D18]">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-[#63240D] text-[17px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>Un extrait de naissance</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-[#63240D] text-[17px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>Un certificat de scolarité ou dernier bulletin de notes</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-[#63240D] text-[17px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>Deux (02) photos d&apos;identité</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-[#63240D] text-[17px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>
                    Fiche de renseignements (à retirer au CFP ou{" "}
                    <a
                      href={SITE_INFO.pdfFichePath}
                      download
                      className="text-[#63240D] font-bold underline"
                    >
                      télécharger en PDF
                    </a>
                    )
                  </span>
                </li>
              </ul>

              <div className="pt-3 border-t border-[#F0E6DC] grid grid-cols-2 gap-3">
                <div className="bg-[#FAF5F0] rounded-xl p-3 border border-[#E8DFD9]">
                  <span className="text-[10px] uppercase font-bold text-[#6B5E57] block">
                    Frais de dossier
                  </span>
                  <span className="text-sm font-extrabold text-[#592500]">
                    {TUITION_FEES.dossier}
                  </span>
                </div>
                <div className="bg-[#FAF5F0] rounded-xl p-3 border border-[#E8DFD9]">
                  <span className="text-[10px] uppercase font-bold text-[#6B5E57] block">
                    Inscription annuelle
                  </span>
                  <span className="text-sm font-extrabold text-[#592500]">
                    {TUITION_FEES.inscriptionAnnuelle}
                  </span>
                </div>
              </div>
            </div>

            {/* Colonne Droite : Calendrier Académique & Aide */}
            <div className="space-y-4 sm:space-y-5">
              <div className="bg-white p-5 sm:p-7 md:p-8 rounded-2xl border border-[#E4D7CA] border-l-4 border-l-[#63240D] shadow-2xs space-y-4">
                <div className="flex items-center gap-2.5 border-b border-[#F0E6DC] pb-3.5">
                  <span className="material-symbols-outlined text-[#63240D] text-lg">calendar_today</span>
                  <h2 className="text-base md:text-lg font-bold text-[#2C1D18]">
                    Calendrier Académique
                  </h2>
                </div>

                <div className="space-y-3 pt-1 text-xs">
                  {ACADEMIC_CALENDAR.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2 py-1"
                    >
                      <span className="text-[#6B5E57] font-medium">{item.label}</span>
                      <span
                        className={`px-3 py-1 rounded text-[11px] font-semibold w-fit ${
                          item.badgeTone === "primary"
                            ? "bg-[#63240D] text-white"
                            : item.badgeTone === "warning"
                            ? "bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A]"
                            : "bg-[#FAF5F0] border border-[#E6D8CA] text-[#2C1D18]"
                        }`}
                      >
                        {item.period}
                      </span>
                    </div>
                  ))}
                  <p className="text-[11px] text-[#6B5E57] pt-2 border-t border-[#F0E6DC]">
                    Précision rentrée : Début octobre pour les anciens • Début novembre pour les nouveaux entrants.
                  </p>
                </div>
              </div>

              {/* Carte Besoin d'aide */}
              <div className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl border border-[#E4D7CA] shadow-2xs flex items-center gap-3.5 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#FAF2EB] text-[#2C1D18] rounded-full flex items-center justify-center shrink-0 border border-[#E6D8CA]">
                  <span className="material-symbols-outlined text-lg sm:text-xl">support_agent</span>
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm sm:text-base font-bold text-[#2C1D18]">Besoin d&apos;aide ?</h3>
                  <p className="text-xs text-[#6B5E57]">
                    Contactez le secrétariat au{" "}
                    <strong className="text-[#2C1D18]">{SITE_INFO.phoneDisplay}</strong> ou sur WhatsApp.
                  </p>
                  <Link
                    href="/inscription"
                    className="text-xs font-bold text-[#63240D] hover:underline inline-flex items-center gap-1 pt-1 min-touch-target"
                  >
                    <span>Accéder à la page Inscription</span>
                    <span className="text-sm">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
