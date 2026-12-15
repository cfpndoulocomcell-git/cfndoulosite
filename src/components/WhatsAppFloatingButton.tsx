"use client";

import React from "react";

export default function WhatsAppFloatingButton() {
  return (
    <a
      href="https://wa.me/221766352121?text=Bonjour%20CFP%20Ndoulo%2C%20je%20souhaite%20avoir%20des%20informations."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter le CFP Ndoulo sur WhatsApp (+221 76 635 21 21)"
      id="whatsapp-floating-btn"
      className="no-print fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 group flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white w-12 h-12 sm:w-auto sm:h-auto sm:pl-3.5 sm:pr-4 sm:py-3 rounded-full shadow-lg border-2 border-white transition-all hover:scale-105 active:scale-95 min-touch-target"
    >
      <svg
        className="w-5 h-5 fill-current shrink-0"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.703-.641-3-1.297-4.953-4.313-5.109-4.516-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.656 2.047 1.141 1.016 2.094 1.328 2.391 1.484.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
      </svg>
      <span className="text-xs font-bold tracking-tight hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
