import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact - CFP Ndoulo",
  description:
    "Contactez le CFP Ndoulo : Route Diourbel-Touba, face à la Brigade de Gendarmerie – Ndoulo, +221 76 635 21 21, cfpndoulo@gmail.com.",
};

interface ContactPageProps {
  searchParams: Promise<{
    sujet?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;

  return (
    <>
      <Header />
      <ContactClient initialSubject={params.sujet || ""} />
      <Footer />
    </>
  );
}
