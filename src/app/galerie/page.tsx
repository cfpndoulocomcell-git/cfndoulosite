"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GalleryLightbox, { GalleryItem } from "@/components/GalleryLightbox";

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: "habillement",
    categoryLabel: "Ateliers Habillement",
    title: "Confection de blouses scolaires et patronage",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364559/WhatsApp_Image_2026-10-30_at_12.45.25_10.jpg",
  },
  {
    id: 2,
    category: "habillement",
    categoryLabel: "Ateliers Habillement",
    title: "Pratique sur machines à coudre en atelier Habillement",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364564/WhatsApp_Image_2026-10-30_at_12.45.25_11.jpg",
  },
  {
    id: 3,
    category: "cuisine",
    categoryLabel: "Cuisine",
    title: "Préparation culinaire en atelier Restauration",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793366163/Restau.jpg",
  },
  {
    id: 4,
    category: "cuisine",
    categoryLabel: "Cuisine",
    title: "Dressage et arts de la table",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364570/WhatsApp_Image_2026-10-30_at_12.45.25_21.jpg",
  },
  {
    id: 5,
    category: "coiffure",
    categoryLabel: "Salon de Coiffure",
    title: "Soins capillaires, tresses modernes et mise en beauté",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364558/WhatsApp_Image_2026-10-30_at_12.45.25_9.jpg",
  },
  {
    id: 7,
    category: "electricite",
    categoryLabel: "Électricité",
    title: "Câblage résidentiel et armoires électriques",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793366164/Elect.jpg",
  },
  {
    id: 8,
    category: "electricite",
    categoryLabel: "Électricité",
    title: "Travaux pratiques d'installation et maintenance",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364574/WhatsApp_Image_2026-10-30_at_12.45.25_23.jpg",
  },
  {
    id: 9,
    category: "ferme",
    categoryLabel: "Ferme d'application",
    title: "Cultures maraîchères et suivi agronomique",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793366162/AGri_2.jpg",
  },
  {
    id: 10,
    category: "ferme",
    categoryLabel: "Ferme d'application",
    title: "Pratique agropastorale sur le terrain",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793367320/ADRI_3.jpg",
  },
  {
    id: 11,
    category: "vie",
    categoryLabel: "Vie du centre",
    title: "Encadrement pédagogique et ateliers collaboratifs",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793362775/kjkhjk.jpg",
  },
  {
    id: 12,
    category: "vie",
    categoryLabel: "Vie du centre",
    title: "Activités collectives et remises d'attestations",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364571/WhatsApp_Image_2026-10-30_at_12.45.25_20.jpg",
  },
];

const filters = [
  { key: "all", label: "Tous", icon: "photo_library" },
  { key: "habillement", label: "Ateliers Habillement", icon: "styler" },
  { key: "cuisine", label: "Cuisine", icon: "restaurant" },
  { key: "coiffure", label: "Salon de Coiffure", icon: "content_cut" },
  { key: "electricite", label: "Électricité", icon: "bolt" },
  { key: "ferme", label: "Ferme d'application", icon: "agriculture" },
  { key: "vie", label: "Vie du centre", icon: "groups" },
];

export default function GaleriePage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"vitrine" | "albums">("vitrine");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filmstripRef = useRef<HTMLDivElement>(null);
  const albumsRef = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const filteredItems = useMemo(
    () =>
      activeFilter === "all"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  const safeIndex =
    filteredItems.length > 0 && activeIndex < filteredItems.length
      ? activeIndex
      : 0;
  const activeItem = filteredItems[safeIndex] || null;

  const albumGroups = useMemo(() => {
    return filters
      .filter((f) => f.key !== "all")
      .map((f) => {
        const items = galleryItems.filter((item) => item.category === f.key);
        return {
          key: f.key,
          label: f.label,
          icon: f.icon,
          items,
          cover: items[0],
          secondary: items[1] || items[0],
        };
      })
      .filter((group) => group.items.length > 0);
  }, []);

  const handleFilterChange = (key: string) => {
    setActiveFilter(key);
    setActiveIndex(0);
    setViewMode("vitrine");
  };

  const goPrev = useCallback(() => {
    if (filteredItems.length <= 1) return;
    setActiveIndex((prev) => (prev <= 0 ? filteredItems.length - 1 : prev - 1));
  }, [filteredItems.length]);

  const goNext = useCallback(() => {
    if (filteredItems.length <= 1) return;
    setActiveIndex((prev) => (prev >= filteredItems.length - 1 ? 0 : prev + 1));
  }, [filteredItems.length]);

  // Diaporama automatique (en pause lorsque le zoom plein écran est ouvert)
  useEffect(() => {
    if (!autoPlay || viewMode !== "vitrine" || lightboxIndex !== null || filteredItems.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) =>
        prev >= filteredItems.length - 1 ? 0 : prev + 1
      );
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay, viewMode, lightboxIndex, filteredItems.length]);

  // Recentrage horizontal fluide de la vignette active dans le ruban sans scroller la page
  useEffect(() => {
    const container = filmstripRef.current;
    if (!container) return;
    const activeButton = container.children[safeIndex] as HTMLElement | undefined;
    if (!activeButton) return;
    const targetLeft =
      activeButton.offsetLeft -
      container.clientWidth / 2 +
      activeButton.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [safeIndex, viewMode, activeFilter]);

  const handleStageTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleStageTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - swipeStartRef.current.x;
    const dy = touch.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      setAutoPlay(false);
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const scrollAlbums = (direction: -1 | 1) => {
    const el = albumsRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.75);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#F8F3EE]">
        {/* En-tête compact */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-4 text-center space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF2ED] border border-[#D5C9C1] text-[#592500] text-xs font-bold">
            <span className="material-symbols-outlined text-[15px]">photo_library</span>
            <span>Ateliers &amp; Ferme d&apos;application</span>
          </span>
          <h1 className="font-display-lg text-[32px] sm:text-4xl md:text-5xl font-extrabold text-[#63240D] leading-[1.12]">
            Notre Galerie
          </h1>
          <p className="text-[13.5px] md:text-base text-[#6B5E57] max-w-xl mx-auto leading-relaxed text-center">
            Explorez les ateliers et la vie du centre en mode vitrine interactive ou par albums thématiques. Touchez une photo pour l&apos;agrandir.
          </p>
        </section>

        {/* Barre de filtres + sélecteur de mode */}
        <section className="max-w-[1160px] mx-auto px-4 sm:px-6 pb-10 sm:pb-14 space-y-5">
          <div className="flex flex-col items-center gap-3">
            {/* Pastilles de catégories (style compact partenaires) */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {filters.map((f) => {
                const isActive = activeFilter === f.key && viewMode === "vitrine";
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => handleFilterChange(f.key)}
                    aria-pressed={isActive}
                    className={`px-3 py-1 rounded-full border text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "bg-[#63240D] text-white border-[#63240D] shadow-xs"
                        : "bg-[#FAF5F0] border-[#E6D8CA] text-[#592500] hover:bg-white"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            {/* Barre secondaire : Mode Vitrine / Albums + Compteur */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <div
                className="inline-flex items-center p-1 rounded-full bg-[#EFE6E2] border border-[#E6D8CA]"
                role="tablist"
                aria-label="Mode d'affichage de la galerie"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "vitrine"}
                  onClick={() => setViewMode("vitrine")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    viewMode === "vitrine"
                      ? "bg-[#63240D] text-white shadow-xs"
                      : "text-[#592500] hover:text-[#2C1D18]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">view_carousel</span>
                  <span>Vitrine</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "albums"}
                  onClick={() => {
                    setAutoPlay(false);
                    setViewMode("albums");
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    viewMode === "albums"
                      ? "bg-[#63240D] text-white shadow-xs"
                      : "text-[#592500] hover:text-[#2C1D18]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">collections</span>
                  <span>Albums ({albumGroups.length})</span>
                </button>
              </div>

              {viewMode === "vitrine" && filteredItems.length > 0 && (
                <span className="px-3 py-1 rounded-full bg-[#F7EFE8] border border-[#E6D8CA] text-[#63240D] text-[11px] font-bold whitespace-nowrap">
                  {safeIndex + 1} / {filteredItems.length} photo{filteredItems.length > 1 ? "s" : ""}
                </span>
              )}
            </div>
          </div>

          {/* VUE 1 : VITRINE INTERACTIVE + RUBAN DE VIGNETTES */}
          {viewMode === "vitrine" && activeItem && (
            <div className="space-y-3 sm:space-y-4">
              {/* Scène Principale */}
              <div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#2C1D18] border border-[#E6D8CA] shadow-lg aspect-[4/3] sm:aspect-[16/10] max-h-[540px] w-full group select-none"
                onTouchStart={handleStageTouchStart}
                onTouchEnd={handleStageTouchEnd}
              >
                <img
                  key={activeItem.id}
                  src={activeItem.img}
                  alt={activeItem.title}
                  onClick={() => setLightboxIndex(safeIndex)}
                  className="w-full h-full object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-[1.02] cursor-zoom-in"
                />

                {/* Dégradé de lisibilité en haut et en bas */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-36 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                {/* Barre supérieure : Badge filière + contrôles Lecture / Zoom */}
                <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2 z-10">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#E8DFD9] text-[#592500] text-[11px] font-bold shadow-xs">
                    {activeItem.categoryLabel}
                  </span>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {filteredItems.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setAutoPlay((v) => !v)}
                        aria-label={autoPlay ? "Mettre le diaporama en pause" : "Lancer le diaporama"}
                        className="h-9 px-3 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-xs text-white text-[11px] font-semibold flex items-center gap-1.5 border border-white/20 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          {autoPlay ? "pause" : "play_arrow"}
                        </span>
                        <span className="hidden sm:inline">
                          {autoPlay ? "Pause" : "Diaporama"}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setLightboxIndex(safeIndex)}
                      aria-label="Agrandir la photo"
                      className="h-9 px-3 rounded-full bg-[#63240D]/90 hover:bg-[#63240D] backdrop-blur-xs text-white text-[11px] font-bold flex items-center gap-1.5 border border-white/25 shadow-sm transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">zoom_in</span>
                      <span>Zoomer</span>
                    </button>
                  </div>
                </div>

                {/* Flèches Précédent / Suivant */}
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        goPrev();
                      }}
                      aria-label="Photo précédente"
                      className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#63240D] backdrop-blur-xs text-white border border-white/25 flex items-center justify-center transition-all shadow-md cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-2xl">chevron_left</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        goNext();
                      }}
                      aria-label="Photo suivante"
                      className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#63240D] backdrop-blur-xs text-white border border-white/25 flex items-center justify-center transition-all shadow-md cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-2xl">chevron_right</span>
                    </button>
                  </>
                )}

                {/* Légende inférieure */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between gap-3 z-10 pointer-events-none">
                  <div className="space-y-0.5 max-w-2xl">
                    <h2 className="text-white text-sm sm:text-lg md:text-xl font-bold leading-snug drop-shadow-xs">
                      {activeItem.title}
                    </h2>
                    <p className="text-white/75 text-[11px] sm:text-xs">
                      Glissez horizontalement ou cliquez sur la photo pour zoomer
                    </p>
                  </div>
                </div>

                {/* Indicateur visuel discret du mode diaporama */}
                {autoPlay && (
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20 z-20">
                    <div className="h-full bg-[#F99F7A] w-full animate-pulse" />
                  </div>
                )}
              </div>

              {/* Ruban de vignettes synchronisé (scroll horizontal) */}
              {filteredItems.length > 1 && (
                <div
                  ref={filmstripRef}
                  className="flex items-center justify-start sm:justify-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory py-1.5 px-1"
                  role="listbox"
                  aria-label="Vignettes de la galerie"
                >
                  {filteredItems.map((item, idx) => {
                    const isCurrent = idx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isCurrent}
                        onClick={() => {
                          setAutoPlay(false);
                          setActiveIndex(idx);
                        }}
                        className={`relative shrink-0 snap-center w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          isCurrent
                            ? "border-[#63240D] ring-2 ring-[#63240D]/25 scale-105 opacity-100 shadow-sm"
                            : "border-transparent opacity-60 hover:opacity-95 hover:border-[#D5C9C1]"
                        }`}
                      >
                        <img
                          src={item.img}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-[50%_22%]"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* VUE 2 : CARROUSEL HORIZONTAL D'ALBUMS PAR FILIÈRE */}
          {viewMode === "albums" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <p className="text-xs sm:text-sm text-[#6B5E57]">
                  Faites glisser horizontalement et sélectionnez un album pour explorer ses photos en vitrine.
                </p>
                <div className="hidden sm:flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => scrollAlbums(-1)}
                    aria-label="Albums précédents"
                    className="w-9 h-9 rounded-full bg-white border border-[#D5C9C1] text-[#592500] hover:bg-[#FBF2ED] flex items-center justify-center shadow-2xs cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">chevron_left</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollAlbums(1)}
                    aria-label="Albums suivants"
                    className="w-9 h-9 rounded-full bg-white border border-[#D5C9C1] text-[#592500] hover:bg-[#FBF2ED] flex items-center justify-center shadow-2xs cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">chevron_right</span>
                  </button>
                </div>
              </div>

              <div
                ref={albumsRef}
                className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 pt-2 px-1"
              >
                {albumGroups.map((album) => (
                  <button
                    key={album.key}
                    type="button"
                    onClick={() => handleFilterChange(album.key)}
                    className="group relative shrink-0 snap-center w-[260px] sm:w-[300px] text-left cursor-pointer focus:outline-none"
                  >
                    {/* Effet pile de cartes arrière */}
                    <div className="absolute inset-x-3 -top-1.5 h-full rounded-2xl bg-[#EFE6E2] border border-[#D5C9C1] rotate-1 group-hover:rotate-2 transition-transform" />

                    {/* Carte principale de l'album */}
                    <div className="relative bg-white rounded-2xl border border-[#E8DDD0] overflow-hidden shadow-sm group-hover:shadow-md transition-all">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF5F0]">
                        <img
                          src={album.cover.img}
                          alt={album.label}
                          loading="lazy"
                          className="w-full h-full object-cover object-[50%_22%] group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                        <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/95 text-[#63240D] flex items-center justify-center shadow-xs">
                          <span className="material-symbols-outlined text-[18px]">
                            {album.icon}
                          </span>
                        </span>

                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-[11px] font-bold">
                          {album.items.length} photo{album.items.length > 1 ? "s" : ""}
                        </span>

                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <h3 className="font-headline-sm text-base font-bold leading-snug">
                            {album.label}
                          </h3>
                          <span className="text-[11px] text-white/85 inline-flex items-center gap-1 mt-0.5">
                            <span>Ouvrir l&apos;album</span>
                            <span className="material-symbols-outlined text-xs">arrow_forward</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Lightbox plein écran avec zoom */}
        <GalleryLightbox
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(idx) => {
            setActiveIndex(idx);
            setLightboxIndex(idx);
          }}
        />
      </main>
      <Footer />
    </>
  );
}
