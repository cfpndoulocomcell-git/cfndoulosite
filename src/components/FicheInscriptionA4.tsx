"use client";

import React, { useEffect, useRef, useState } from "react";
import { ACTIVE_FILIERES, PERSPECTIVE_FILIERES, SITE_INFO, TUITION_FEES } from "@/lib/siteData";

export interface FicheData {
  prenom?: string;
  nom?: string;
  date_naissance?: string;
  lieu_naissance?: string;
  sexe?: string;
  nationalite?: string;
  niveau?: string;
  diplomes?: string;
  etablissement_origine?: string;
  tel?: string;
  adresse?: string;
  nom_tuteur?: string;
  tel_tuteur?: string;
  lien_tuteur?: string;
  financement?: string;
  filiere?: string;
  date_soumission?: string;
  dossier_num?: string;
}

interface FicheInscriptionA4Props {
  data?: FicheData;
  onClose?: () => void;
  isModal?: boolean;
}

function formatDateFr(value?: string): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split("-");
    return `${d}/${m}/${y}`;
  }
  return trimmed;
}

function computeDeterministicDossier(data: FicheData): string {
  const seed = `${data.nom || ""}|${data.prenom || ""}|${data.tel || ""}|${data.filiere || ""}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  const num = 1000 + Math.abs(hash);
  return `CFP-NDL-${SITE_INFO.copyrightYear}-${num}`;
}

export default function FicheInscriptionA4({
  data = {},
  onClose,
  isModal = false,
}: FicheInscriptionA4Props) {
  const isFilled = Boolean(data.nom || data.prenom || data.tel || data.filiere);

  const currentDate = data.date_soumission
    ? formatDateFr(data.date_soumission)
    : isFilled
    ? new Date().toLocaleDateString("fr-FR")
    : "____ / ____ / 202__";

  const dossierNum = data.dossier_num
    ? data.dossier_num
    : isFilled
    ? computeDeterministicDossier(data)
    : `CFP-NDL-${SITE_INFO.copyrightYear}-______`;

  const [fitToScreen, setFitToScreen] = useState(true);
  const [metrics, setMetrics] = useState({ scale: 1, width: 794, height: 1123 });
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateMetrics = () => {
      const wrapper = wrapperRef.current;
      const sheet = sheetRef.current;
      if (!wrapper || !sheet) return;
      const availableWidth = wrapper.clientWidth;
      const sheetWidth = sheet.offsetWidth || 794;
      const sheetHeight = sheet.offsetHeight || 1123;
      const nextScale =
        availableWidth > 0 && availableWidth < sheetWidth
          ? Math.max(0.32, availableWidth / sheetWidth)
          : 1;
      setMetrics({ scale: nextScale, width: sheetWidth, height: sheetHeight });
    };

    updateMetrics();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateMetrics) : null;
    if (observer && wrapperRef.current) observer.observe(wrapperRef.current);
    window.addEventListener("resize", updateMetrics);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, []);

  useEffect(() => {
    if (!isModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModal, onClose]);

  const handlePrint = () => {
    window.print();
  };

  const normalizedFiliere = (data.filiere || "").toLowerCase();
  const isFiliereMatch = (id: string, officialLabel: string, formOptionValue: string) => {
    if (!normalizedFiliere) return false;
    if (normalizedFiliere.includes("à venir") || normalizedFiliere.includes("a venir")) {
      return false;
    }
    return (
      normalizedFiliere.includes(id.toLowerCase()) ||
      normalizedFiliere.includes(officialLabel.toLowerCase()) ||
      normalizedFiliere.includes(formOptionValue.toLowerCase()) ||
      (id === "couture" &&
        (normalizedFiliere.includes("habillement") || normalizedFiliere.includes("couture"))) ||
      (id === "electricite" &&
        (normalizedFiliere.includes("électri") || normalizedFiliere.includes("electri")))
    );
  };

  const matchedPerspective = normalizedFiliere
    ? PERSPECTIVE_FILIERES.find((p) =>
        normalizedFiliere.includes(p.name.toLowerCase())
      ) || null
    : null;

  const formattedBirthDate = formatDateFr(data.date_naissance);
  const sexeNorm = (data.sexe || "").toLowerCase();
  const isMasculin = sexeNorm.startsWith("m") || sexeNorm === "homme";
  const isFeminin = sexeNorm.startsWith("f");

  const niveauNorm = (data.niveau || "").toLowerCase();
  const diplomeNorm = (data.diplomes || "").toLowerCase();
  const financementNorm = (data.financement || "").toLowerCase();

  const isAttesteVoie =
    niveauNorm.includes("inférieur") ||
    niveauNorm.includes("inferieur") ||
    normalizedFiliere.includes("agri");
  const isCapBepVoie =
    Boolean(niveauNorm) &&
    !niveauNorm.includes("inférieur") &&
    !niveauNorm.includes("inferieur") &&
    !normalizedFiliere.includes("agri");

  const barcodeWidths = [1, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2, 1, 1];

  return (
    <div
      className={
        isModal
          ? "fiche-modal-overlay fixed inset-0 z-50 overflow-y-auto bg-[#2C1D18]/75 backdrop-blur-xs flex flex-col items-center p-2 sm:p-5 print:p-0 print:bg-white print:static"
          : "w-full flex flex-col items-center"
      }
      onClick={isModal && onClose ? onClose : undefined}
      role={isModal ? "dialog" : undefined}
      aria-modal={isModal ? "true" : undefined}
      aria-label="Aperçu de la fiche administrative A4"
    >
      {/* Barre d'outils supérieure (Écran uniquement) */}
      <div
        className="no-print w-full max-w-[210mm] flex flex-wrap items-center justify-between gap-2.5 mb-3 px-3 py-2.5 bg-[#FAF5F0] border border-[#D5C9C1] rounded-xl shadow-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#15803D] shrink-0" />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[#2C1D18]">
              Fiche Administrative A4 —{" "}
              {isFilled ? "Dossier Pré-rempli" : "Modèle Officiel Vierge"}
            </span>
            <span className="text-[10px] text-[#6B5E57]">
              Format A4 strict (210 × 297 mm) • Activez « Graphiques d&apos;arrière-plan » si nécessaire lors de l&apos;export PDF
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {metrics.scale < 0.99 && (
            <button
              type="button"
              onClick={() => setFitToScreen((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white border border-[#D5C9C1] text-[#592500] text-[11px] font-bold hover:bg-[#F3E8DC] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[15px]">
                {fitToScreen ? "zoom_in" : "fit_screen"}
              </span>
              <span>{fitToScreen ? "Zoom 100%" : "Ajuster"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg bg-[#63240D] hover:bg-[#4E1C0A] text-white text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[17px]">print</span>
            <span>Imprimer / PDF A4</span>
          </button>

          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#D5C9C1] text-[#2C1D18] hover:bg-[#F3E8DC] transition-colors cursor-pointer"
              title="Fermer la prévisualisation"
              aria-label="Fermer"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Conteneur responsive : s'adapte à 100% de la largeur mobile sans débordement */}
      <div
        ref={wrapperRef}
        className={`w-full max-w-[210mm] pb-4 print:pb-0 print:overflow-visible ${
          fitToScreen ? "overflow-hidden flex justify-center" : "overflow-x-auto flex justify-start"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="fiche-scale-frame relative shrink-0"
          style={
            fitToScreen && metrics.scale < 1
              ? {
                  width: `${Math.floor(metrics.width * metrics.scale)}px`,
                  height: `${Math.ceil(metrics.height * metrics.scale)}px`,
                }
              : undefined
          }
        >
        {/* FEUILLE PHYSIQUE FORMAT A4 STRICT (210mm x 297mm) */}
        <article
          ref={sheetRef}
          id="fiche-a4-printable"
          className="w-[210mm] min-w-[210mm] max-w-[210mm] min-h-[297mm] bg-white text-[#1E1B18] p-[6.5mm_8mm] shadow-2xl print:shadow-none print:m-0 print:p-[6mm_7.5mm] text-[9.5px] leading-[1.28] font-sans border border-[#D5C9C1] print:border-none box-border flex flex-col justify-between shrink-0"
          style={{
            transform:
              fitToScreen && metrics.scale < 1
                ? `scale(${metrics.scale})`
                : undefined,
            transformOrigin: "top left",
            printColorAdjust: "exact",
            WebkitPrintColorAdjust: "exact",
          }}
        >
          <div>
            {/* LISERÉ TRICOLORE SÉNÉGAL */}
            <div className="flex h-[3px] w-full mb-2 rounded-full overflow-hidden">
              <div className="flex-1 bg-[#00853F]" />
              <div className="flex-1 bg-[#FDEF42]" />
              <div className="flex-1 bg-[#E31B23]" />
            </div>

            {/* 1. EN-TÊTE ADMINISTRATIF OFFICIEL */}
            <div className="grid grid-cols-[1.35fr_auto_1.15fr] items-start pb-2 border-b-2 border-[#63240D] gap-2">
              {/* Colonne Gauche : République & Ministère */}
              <div className="text-center text-[8px] leading-[1.25] text-[#2C1D18]">
                <p className="font-extrabold tracking-wider text-[9px] uppercase text-[#1E1B18]">
                  RÉPUBLIQUE DU SÉNÉGAL
                </p>
                <p className="italic text-[7.5px] text-[#6B5E57]">
                  Un Peuple – Un But – Une Foi
                </p>
                <div className="w-16 h-px bg-[#D5C9C1] mx-auto my-0.5" />
                <p className="font-bold uppercase text-[7.5px] text-[#592500] leading-snug">
                  MINISTÈRE DE L&apos;EMPLOI, DE LA FORMATION PROFESSIONNELLE ET TECHNIQUE
                </p>
                <p className="text-[7px] font-semibold text-[#6B5E57]">
                  Inspection d&apos;Académie de Diourbel
                </p>
                <p className="font-black text-[8.8px] text-[#63240D] mt-0.5 uppercase tracking-tight">
                  CENTRE DE FORMATION PROFESSIONNELLE DE NDOULO
                </p>
                <p className="text-[6.8px] text-[#6B5E57]">
                  Établissement public créé en {SITE_INFO.creationYear} • {SITE_INFO.decree}
                </p>
              </div>

              {/* Colonne Centre : Emblème du Centre */}
              <div className="flex flex-col items-center justify-center px-1 pt-0.5">
                <div className="w-12 h-12 rounded-full border-2 border-[#63240D]/50 p-0.5 bg-white flex items-center justify-center overflow-hidden">
                  <img
                    src={SITE_INFO.logoUrl}
                    alt="Emblème CFP Ndoulo"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <span className="text-[6.8px] font-extrabold tracking-widest text-[#63240D] uppercase mt-0.5">
                  CFP NDOULO
                </span>
              </div>

              {/* Colonne Droite : Références Dossier + Photo 35x45 */}
              <div className="flex items-start justify-end gap-2 text-right">
                <div className="text-[7.5px] space-y-1 pt-0.5">
                  <div>
                    <p className="font-extrabold text-[#63240D] uppercase tracking-wider text-[7px]">
                      ANNÉE ACADÉMIQUE
                    </p>
                    <p className="font-black text-[#1E1B18] text-[9.5px]">2026 – 2027</p>
                  </div>

                  <div className="px-1.5 py-0.5 border border-[#63240D] bg-[#FFF8F5] rounded text-[7px] font-bold text-[#592500] whitespace-nowrap">
                    N° DOSSIER : <span className="font-mono text-[8px]">{dossierNum}</span>
                  </div>

                  <p className="text-[6.8px] text-[#6B5E57]">
                    Édité le : <span className="font-semibold text-[#1E1B18]">{currentDate}</span>
                  </p>

                  {/* Code-barres administratif */}
                  <div className="flex items-center justify-end gap-[1.5px] pt-0.5" aria-hidden="true">
                    {barcodeWidths.map((w, idx) => (
                      <span
                        key={idx}
                        className="inline-block h-3 bg-[#1E1B18]"
                        style={{ width: `${w}px` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Cadre Photo d'identité réglementaire */}
                <div className="w-[25mm] h-[30mm] border border-dashed border-[#63240D]/70 rounded bg-[#FAF5F0] flex flex-col items-center justify-center text-center p-1 shrink-0 relative">
                  <span className="material-symbols-outlined text-[16px] text-[#8B4513]/70">
                    portrait
                  </span>
                  <span className="text-[6.5px] font-bold text-[#592500] uppercase leading-tight mt-0.5">
                    Photo d&apos;identité
                  </span>
                  <span className="text-[5.8px] text-[#6B5E57] leading-tight mt-0.5">
                    Coller 1 photo récente
                    <span className="block whitespace-nowrap">(35 × 45 mm)</span>
                  </span>
                  <span className="absolute top-0.5 left-0.5 text-[6px] text-[#63240D] leading-none">┌</span>
                  <span className="absolute top-0.5 right-0.5 text-[6px] text-[#63240D] leading-none">┐</span>
                  <span className="absolute bottom-0.5 left-0.5 text-[6px] text-[#63240D] leading-none">└</span>
                  <span className="absolute bottom-0.5 right-0.5 text-[6px] text-[#63240D] leading-none">┘</span>
                </div>
              </div>
            </div>

            {/* 2. BANNIÈRE TITRE DU DOCUMENT */}
            <div className="my-2 py-1.5 px-3 bg-[#63240D] text-white text-center rounded border border-[#592500]">
              <h1 className="text-[11px] font-black uppercase tracking-wider">
                FICHE DE RENSEIGNEMENTS &amp; DOSSIER D&apos;INSCRIPTION
              </h1>
              <p className="text-[7px] tracking-wide text-[#FFDBC9] uppercase font-semibold mt-0.5">
                Dépôt : Fin sept. – Mi-oct. • Test d&apos;entrée : Fin oct. • Rentrée : Début nov. (Début oct. anciens)
              </p>
            </div>

            {/* 3. RUBRIQUE I : IDENTITÉ & COORDONNÉES DU CANDIDAT */}
            <section className="mb-1.5 border border-[#D5C9C1] rounded overflow-hidden">
              <div className="bg-[#FBF2ED] border-b border-[#D5C9C1] px-2 py-0.5 flex items-center justify-between">
                <span className="font-extrabold text-[8px] uppercase tracking-wide text-[#63240D] border-l-2 border-[#63240D] pl-1.5">
                  I. Identité &amp; Coordonnées du Candidat
                </span>
                <span className="text-[6.8px] text-[#6B5E57] italic">
                  Écrire lisiblement en lettres majuscules
                </span>
              </div>

              <div className="p-1.5 space-y-1.5 text-[8.5px]">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-bold text-[#592500] shrink-0">Nom :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-bold text-[#1E1B18] px-1 uppercase min-h-[13px]">
                      {data.nom || ""}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-bold text-[#592500] shrink-0">Prénom(s) :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-bold text-[#1E1B18] px-1 min-h-[13px]">
                      {data.prenom || ""}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-[1fr_1.2fr_0.9fr] gap-2.5 items-baseline">
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Né(e) le :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-medium text-[#1E1B18] px-1 min-h-[13px]">
                      {formattedBirthDate}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Lieu :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-medium text-[#1E1B18] px-1 min-h-[13px]">
                      {data.lieu_naissance || ""}
                    </span>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <span className="font-bold text-[#592500]">Sexe :</span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-flex items-center justify-center text-[7px] font-black text-[#63240D]">
                        {isMasculin ? "✓" : ""}
                      </span>
                      <span>M</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-flex items-center justify-center text-[7px] font-black text-[#63240D]">
                        {isFeminin ? "✓" : ""}
                      </span>
                      <span>F</span>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-[1fr_1.4fr] gap-3">
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Nationalité :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-medium text-[#1E1B18] px-1 min-h-[13px]">
                      {data.nationalite || (isFilled ? "Sénégalaise" : "")}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Téléphone / WhatsApp :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-bold text-[#1E1B18] px-1 min-h-[13px]">
                      {data.tel || ""}
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-bold text-[#592500] shrink-0">Adresse / Commune / Village :</span>
                  <span className="flex-1 border-b border-dotted border-[#8B4513] font-medium text-[#1E1B18] px-1 min-h-[13px]">
                    {data.adresse || ""}
                  </span>
                </div>
              </div>
            </section>

            {/* 4. RUBRIQUE II : PARENT OU TUTEUR LÉGAL */}
            <section className="mb-1.5 border border-[#D5C9C1] rounded overflow-hidden">
              <div className="bg-[#FBF2ED] border-b border-[#D5C9C1] px-2 py-0.5">
                <span className="font-extrabold text-[8px] uppercase tracking-wide text-[#63240D] border-l-2 border-[#63240D] pl-1.5">
                  II. Parent ou Tuteur Légal
                </span>
              </div>
              <div className="p-1.5 space-y-1.5 text-[8.5px]">
                <div className="grid grid-cols-[1.35fr_1fr] gap-3">
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Nom complet du Tuteur / Parent :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-bold text-[#1E1B18] px-1 min-h-[13px]">
                      {data.nom_tuteur || ""}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Téléphone d&apos;urgence :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-bold text-[#1E1B18] px-1 min-h-[13px]">
                      {data.tel_tuteur || ""}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Lien de parenté :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-medium text-[#1E1B18] px-1 min-h-[13px]">
                      {data.lien_tuteur || ""}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Profession &amp; Domicile :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-medium text-[#1E1B18] px-1 min-h-[13px]" />
                  </div>
                </div>
              </div>
            </section>

            {/* 5. RUBRIQUE III : PARCOURS SCOLAIRE & FINANCEMENT */}
            <section className="mb-1.5 border border-[#D5C9C1] rounded overflow-hidden">
              <div className="bg-[#FBF2ED] border-b border-[#D5C9C1] px-2 py-0.5 flex items-center justify-between">
                <span className="font-extrabold text-[8px] uppercase tracking-wide text-[#63240D] border-l-2 border-[#63240D] pl-1.5">
                  III. Parcours Scolaire, Voie d&apos;Accès &amp; Financement
                </span>
              </div>
              <div className="p-1.5 space-y-1.5 text-[8px]">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Dernière classe fréquentée :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-bold text-[#1E1B18] px-1 min-h-[13px]">
                      {data.niveau || ""}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[#592500] shrink-0">Dernier diplôme obtenu :</span>
                    <span className="flex-1 border-b border-dotted border-[#8B4513] font-bold text-[#1E1B18] px-1 min-h-[13px]">
                      {data.diplomes || ""}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-0.5 text-[7.5px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#592500]">Voie visée :</span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-flex items-center justify-center text-[7px] font-black text-[#63240D]">
                        {isCapBepVoie ? "✓" : ""}
                      </span>
                      <span>CAP / BEP (Min. 4ème)</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-flex items-center justify-center text-[7px] font-black text-[#63240D]">
                        {isAttesteVoie ? "✓" : ""}
                      </span>
                      <span>Attestée / Qualifiante</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#592500]">Financement :</span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-flex items-center justify-center text-[7px] font-black text-[#63240D]">
                        {financementNorm.includes("auto") ? "✓" : ""}
                      </span>
                      <span>Autofinancement</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-flex items-center justify-center text-[7px] font-black text-[#63240D]">
                        {financementNorm.includes("3fpt") ? "✓" : ""}
                      </span>
                      <span>Bourse 3FPT</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-flex items-center justify-center text-[7px] font-black text-[#63240D]">
                        {financementNorm.includes("partenaire") ? "✓" : ""}
                      </span>
                      <span>Partenaire</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-[7px] text-[#6B5E57]">
                  <span className="font-semibold text-[#592500]">Diplôme antérieur :</span>
                  {[
                    { label: "Aucun", checked: diplomeNorm.includes("aucun") },
                    { label: "CFEE", checked: diplomeNorm.includes("cfee") },
                    { label: "BFEM", checked: diplomeNorm.includes("bfem") },
                    { label: "Baccalauréat", checked: diplomeNorm.includes("bac") },
                  ].map((d) => (
                    <span key={d.label} className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 border border-[#8B4513] inline-flex items-center justify-center text-[6px] font-black text-[#63240D]">
                        {d.checked ? "✓" : ""}
                      </span>
                      <span>{d.label}</span>
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1">
                    <span>Autre : __________________</span>
                  </span>
                </div>
              </div>
            </section>

            {/* 6. RUBRIQUE IV : CHOIX DE LA FILIÈRE */}
            <section className="mb-1.5 border border-[#D5C9C1] rounded overflow-hidden">
              <div className="bg-[#FBF2ED] border-b border-[#D5C9C1] px-2 py-0.5 flex items-center justify-between">
                <span className="font-extrabold text-[8px] uppercase tracking-wide text-[#63240D] border-l-2 border-[#63240D] pl-1.5">
                  IV. Choix de la Filière de Formation (Cocher une seule case)
                </span>
                <span className="text-[7px] font-bold text-[#63240D]">
                  5 Filières Actives • CFP Ndoulo
                </span>
              </div>

              <div className="p-1.5 space-y-1">
                <div className="grid grid-cols-2 gap-1.5 text-[7.5px]">
                  {ACTIVE_FILIERES.map((filiere, index) => {
                    const checked = isFiliereMatch(
                      filiere.id,
                      filiere.officialLabel,
                      filiere.formOptionValue
                    );
                    const isLastFull = index === ACTIVE_FILIERES.length - 1;
                    return (
                      <div
                        key={filiere.id}
                        className={`flex items-start gap-1.5 px-1.5 py-1 rounded border ${
                          isLastFull ? "col-span-2" : ""
                        } ${
                          checked
                            ? "bg-[#FFF8F5] border-[#63240D] font-semibold"
                            : "border-[#E8DFD9] bg-white"
                        }`}
                      >
                        <span className="w-3 h-3 border border-[#63240D] rounded-[2px] flex items-center justify-center text-[8px] font-black text-[#63240D] shrink-0 mt-0.5 bg-white">
                          {checked ? "✓" : ""}
                        </span>
                        <div className="leading-tight">
                          <span className="font-extrabold text-[#2C1D18]">
                            {filiere.officialLabel}
                          </span>{" "}
                          <span className="text-[6.8px] font-bold text-[#63240D]">
                            ({filiere.diplomaBadge})
                          </span>
                          <span className="block text-[6.7px] text-[#6B5E57]">
                            {filiere.duration} • {filiere.shortDesc}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Filières en perspective */}
                <div className="px-1.5 py-1 rounded border border-dashed border-[#D5C9C1] bg-[#FAF5F0]/70 text-[6.8px] text-[#6B5E57] flex flex-wrap items-center justify-between gap-1">
                  <span>
                    <strong className="text-[#592500]">Manifestation d&apos;intérêt (à venir) :</strong>{" "}
                    Froid &amp; Climatisation • Plomberie • Maçonnerie • Ouvrages Métalliques • Menuiserie Bois • CPS
                  </span>
                  {matchedPerspective && (
                    <span className="px-1.5 py-0.5 rounded bg-[#63240D] text-white font-bold">
                      Sélection : {matchedPerspective.name}
                    </span>
                  )}
                </div>
              </div>
            </section>

            {/* 7. RUBRIQUE V : PIÈCES À FOURNIR & FRAIS OFFICIELS */}
            <section className="mb-1.5 border border-[#D5C9C1] rounded overflow-hidden">
              <div className="bg-[#FBF2ED] border-b border-[#D5C9C1] px-2 py-0.5 flex items-center justify-between">
                <span className="font-extrabold text-[8px] uppercase tracking-wide text-[#63240D] border-l-2 border-[#63240D] pl-1.5">
                  V. Pièces Constitutives du Dossier &amp; Frais Officiels
                </span>
                <span className="text-[7px] font-extrabold text-[#592500]">
                  Dossier : {TUITION_FEES.dossier} • Inscription : {TUITION_FEES.inscriptionAnnuelle}
                </span>
              </div>
              <div className="p-1.5 grid grid-cols-2 gap-x-3 gap-y-1 text-[7.3px] text-[#2C1D18]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 border border-[#63240D] inline-block shrink-0" />
                  <span>01 Extrait de naissance lisible</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 border border-[#63240D] inline-block shrink-0" />
                  <span>01 Certificat de scolarité ou dernier bulletin de notes</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 border border-[#63240D] inline-block shrink-0" />
                  <span>02 Photos d&apos;identité récentes (nom &amp; prénom au verso)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 border border-[#63240D] inline-block shrink-0" />
                  <span>Présente fiche de renseignements dûment signée</span>
                </div>
              </div>
            </section>

            {/* 8. RUBRIQUE VI : ENGAGEMENT & SIGNATURES */}
            <section className="mb-2 border border-[#D5C9C1] rounded overflow-hidden">
              <div className="bg-[#FBF2ED] border-b border-[#D5C9C1] px-2 py-0.5">
                <span className="font-extrabold text-[8px] uppercase tracking-wide text-[#63240D] border-l-2 border-[#63240D] pl-1.5">
                  VI. Engagement sur l&apos;Honneur &amp; Signatures
                </span>
              </div>
              <div className="px-2 py-1.5 bg-[#FFF8F5] text-[7px] text-[#6B5E57] italic leading-snug border-b border-[#E8DFD9]">
                « Je soussigné(e) certifie sur l&apos;honneur l&apos;exactitude des renseignements fournis ci-dessus et m&apos;engage à respecter le règlement intérieur, la ponctualité et l&apos;assiduité exigées au Centre de Formation Professionnelle de Ndoulo. »
              </div>
              <div className="p-2 grid grid-cols-2 gap-4 text-[7.5px]">
                <div className="text-center h-14 flex flex-col justify-between border-r border-[#E8DFD9] pr-2">
                  <p className="font-bold text-[#592500]">Signature du Candidat(e)</p>
                  <p className="text-[6.5px] text-[#6B5E57]">
                    Fait à ______________________, le {currentDate}
                  </p>
                </div>
                <div className="text-center h-14 flex flex-col justify-between pl-2">
                  <p className="font-bold text-[#592500]">
                    Signature du Parent / Tuteur Légal
                  </p>
                  <p className="text-[6.5px] text-[#6B5E57] italic">
                    Précédée de la mention « Lu et approuvé »
                  </p>
                </div>
              </div>
            </section>

            {/* 9. RUBRIQUE VII : CADRE RÉSERVÉ EXCLUSIVEMENT À L'ADMINISTRATION */}
            <section className="border-2 border-[#63240D] rounded overflow-hidden bg-[#FFFBF7]">
              <div className="bg-[#63240D] text-white px-2 py-1 flex items-center justify-between">
                <span className="font-extrabold text-[7.5px] uppercase tracking-wider">
                  VII. Cadre Réservé Exclusivement à l&apos;Administration du CFP Ndoulo
                </span>
                <span className="text-[6.2px] uppercase font-bold tracking-wider text-[#FFDBC9]">
                  Secrétariat • Économat • Direction
                </span>
              </div>
              <div className="p-2 grid grid-cols-3 gap-2.5 text-[7px] text-[#2C1D18]">
                <div className="border-r border-[#D5C9C1] pr-2 space-y-1.5">
                  <p className="font-extrabold text-[#592500] uppercase">
                    1. Contrôle Secrétariat
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span>Dossier :</span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-block bg-white" />
                      <span>Complet</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-block bg-white" />
                      <span>Incomplet</span>
                    </span>
                  </div>
                  <p>Reçu le : ____ / ____ / 202__</p>
                  <p className="pt-1 italic text-[#6B5E57]">Visa Secrétariat :</p>
                </div>

                <div className="border-r border-[#D5C9C1] pr-2 space-y-1.5">
                  <p className="font-extrabold text-[#592500] uppercase">
                    2. Service Économat
                  </p>
                  <div className="flex items-center gap-1.5">
                    <span>Dossier ({TUITION_FEES.dossier}) :</span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-block bg-white" />
                      <span>Payé</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span>Inscr. ({TUITION_FEES.inscriptionAnnuelle}) :</span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-block bg-white" />
                      <span>Payé</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-block bg-white" />
                      <span>3FPT</span>
                    </span>
                  </div>
                  <p>Quittance N° : ________________</p>
                </div>

                <div className="flex flex-col justify-between text-center pl-1 space-y-1">
                  <p className="font-extrabold text-[#63240D] uppercase">
                    3. Décision &amp; Visa Direction
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-1.5 text-[6.6px]">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-block bg-white" />
                      <span>Admis(e)</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-block bg-white" />
                      <span>Attente</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 border border-[#63240D] inline-block bg-white" />
                      <span>Ajourné(e)</span>
                    </span>
                  </div>
                  <div className="h-9 border border-dashed border-[#8B4513]/50 rounded flex items-center justify-center text-[6px] text-[#6B5E57] italic">
                    Cachet officiel &amp; Signature
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* 10. PIED DE PAGE OFFICIEL */}
          <div className="pt-1.5 mt-1 border-t border-[#D5C9C1] text-center text-[6.8px] text-[#6B5E57] leading-tight space-y-0.5">
            <p className="font-extrabold text-[#592500] uppercase tracking-wide">
              {SITE_INFO.fullName} ({SITE_INFO.name}) — Tutelle {SITE_INFO.ministryShort}
            </p>
            <p>
              {SITE_INFO.address} • Tél / WhatsApp : {SITE_INFO.phoneDisplay} • Email : {SITE_INFO.email}
            </p>
          </div>
        </article>
        </div>
      </div>
    </div>
  );
}
