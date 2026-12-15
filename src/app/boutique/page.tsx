"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_INFO } from "@/lib/siteData";

interface BoutiqueService {
  id: number;
  name: string;
  filiere: string;
  filterKey: string;
  desc: string;
  tarifLabel: string;
  img: string;
  imgPosition?: string;
}

const servicesList: BoutiqueService[] = [
  {
    id: 1,
    name: "Confection de blouses et tenues sur mesure",
    filiere: "Habillement",
    filterKey: "Couture",
    desc: "Blouses scolaires pour lycées et collèges, uniformes professionnels et tenues traditionnelles ou modernes confectionnés dans notre atelier couture.",
    tarifLabel: "Sur devis / Commande groupée",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364559/WhatsApp_Image_2026-10-30_at_12.45.25_10.jpg",
  },
  {
    id: 2,
    name: "Service traiteur pour événements & pâtisseries",
    filiere: "Restauration",
    filterKey: "Restauration",
    desc: "Buffets, pauses-café, plateaux-repas pour séminaires, cérémonies et assortiments de pâtisseries préparés avec rigueur par nos apprenants.",
    tarifLabel: "À partir de 5 000 FCFA / Sur devis",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364570/WhatsApp_Image_2026-10-30_at_12.45.25_21.jpg",
  },
  {
    id: 3,
    name: "Prestations coiffure & soins capillaires",
    filiere: "Coiffure",
    filterKey: "Coiffure",
    desc: "Tresses traditionnelles et modernes, soins capillaires, brushing et mise en beauté assurés au salon d'application sous supervision des formateurs.",
    tarifLabel: "Tarifs solidaires en salon",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364558/WhatsApp_Image_2026-10-30_at_12.45.25_9.jpg",
  },
  {
    id: 4,
    name: "Installations électriques domestiques & dépannage",
    filiere: "Électricité",
    filterKey: "Électricité",
    desc: "Câblage résidentiel, pose de tableaux de distribution, maintenance d'équipements et diagnostic électrique encadrés par nos formateurs.",
    tarifLabel: "Devis technique gratuit",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793366164/Elect.jpg",
    imgPosition: "object-[50%_26%]",
  },
  {
    id: 5,
    name: "Produits frais de la ferme d'application",
    filiere: "Agri-Élevage",
    filterKey: "Agri-Élevage",
    desc: "Légumes maraîchers de saison et produits d'élevage issus directement des parcelles et unités pédagogiques du CFP Ndoulo.",
    tarifLabel: "Selon disponibilité saisonnière",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793366162/AGri_2.jpg",
    imgPosition: "object-[50%_38%]",
  },
];

export default function BoutiquePage() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const categories = [
    "Tous",
    "Couture",
    "Restauration",
    "Coiffure",
    "Électricité",
    "Agri-Élevage",
  ];

  const filteredServices =
    selectedCategory === "Tous"
      ? servicesList
      : servicesList.filter((item) => item.filterKey === selectedCategory);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#F8F3EE]">
        {/* 1. Hero Container */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="bg-[#F3E8DC] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 border border-[#E6D8CA] grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div className="space-y-3.5 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#D5C9C1] text-[#592500] text-xs font-bold">
                <span className="material-symbols-outlined text-[15px]">storefront</span>
                <span>Produits &amp; Prestations des Apprenants</span>
              </span>
              <h1 className="font-display-lg text-[32px] sm:text-4xl md:text-5xl font-extrabold text-[#2C1D18] leading-[1.12]">
                La Boutique du CFP
              </h1>
              <p className="text-[13.5px] sm:text-base text-[#6B5E57] leading-relaxed text-center md:text-left md:text-justify-pro">
                Commandez les réalisations et prestations de nos ateliers : confection de blouses scolaires et tenues sur mesure, service traiteur, coiffure, installations électriques domestiques et produits de notre ferme d&apos;application.
              </p>

              {/* Category tags */}
              <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2 w-full">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-full border text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-[#63240D] text-white border-[#63240D] shadow-xs"
                        : "bg-[#FAF5F0] border-[#E6D8CA] text-[#592500] hover:bg-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-48 sm:h-64 md:h-72 rounded-2xl overflow-hidden shadow-md border-2 sm:border-4 border-white">
              <img
                alt="Confection et réalisations des apprenants CFP Ndoulo"
                className="w-full h-full object-cover object-[50%_22%]"
                src="https://res.cloudinary.com/rxgwklvv/image/upload/v1793364564/WhatsApp_Image_2026-10-30_at_12.45.25_11.jpg"
              />
            </div>
          </div>
        </section>

        {/* 2. Services & Products Grid */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredServices.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-[#E8DDD0] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group"
              >
                <div>
                  <div className="h-44 sm:h-52 relative overflow-hidden bg-[#FAF5F0]">
                    <img
                      className={`w-full h-full object-cover ${item.imgPosition ?? "object-[50%_22%]"} group-hover:scale-105 transition-transform duration-500`}
                      alt={item.name}
                      src={item.img}
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-[#592500] border border-[#E8DFD9] px-3 py-1 rounded-full text-[11px] font-bold shadow-xs">
                      {item.filiere}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 text-center">
                    <h2 className="font-headline-sm text-lg font-bold text-[#2C1D18] mb-2.5 md:min-h-[3.25rem] flex items-center justify-center text-balance leading-snug">
                      {item.name}
                    </h2>
                    <p className="text-[13px] sm:text-sm text-[#6B5E57] leading-relaxed text-justify [text-align-last:center] hyphens-auto text-pretty">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-3 border-t border-[#EAE0D5] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#6B5E57] font-medium">Tarification</span>
                    <span className="font-bold text-[#592500]">{item.tarifLabel}</span>
                  </div>
                  <Link
                    href={`/contact?sujet=${encodeURIComponent(`Devis - ${item.name} (${item.filiere})`)}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#63240D] hover:bg-[#4E1C0A] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs min-touch-target"
                  >
                    <span className="material-symbols-outlined text-base">
                      request_quote
                    </span>
                    <span>Demander un devis</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Banner Devis sur mesure */}
          <div className="mt-10 bg-[#FBF2ED] border border-[#E8DFD9] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-headline-sm text-lg sm:text-xl font-extrabold text-[#592500]">
                Besoin d&apos;une commande spécifique pour un établissement ou un événement ?
              </h2>
              <p className="text-xs sm:text-sm text-[#6B5E57]">
                Contactez directement le secrétariat au{" "}
                <strong className="text-[#2C1D18]">{SITE_INFO.phoneDisplay}</strong> pour convenir d&apos;un devis sur mesure avec nos chefs d&apos;atelier.
              </p>
            </div>
            <Link
              href="/contact?sujet=Devis%20personnalis%C3%A9%20Boutique%20CFP"
              className="px-6 py-3 rounded-full bg-[#63240D] hover:bg-[#4E1C0A] text-white text-xs font-bold shadow-sm transition-colors flex items-center gap-2 shrink-0 min-touch-target"
            >
              <span className="material-symbols-outlined text-base">request_quote</span>
              <span>Demander un devis sur mesure</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
