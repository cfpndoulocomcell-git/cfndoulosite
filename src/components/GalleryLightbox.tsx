"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

export interface GalleryItem {
  id: number;
  category: string;
  categoryLabel: string;
  title: string;
  img: string;
}

interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export default function GalleryLightbox({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{
    x: number;
    y: number;
    panX: number;
    panY: number;
    moved: boolean;
  } | null>(null);
  const touchSwipeRef = useRef<{ startX: number; startY: number } | null>(null);

  const isOpen =
    currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const item = isOpen ? items[currentIndex] : null;

  const resetZoom = useCallback(() => {
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
  }, []);

  const close = useCallback(() => {
    resetZoom();
    onClose();
  }, [onClose, resetZoom]);

  const prev = useCallback(() => {
    if (currentIndex === null || items.length === 0) return;
    resetZoom();
    onNavigate(currentIndex === 0 ? items.length - 1 : currentIndex - 1);
  }, [currentIndex, items.length, onNavigate, resetZoom]);

  const next = useCallback(() => {
    if (currentIndex === null || items.length === 0) return;
    resetZoom();
    onNavigate(currentIndex === items.length - 1 ? 0 : currentIndex + 1);
  }, [currentIndex, items.length, onNavigate, resetZoom]);

  const toggleZoom = useCallback(() => {
    setZoomed((z) => {
      if (z) {
        setPan({ x: 0, y: 0 });
      }
      return !z;
    });
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    },
    [isOpen, close, prev, next]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomed) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        panX: pan.x,
        panY: pan.y,
        moved: false,
      };
    } else {
      touchSwipeRef.current = { startX: e.clientX, startY: e.clientY };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!zoomed || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStartRef.current.moved = true;
    }
    const maxOffset = 180;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragStartRef.current.panX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragStartRef.current.panY + dy)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomed && dragStartRef.current) {
      const moved = dragStartRef.current.moved;
      dragStartRef.current = null;
      setIsDragging(false);
      if (!moved) {
        toggleZoom();
      }
      return;
    }

    if (!zoomed && touchSwipeRef.current) {
      const dx = e.clientX - touchSwipeRef.current.startX;
      const dy = e.clientY - touchSwipeRef.current.startY;
      touchSwipeRef.current = null;

      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (dx < 0) next();
        else prev();
      } else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
        toggleZoom();
      }
    }
  };

  if (!isOpen || !item || currentIndex === null) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#2C1D18]/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Agrandissement de la photo"
      onClick={close}
    >
      {/* Barre supérieure mobile-first : compteur + fermer */}
      <div
        className="w-full max-w-[960px] flex items-center justify-between px-1 pb-2 sm:pb-3 z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-semibold">
          {currentIndex + 1} / {items.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleZoom}
            className="h-11 px-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer"
            aria-label={zoomed ? "Dézoomer" : "Zoomer"}
          >
            <span className="material-symbols-outlined text-lg">
              {zoomed ? "zoom_out" : "zoom_in"}
            </span>
            <span className="hidden sm:inline">
              {zoomed ? "Dézoomer" : "Zoomer"}
            </span>
          </button>
          <button
            type="button"
            onClick={close}
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shadow-lg cursor-pointer"
            aria-label="Fermer"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>
      </div>

      {/* Boutons Précédent / Suivant */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white items-center justify-center transition-colors shadow-lg cursor-pointer"
        aria-label="Image précédente"
      >
        <span className="material-symbols-outlined text-2xl">chevron_left</span>
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white items-center justify-center transition-colors shadow-lg cursor-pointer"
        aria-label="Image suivante"
      >
        <span className="material-symbols-outlined text-2xl">chevron_right</span>
      </button>

      {/* Conteneur Image avec Zoom + Drag + Swipe */}
      <div
        className="relative w-full max-w-[94vw] sm:max-w-[840px] max-h-[58vh] sm:max-h-[68vh] flex items-center justify-center overflow-hidden rounded-2xl touch-none"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div
          className={`relative ease-out ${
            isDragging ? "transition-none" : "transition-transform duration-300"
          } ${
            zoomed
              ? isDragging
                ? "cursor-grabbing"
                : "cursor-grab"
              : "cursor-zoom-in"
          }`}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomed ? 2.15 : 1})`,
            transformOrigin: "center center",
          }}
        >
          <img
            src={item.img}
            alt={item.title}
            className="max-h-[58vh] sm:max-h-[68vh] w-auto object-contain rounded-xl shadow-2xl select-none"
            draggable={false}
          />
        </div>

        {/* Badge d'aide zoom */}
        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white px-3 py-1 rounded-full text-[11px] font-semibold pointer-events-none flex items-center gap-1.5 shadow-md">
          <span className="material-symbols-outlined text-sm">
            {zoomed ? "pan_tool" : "zoom_in"}
          </span>
          <span>
            {zoomed
              ? "Glisser pour explorer • Toucher pour dézoomer"
              : "Toucher pour zoomer"}
          </span>
        </div>
      </div>

      {/* Contrôles tactiles mobiles Précédent / Suivant + Légende */}
      <div
        className="mt-3 sm:mt-5 w-full max-w-lg px-2 text-center space-y-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex sm:hidden items-center justify-center gap-3 pb-1">
          <button
            type="button"
            onClick={prev}
            className="h-10 px-4 rounded-full bg-white/10 active:bg-white/25 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
            aria-label="Image précédente"
          >
            <span className="material-symbols-outlined text-lg">chevron_left</span>
            <span>Précédente</span>
          </button>
          <button
            type="button"
            onClick={next}
            className="h-10 px-4 rounded-full bg-white/10 active:bg-white/25 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
            aria-label="Image suivante"
          >
            <span>Suivante</span>
            <span className="material-symbols-outlined text-lg">chevron_right</span>
          </button>
        </div>

        <div className="inline-block px-3 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold tracking-wider uppercase">
          {item.categoryLabel}
        </div>
        <h3 className="text-white text-sm sm:text-base font-bold leading-snug">
          {item.title}
        </h3>

        {/* Miniatures rapides */}
        {items.length > 1 && (
          <div className="pt-2 flex items-center justify-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
            {items.map((thumb, idx) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => {
                  resetZoom();
                  onNavigate(idx);
                }}
                aria-label={`Afficher ${thumb.title}`}
                className={`relative w-11 h-8 sm:w-14 sm:h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  idx === currentIndex
                    ? "border-white scale-105 opacity-100 shadow-md"
                    : "border-transparent opacity-50 hover:opacity-85"
                }`}
              >
                <img
                  src={thumb.img}
                  alt={thumb.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
