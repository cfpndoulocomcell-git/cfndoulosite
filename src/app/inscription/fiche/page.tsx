import React from "react";
import Link from "next/link";
import FicheInscriptionA4 from "@/components/FicheInscriptionA4";

export const metadata = {
  title: "Fiche d'Inscription A4 Officielle - CFP Ndoulo",
  description:
    "Fiche officielle physique de renseignements et dossier d'inscription A4 du Centre de Formation Professionnelle de Ndoulo.",
};

interface PageProps {
  searchParams: Promise<{
    prenom?: string;
    nom?: string;
    date_naissance?: string;
    lieu_naissance?: string;
    sexe?: string;
    nationalite?: string;
    niveau?: string;
    diplomes?: string;
    tel?: string;
    adresse?: string;
    nom_tuteur?: string;
    tel_tuteur?: string;
    lien_tuteur?: string;
    financement?: string;
    filiere?: string;
    dossier_num?: string;
  }>;
}

export default async function FichePage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <div className="min-h-screen bg-[#F3E8DC] py-4 sm:py-8 px-2 sm:px-4 print:p-0 print:bg-white">
      <div className="no-print max-w-[210mm] mx-auto mb-3 flex items-center justify-between">
        <Link
          href="/inscription"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#63240D] hover:underline bg-white/80 px-3.5 py-2 rounded-full border border-[#D5C9C1]"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Retour à l&apos;inscription</span>
        </Link>
      </div>
      <FicheInscriptionA4 data={params} />
    </div>
  );
}
