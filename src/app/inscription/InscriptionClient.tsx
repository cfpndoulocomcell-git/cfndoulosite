"use client";

import React, { useState } from "react";
import { sendOnlineAdmission } from "@/lib/supabaseClient";
import FicheInscriptionA4 from "@/components/FicheInscriptionA4";
import {
  ACADEMIC_CALENDAR,
  ACTIVE_FILIERES,
  PERSPECTIVE_FILIERES,
  SITE_INFO,
  TUITION_FEES,
} from "@/lib/siteData";

interface InscriptionClientProps {
  initialFiliere?: string;
  initialInteret?: string;
}

export default function InscriptionClient({
  initialFiliere = "",
  initialInteret = "",
}: InscriptionClientProps) {
  const defaultFiliere = initialInteret
    ? `Intérêt (À venir) : ${initialInteret}`
    : initialFiliere;

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [ficheMode, setFicheMode] = useState<null | "blank" | "filled">(null);
  const [dossierNum, setDossierNum] = useState("");
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    date_naissance: "",
    lieu_naissance: "",
    sexe: "",
    niveau: "",
    diplomes: "",
    tel: "",
    adresse: "",
    nom_tuteur: "",
    tel_tuteur: "",
    lien_tuteur: "",
    financement: "",
    filiere: defaultFiliere,
    website: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    try {
      await sendOnlineAdmission(formData);
      const refNum = `CFP-NDL-${SITE_INFO.copyrightYear}-${Math.floor(1000 + Math.random() * 9000)}`;
      setDossierNum(refNum);
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : "Une erreur est survenue lors de l'enregistrement de votre pré-inscription. Veuillez réessayer ou contacter le secrétariat."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const physicalDocuments = [
    {
      title: "Extrait de naissance",
      detail: "Copie lisible de votre acte d'état civil",
      icon: "badge",
    },
    {
      title: "Certificat de scolarité ou dernier bulletin de notes",
      detail: "Justificatif du niveau scolaire (non exigé pour les filières sans barrière)",
      icon: "school",
    },
    {
      title: "2 photos d'identité",
      detail: "Format récent pour votre dossier et carte d'apprenant",
      icon: "photo_camera",
    },
    {
      title: "Fiche de renseignements",
      detail: "À retirer au secrétariat du CFP ou à télécharger en PDF ci-dessous",
      icon: "description",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F3EE]">
      <div className={ficheMode ? "no-print" : ""}>
      {/* En-tête de page */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-6 sm:pb-8 text-center space-y-2.5">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FBF2ED] border border-[#D5C9C1] text-[#592500] text-xs font-bold">
          <span className="material-symbols-outlined text-[15px]">edit_document</span>
          <span>Dossier physique &amp; Pré-inscription en ligne</span>
        </span>
        <h1 className="font-display-lg text-[32px] sm:text-4xl md:text-5xl font-extrabold text-[#63240D] tracking-tight leading-[1.12]">
          Inscription au CFP Ndoulo
        </h1>
        <p className="text-[13.5px] md:text-base text-[#6B5E57] max-w-2xl mx-auto leading-relaxed text-center">
          Retrouvez toutes les pièces à fournir, les frais officiels de scolarité, le calendrier académique et le formulaire de pré-inscription connecté à l&apos;Espace Gestion et au WhatsApp du secrétariat.
        </p>
      </section>

      {/* Blocs 1, 2 & 3 : Pièces, Coûts et Calendrier */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Bloc 1 — Pièces à fournir */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E8DFD9] p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F0E6DC] pb-3">
                <div className="w-9 h-9 rounded-xl bg-[#FBF2ED] border border-[#E8DFD9] text-[#63240D] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-lg">folder_open</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4513] block">
                    Bloc 1 — Dossier physique
                  </span>
                  <h2 className="text-base font-extrabold text-[#2C1D18]">
                    Pièces à fournir
                  </h2>
                </div>
              </div>

              <ul className="space-y-3">
                {physicalDocuments.map((doc) => (
                  <li key={doc.title} className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#15803D] text-[18px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    <div>
                      <strong className="text-xs font-bold text-[#2C1D18] block">
                        {doc.title}
                      </strong>
                      <span className="text-[11px] text-[#6B5E57] leading-snug block">
                        {doc.detail}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-col gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => setFicheMode("blank")}
                className="w-full py-2.5 sm:py-3 px-2.5 sm:px-4 rounded-xl bg-[#63240D] text-white text-[11px] sm:text-xs font-bold hover:bg-[#4E1C0A] transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer min-touch-target text-center"
              >
                <span className="material-symbols-outlined text-sm sm:text-base shrink-0">
                  print
                </span>
                <span>Fiche A4 vierge</span>
              </button>

              <a
                href={SITE_INFO.pdfFichePath}
                download="Fiche-de-Renseignements-CFP-Ndoulo.pdf"
                className="w-full py-2.5 sm:py-3 px-2.5 sm:px-4 rounded-xl bg-[#FBF2ED] border border-[#D5C9C1] text-[#592500] text-[11px] sm:text-xs font-bold hover:bg-[#F5ECE7] transition-colors flex items-center justify-center gap-1.5 min-touch-target text-center"
              >
                <span className="material-symbols-outlined text-sm sm:text-base text-[#63240D] shrink-0">
                  picture_as_pdf
                </span>
                <span>Télécharger PDF</span>
              </a>
            </div>
          </div>

          {/* Bloc 2 & Bloc 3 */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Bloc 2 — Coûts de scolarité */}
            <div className="bg-white rounded-2xl border border-[#E8DFD9] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F0E6DC] pb-3">
                <div className="w-9 h-9 rounded-xl bg-[#FBF2ED] border border-[#E8DFD9] text-[#63240D] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-lg">payments</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4513] block">
                    Bloc 2 — Tarifs officiels
                  </span>
                  <h2 className="text-base font-extrabold text-[#2C1D18]">
                    Coûts de scolarité
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-[#FAF5F0] border border-[#E8DFD9] rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-[#2C1D18] block">
                      Frais de dossier
                    </span>
                    <span className="text-[11px] text-[#6B5E57]">
                      Lors du dépôt physique
                    </span>
                  </div>
                  <span className="font-display-lg text-lg font-extrabold text-[#63240D]">
                    {TUITION_FEES.dossier}
                  </span>
                </div>
                <div className="bg-[#FAF5F0] border border-[#E8DFD9] rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-[#2C1D18] block">
                      Inscription annuelle
                    </span>
                    <span className="text-[11px] text-[#6B5E57]">
                      À la validation d&apos;admission
                    </span>
                  </div>
                  <span className="font-display-lg text-lg font-extrabold text-[#63240D]">
                    {TUITION_FEES.inscriptionAnnuelle}
                  </span>
                </div>
              </div>
            </div>

            {/* Bloc 3 — Calendrier académique */}
            <div className="bg-white rounded-2xl border border-[#E8DFD9] border-l-4 border-l-[#63240D] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F0E6DC] pb-3">
                <div className="w-9 h-9 rounded-xl bg-[#FBF2ED] border border-[#E8DFD9] text-[#63240D] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-lg">calendar_month</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4513] block">
                    Bloc 3 — Dates clés
                  </span>
                  <h2 className="text-base font-extrabold text-[#2C1D18]">
                    Calendrier académique
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ACADEMIC_CALENDAR.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#FAF5F0] border border-[#E8DFD9] rounded-xl p-3.5 space-y-1.5"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B5E57] block">
                      {item.label}
                    </span>
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        item.badgeTone === "primary"
                          ? "bg-[#63240D] text-white"
                          : item.badgeTone === "warning"
                          ? "bg-[#FEF3C7] text-[#D97706]"
                          : "bg-white border border-[#D5C9C1] text-[#592500]"
                      }`}
                    >
                      {item.period}
                    </span>
                    <p className="text-[11px] text-[#6B5E57] leading-snug pt-0.5">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 4 — Pré-inscription en ligne */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 pb-12 sm:pb-20">
        <div className="bg-white rounded-[20px] sm:rounded-[24px] shadow-sm border border-[#EFE5DA] overflow-hidden flex flex-col md:flex-row">
          {/* Colonne de Gauche */}
          <div className="w-full md:w-[280px] lg:w-[340px] shrink-0 relative flex flex-col justify-end min-h-[220px] sm:min-h-[260px] md:min-h-[680px] overflow-hidden">
            <img
              src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793366164/Elect.jpg"
              alt="Atelier professionnel CFP Ndoulo"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4A1F0D] via-[#63240D]/75 to-[#63240D]/20 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3E1A0C] via-transparent to-transparent opacity-90" />

            <div className="relative z-10 p-5 sm:p-6 md:p-8 space-y-3 text-white">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center bg-white/15 backdrop-blur-xs border border-white/25 shadow-xs">
                <span className="material-symbols-outlined text-xl sm:text-2xl text-white">
                  account_balance
                </span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/80 block mb-1">
                  Bloc 4 — Pré-inscription en ligne
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                  Un pas vers votre avenir
                </h3>
                <p className="text-[11px] sm:text-xs text-white/90 leading-relaxed mt-1.5 font-normal">
                  Votre pré-inscription est enregistrée directement dans l&apos;Espace Gestion du CFP Ndoulo pour traitement par le secrétariat ({SITE_INFO.phoneDisplay}).
                </p>
              </div>
            </div>
          </div>

          {/* Colonne de Droite : Formulaire */}
          <div className="flex-1 p-5 sm:p-6 md:p-10">
            {submitted ? (
              <div className="py-8 sm:py-12 text-center space-y-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#15803D] text-white rounded-full mx-auto flex items-center justify-center shadow-md">
                  <span className="material-symbols-outlined text-2xl sm:text-3xl">check</span>
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#2C1D18]">
                    Pré-inscription enregistrée avec succès !
                  </h2>
                  {dossierNum && (
                    <span className="inline-block px-3 py-1 rounded-full bg-[#FBF2ED] border border-[#D5C9C1] text-[#63240D] font-mono text-xs font-bold">
                      Dossier N° {dossierNum}
                    </span>
                  )}
                </div>
                <p className="text-xs md:text-sm text-[#6B5E57] max-w-md mx-auto leading-relaxed">
                  Merci <strong>{formData.prenom} {formData.nom}</strong>. Votre demande pour la filière <strong>{formData.filiere}</strong> a été transmise à l&apos;Espace Gestion. Générez votre fiche physique A4 pré-remplie ci-dessous pour la joindre à votre dossier au secrétariat.
                </p>
                <div className="pt-3 grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setFicheMode("filled")}
                    className="w-full sm:w-auto bg-[#63240D] text-white px-3 sm:px-7 py-3 rounded-full font-bold text-[11px] sm:text-xs hover:bg-[#4E1C0A] transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer min-touch-target whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-sm sm:text-base">description</span>
                    <span>Fiche A4</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full sm:w-auto bg-[#FBF2ED] border border-[#D5C9C1] text-[#592500] px-3 sm:px-6 py-3 rounded-full font-semibold text-[11px] sm:text-xs hover:bg-[#F5ECE7] transition-all cursor-pointer min-touch-target whitespace-nowrap"
                  >
                    Nouvelle demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Champ anti-bot invisible (honeypot) */}
                <div className="absolute -left-[9999px] opacity-0 h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="inscription-website">Site web</label>
                  <input
                    id="inscription-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>
                {/* Section 1: Informations Personnelles */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 border-b border-[#F0E6DC] pb-2">
                    <span className="material-symbols-outlined text-[18px] text-[#63240D]">
                      person
                    </span>
                    <h2 className="text-sm md:text-base font-bold text-[#63240D]">
                      Informations Personnelles
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="prenom">
                        Prénom(s)
                      </label>
                      <input
                        id="prenom"
                        required
                        type="text"
                        value={formData.prenom}
                        onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="nom">
                        Nom
                      </label>
                      <input
                        id="nom"
                        required
                        type="text"
                        value={formData.nom}
                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="date_naissance">
                        Date de naissance
                      </label>
                      <input
                        id="date_naissance"
                        required
                        type="date"
                        value={formData.date_naissance}
                        onChange={(e) =>
                          setFormData({ ...formData, date_naissance: e.target.value })
                        }
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="lieu_naissance">
                        Lieu de naissance
                      </label>
                      <input
                        id="lieu_naissance"
                        required
                        type="text"
                        value={formData.lieu_naissance}
                        onChange={(e) =>
                          setFormData({ ...formData, lieu_naissance: e.target.value })
                        }
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="sexe">
                        Sexe (pour la fiche administrative A4)
                      </label>
                      <div className="relative">
                        <select
                          id="sexe"
                          value={formData.sexe}
                          onChange={(e) => setFormData({ ...formData, sexe: e.target.value })}
                          className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] appearance-none pr-8 transition-colors"
                        >
                          <option value="">Non précisé</option>
                          <option value="Masculin">Masculin</option>
                          <option value="Féminin">Féminin</option>
                        </select>
                        <span className="material-symbols-outlined text-base text-[#6B5E57] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                          expand_more
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Parcours Scolaire */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 border-b border-[#F0E6DC] pb-2">
                    <span className="material-symbols-outlined text-[18px] text-[#63240D]">
                      school
                    </span>
                    <h2 className="text-sm md:text-base font-bold text-[#63240D]">
                      Parcours Scolaire
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="niveau">
                        Niveau scolaire actuel
                      </label>
                      <div className="relative">
                        <select
                          id="niveau"
                          required
                          value={formData.niveau}
                          onChange={(e) => setFormData({ ...formData, niveau: e.target.value })}
                          className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] appearance-none pr-8 transition-colors"
                        >
                          <option value="">Sélectionnez un niveau</option>
                          <option value="Inférieur à la 4ème (Filière Attestée)">
                            Inférieur à la 4ème (Filière Attestée / Qualifiante)
                          </option>
                          <option value="Quatrième (4ème)">Quatrième (4ème)</option>
                          <option value="Troisième (3ème)">Troisième (3ème)</option>
                          <option value="Seconde">Seconde</option>
                          <option value="Première">Première</option>
                          <option value="Terminale">Terminale</option>
                          <option value="Baccalauréat">Baccalauréat</option>
                          <option value="Autre">Autre / Adulte en reconversion</option>
                        </select>
                        <span className="material-symbols-outlined text-base text-[#6B5E57] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                          expand_more
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="diplomes">
                        Dernier diplôme obtenu
                      </label>
                      <input
                        id="diplomes"
                        type="text"
                        placeholder="Ex: Aucun, CFEE, BFEM, etc."
                        value={formData.diplomes}
                        onChange={(e) => setFormData({ ...formData, diplomes: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] placeholder-[#9E8E84] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 3: Coordonnées & Tuteur */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 border-b border-[#F0E6DC] pb-2">
                    <span className="material-symbols-outlined text-[18px] text-[#63240D]">
                      contact_phone
                    </span>
                    <h2 className="text-sm md:text-base font-bold text-[#63240D]">
                      Coordonnées &amp; Tuteur
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="tel">
                        Téléphone / WhatsApp du candidat
                      </label>
                      <input
                        id="tel"
                        required
                        type="tel"
                        placeholder="+221 7X XXX XX XX"
                        value={formData.tel}
                        onChange={(e) => setFormData({ ...formData, tel: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] placeholder-[#9E8E84] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="adresse">
                        Adresse / Commune / Village
                      </label>
                      <input
                        id="adresse"
                        required
                        type="text"
                        placeholder="Ex: Ndoulo, Diourbel..."
                        value={formData.adresse}
                        onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] placeholder-[#9E8E84] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="nom_tuteur">
                        Nom complet du Tuteur/Parent
                      </label>
                      <input
                        id="nom_tuteur"
                        required
                        type="text"
                        value={formData.nom_tuteur}
                        onChange={(e) => setFormData({ ...formData, nom_tuteur: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="tel_tuteur">
                        Téléphone du Tuteur/Parent
                      </label>
                      <input
                        id="tel_tuteur"
                        required
                        type="tel"
                        placeholder="+221 7X XXX XX XX"
                        value={formData.tel_tuteur}
                        onChange={(e) => setFormData({ ...formData, tel_tuteur: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] placeholder-[#9E8E84] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="lien_tuteur">
                        Lien de parenté avec le tuteur (optionnel)
                      </label>
                      <input
                        id="lien_tuteur"
                        type="text"
                        placeholder="Ex: Père, Mère, Oncle, Tante..."
                        value={formData.lien_tuteur}
                        onChange={(e) => setFormData({ ...formData, lien_tuteur: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] placeholder-[#9E8E84] focus:outline-none focus:border-[#592500] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 4: Choix de la Filière */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 border-b border-[#F0E6DC] pb-2">
                    <span className="material-symbols-outlined text-[18px] text-[#63240D]">
                      work
                    </span>
                    <h2 className="text-sm md:text-base font-bold text-[#63240D]">
                      Choix de la Filière
                    </h2>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="filiere">
                      Filière souhaitée
                    </label>
                    <div className="relative">
                      <select
                        id="filiere"
                        required
                        value={formData.filiere}
                        onChange={(e) => setFormData({ ...formData, filiere: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] appearance-none pr-8 transition-colors"
                      >
                        <option value="">Sélectionnez une filière</option>
                        <optgroup label="Filières actives (Inscriptions ouvertes)">
                          {ACTIVE_FILIERES.map((f) => (
                            <option key={f.id} value={f.formOptionValue}>
                              {f.officialLabel} — {f.diplomaBadge}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Filières en perspective (Manifestation d'intérêt)">
                          {PERSPECTIVE_FILIERES.map((p) => (
                            <option key={p.id} value={`Intérêt (À venir) : ${p.name}`}>
                              Intérêt (À venir) : {p.name}
                            </option>
                          ))}
                        </optgroup>
                      </select>
                      <span className="material-symbols-outlined text-base text-[#6B5E57] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        expand_more
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-[#2C1D18]" htmlFor="financement">
                      Mode de financement envisagé
                    </label>
                    <div className="relative">
                      <select
                        id="financement"
                        value={formData.financement}
                        onChange={(e) => setFormData({ ...formData, financement: e.target.value })}
                        className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 py-2.5 sm:py-2 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] appearance-none pr-8 transition-colors"
                      >
                        <option value="">À préciser avec le secrétariat</option>
                        <option value="Autofinancement">Autofinancement (Frais standards)</option>
                        <option value="Bourse 3FPT">Demande de bourse / prise en charge 3FPT</option>
                        <option value="Programme partenaire">Programme partenaire (ONFP / FIT Sénégal / LuxDev)</option>
                      </select>
                      <span className="material-symbols-outlined text-base text-[#6B5E57] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        expand_more
                      </span>
                    </div>
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                    <span className="material-symbols-outlined text-base shrink-0">error</span>
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Boutons de Soumission & Génération Fiche A4 */}
                <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-3 pt-4 border-t border-[#F0E6DC]">
                  <button
                    type="button"
                    onClick={() => setFicheMode("filled")}
                    className="w-full sm:w-auto bg-[#FBF2ED] hover:bg-[#F5ECE7] border border-[#D5C9C1] text-[#592500] text-[11px] sm:text-xs font-bold py-3 px-2.5 sm:px-5 rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer min-touch-target whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-sm sm:text-base text-[#63240D]">
                      description
                    </span>
                    <span>Aperçu Fiche A4</span>
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto bg-[#63240D] hover:bg-[#4E1C0A] disabled:opacity-60 text-white text-[11px] sm:text-xs font-semibold py-3 px-2.5 sm:px-7 rounded-full shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer min-touch-target whitespace-nowrap"
                  >
                    <span>
                      {submitting ? "Envoi..." : "Valider l'inscription"}
                    </span>
                    <span className="material-symbols-outlined text-sm">
                      {submitting ? "hourglass_top" : "arrow_forward"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
      </div>

      {/* Modale Fiche Administrative A4 */}
      {ficheMode && (
        <FicheInscriptionA4
          isModal
          onClose={() => setFicheMode(null)}
          data={
            ficheMode === "filled"
              ? {
                  ...formData,
                  dossier_num: dossierNum || undefined,
                }
              : {}
          }
        />
      )}
    </main>
  );
}
