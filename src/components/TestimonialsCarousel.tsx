"use client";

import React, { useState } from "react";

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Avant d'entrer au CFP Ndoulo, je cuisinais surtout par passion à la maison. En atelier de restauration, j'ai appris la vraie rigueur du métier, l'hygiène et l'organisation pour les réceptions. Aujourd'hui, je gère mes propres prestations de service traiteur et j'en vis dignement.",
    name: "Maï Bèye",
    role: "Sortie en Restauration",
    initials: "MB",
    rating: 5,
  },
  {
    id: "2",
    quote:
      "Les heures passées sur les machines à coudre et à confectionner des blouses pour les écoles m'ont donné une vraie assurance. Dès ma sortie du centre, je savais prendre les mesures, patronner et monter des tenues sur mesure, ce qui m'a permis d'installer mon propre atelier.",
    name: "Adama Ndiaye",
    role: "Sorti en Couture",
    initials: "AN",
    rating: 5,
  },
  {
    id: "3",
    quote:
      "Pour notre commune, le CFP de Ndoulo est une véritable chance. Voir nos jeunes apprendre un métier concret sur place, sans être obligés de partir loin de leurs familles, est une fierté. La Mairie reste pleinement engagée aux côtés du centre pour soutenir leur insertion.",
    name: "M. Kany Beye",
    role: "Maire de Ndoulo",
    initials: "KB",
    rating: 5,
  },
  {
    id: "4",
    quote:
      "Je suis en 3e année d'électricité et ce que j'apprécie le plus ici, c'est qu'on ne reste pas seulement dans la théorie. On câble des tableaux, on réalise des installations complètes et nos formateurs nous apprennent à diagnostiquer chaque panne. Je me sens déjà prêt pour le terrain.",
    name: "Cheikh Sène",
    role: "Apprenant 3e année Électricité",
    initials: "CS",
    rating: 5,
  },
];

// Double the set to ensure seamless looping with ample width on all screen viewports
const CAROUSEL_ITEMS = [...TESTIMONIALS, ...TESTIMONIALS];

export default function TestimonialsCarousel() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className="relative w-full overflow-hidden group py-4 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      role="region"
      aria-label="Carrousel des témoignages"
    >
      {/* Gradient fade on left edge for smooth entrance/exit */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-44 bg-gradient-to-r from-[#F3E8DC] via-[#F3E8DC]/85 to-transparent z-10" />

      {/* Gradient fade on right edge for smooth entrance/exit */}
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-44 bg-gradient-to-l from-[#F3E8DC] via-[#F3E8DC]/85 to-transparent z-10" />

      {/* Marquee Track Container */}
      <div className="flex w-max">
        {/* Track 1 */}
        <div
          className="flex shrink-0 items-stretch gap-4 sm:gap-6 pr-4 sm:pr-6 animate-marquee-track"
          style={isPaused ? { animationPlayState: "paused" } : undefined}
        >
          {CAROUSEL_ITEMS.map((item, index) => (
            <TestimonialCard key={`track1-${item.id}-${index}`} item={item} />
          ))}
        </div>

        {/* Track 2 (Exact duplicate for seamless infinite loop) */}
        <div
          className="flex shrink-0 items-stretch gap-4 sm:gap-6 pr-4 sm:pr-6 animate-marquee-track"
          style={isPaused ? { animationPlayState: "paused" } : undefined}
          aria-hidden="true"
        >
          {CAROUSEL_ITEMS.map((item, index) => (
            <TestimonialCard key={`track2-${item.id}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="w-[280px] sm:w-[320px] md:w-[410px] flex-shrink-0 bg-white p-5 sm:p-7 md:p-8 rounded-2xl border border-[#E8DDD0] shadow-sm flex flex-col justify-between hover:shadow-lg hover:border-[#63240D]/35 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
      <div>
        {/* Rating Stars */}
        <div className="flex items-center gap-1 text-[#63240D] mb-4 text-base">
          {Array.from({ length: item.rating }).map((_, i) => (
            <span key={i} className="text-[#63240D] text-base leading-none select-none">
              ★
            </span>
          ))}
        </div>

        {/* Quote */}
        <p className="text-sm md:text-[14.5px] text-[#55463E] italic leading-relaxed mb-6 font-normal text-justify-pro">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      {/* Author Info */}
      <div className="flex items-center gap-3 pt-4 border-t border-[#F5ECE7]">
        <div className="w-11 h-11 rounded-full bg-[#63240D] text-white flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0 select-none">
          {item.initials}
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-[#2C1D18] truncate">
            {item.name}
          </h4>
          <p className="text-xs text-[#6B5E57] font-medium truncate">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}
