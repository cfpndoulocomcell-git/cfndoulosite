"use client";

import React, { useState } from "react";

interface TickerPartner {
  name: string;
}

const TICKER_PARTNERS: TickerPartner[] = [
  { name: "MEFPT" },
  { name: "3FPT" },
  { name: "ONFP" },
  { name: "FIT Sénégal" },
  { name: "PF2E" },
  { name: "LuxDev" },
  { name: "Mairie de Ndoulo" },
  { name: "Chambres consulaires" },
  { name: "Lycée de Ndoulo" },
  { name: "Brigade de Gendarmerie Ndoulo" },
];

function PartnerLogoCard({ partner }: { partner: TickerPartner }) {
  return (
    <span className="font-headline-sm text-sm sm:text-base font-extrabold text-[#592500] tracking-tight whitespace-nowrap hover:text-[#63240D] transition-colors shrink-0 px-2 sm:px-3">
      {partner.name}
    </span>
  );
}

export default function PartnersTicker() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className="relative w-full overflow-hidden group py-2 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      role="region"
      aria-label="Partenaires institutionnels et techniques"
    >
      {/* Gradient fade on left edge */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-20 md:w-32 bg-gradient-to-r from-[#F3E8DC] via-[#F3E8DC]/85 to-transparent z-10" />

      {/* Gradient fade on right edge */}
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-20 md:w-32 bg-gradient-to-l from-[#F3E8DC] via-[#F3E8DC]/85 to-transparent z-10" />

      {/* Seamless Infinite Dual-Track Marquee */}
      <div className="flex w-max">
        {/* Track 1 */}
        <div
          className="flex shrink-0 items-center gap-6 sm:gap-10 pr-6 sm:pr-10 animate-partners-track"
          style={isPaused ? { animationPlayState: "paused" } : undefined}
        >
          {TICKER_PARTNERS.map((partner) => (
            <PartnerLogoCard key={`p1-${partner.name}`} partner={partner} />
          ))}
        </div>

        {/* Track 2 (Duplicate for seamless infinite loop) */}
        <div
          className="flex shrink-0 items-center gap-6 sm:gap-10 pr-6 sm:pr-10 animate-partners-track"
          style={isPaused ? { animationPlayState: "paused" } : undefined}
          aria-hidden="true"
        >
          {TICKER_PARTNERS.map((partner) => (
            <PartnerLogoCard key={`p2-${partner.name}`} partner={partner} />
          ))}
        </div>
      </div>
    </div>
  );
}
