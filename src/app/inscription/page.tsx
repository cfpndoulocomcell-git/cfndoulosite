import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InscriptionClient from "./InscriptionClient";

export const metadata = {
  title: "Inscription - CFP Ndoulo",
  description:
    "Pièces à fournir, fiche de renseignements PDF, frais d'inscription (1 000 FCFA dossier / 15 000 FCFA annuelle), calendrier académique et pré-inscription en ligne.",
};

interface InscriptionPageProps {
  searchParams: Promise<{
    filiere?: string;
    interet?: string;
  }>;
}

export default async function InscriptionPage({ searchParams }: InscriptionPageProps) {
  const params = await searchParams;

  return (
    <>
      <Header />
      <InscriptionClient
        initialFiliere={params.filiere || ""}
        initialInteret={params.interet || ""}
      />
      <Footer />
    </>
  );
}
