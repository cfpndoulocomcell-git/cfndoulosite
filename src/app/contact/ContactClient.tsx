"use client";

import React, { useState } from "react";
import { sendContactMessage } from "@/lib/supabaseClient";
import { SITE_INFO, TUITION_FEES } from "@/lib/siteData";

interface ContactClientProps {
  initialSubject?: string;
}

export default function ContactClient({ initialSubject = "" }: ContactClientProps) {
  const [formSent, setFormSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "Quelles sont les conditions d'admission par filière ?",
      a: "Pour les filières CAP / BEP (Coiffure, Restauration, Habillement, Électricité), le niveau minimum requis est la classe de 4ème (BFEM souhaité). Les filières Attestées et l'Agri-Élevage sont accessibles aux jeunes ayant un niveau inférieur à la 4ème, sans barrière de diplôme.",
    },
    {
      q: "Quels sont les frais de scolarité et existe-t-il des bourses ?",
      a: `Les frais de dossier s'élèvent à ${TUITION_FEES.dossier} et l'inscription annuelle est de ${TUITION_FEES.inscriptionAnnuelle}. Des possibilités de prise en charge existent notamment via le 3FPT et nos partenaires (ONFP, FIT Sénégal, LuxDev).`,
    },
    {
      q: "Quand se déroulent les inscriptions et la rentrée ?",
      a: "Le dépôt des dossiers a lieu de fin septembre à mi-octobre, le test d'entrée fin octobre et la rentrée des classes début novembre pour les nouveaux entrants (début octobre pour les anciens).",
    },
  ];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    try {
      await sendContactMessage({ name, email, subject, message, website });
      setFormSent(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : "Impossible d'envoyer votre message pour le moment. Veuillez réessayer."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <main className="min-h-screen bg-[#F8F3EE]">
      {/* Header Title Section */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-4 sm:pb-6 text-center space-y-2.5 sm:space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF2ED] border border-[#D5C9C1] text-[#592500] text-xs font-bold">
          <span className="material-symbols-outlined text-[15px]">support_agent</span>
          <span>Secrétariat &amp; Orientation</span>
        </span>
        <h1 className="font-display-lg text-[32px] sm:text-4xl md:text-5xl font-extrabold text-[#63240D] leading-[1.12]">
          Contactez-nous
        </h1>
        <p className="text-[13.5px] md:text-base text-[#6B5E57] max-w-xl mx-auto leading-relaxed text-center">
          Nous sommes à votre écoute pour toute question sur les inscriptions, les bourses 3FPT ou les prestations de nos ateliers à Ndoulo.
        </p>
      </section>

      {/* Contact Form & Info Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Contact Form (Left Card) */}
          <div className="lg:col-span-7 bg-[#FAF5F0] rounded-2xl border border-[#E8DDD0] p-5 sm:p-8 shadow-xs">
            <h2 className="font-headline-sm text-lg sm:text-xl font-bold text-[#63240D] mb-4 sm:mb-6">
              Envoyez-nous un message
            </h2>

            {formSent ? (
              <div className="p-6 sm:p-8 text-center bg-white text-[#2C1D18] rounded-xl border border-[#E6D8CA] space-y-3">
                <div className="w-12 h-12 bg-[#63240D] text-white rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="material-symbols-outlined text-2xl">mark_email_read</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#2C1D18]">
                  Message envoyé avec succès !
                </h3>
                <p className="text-xs text-[#6B5E57]">
                  Merci de nous avoir contactés. Notre équipe vous répondra dans les plus brefs délais.
                </p>
                <button
                  onClick={() => setFormSent(false)}
                  className="mt-4 bg-[#63240D] text-white px-6 py-2.5 rounded-full font-semibold text-xs hover:bg-[#4E1C0A] min-touch-target"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                {/* Champ anti-bot invisible (honeypot) */}
                <div className="absolute -left-[9999px] opacity-0 h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Site web</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#2C1D18]" htmlFor="name">
                      Nom complet
                    </label>
                    <input
                      className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 sm:px-3.5 py-3 sm:py-2.5 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500]"
                      id="name"
                      placeholder="Votre nom"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#2C1D18]" htmlFor="email">
                      Adresse Email
                    </label>
                    <input
                      className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 sm:px-3.5 py-3 sm:py-2.5 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500]"
                      id="email"
                      placeholder="votre@email.com"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#2C1D18]" htmlFor="subject">
                    Sujet
                  </label>
                  <input
                    className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 sm:px-3.5 py-3 sm:py-2.5 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500]"
                    id="subject"
                    placeholder="Sujet de votre message"
                    required
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#2C1D18]" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    className="w-full bg-white border border-[#D5C9C1] rounded-lg px-3 sm:px-3.5 py-3 sm:py-2.5 text-xs text-[#2C1D18] focus:outline-none focus:border-[#592500] resize-none"
                    id="message"
                    placeholder="Comment pouvons-nous vous aider ?"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>
                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                    <span className="material-symbols-outlined text-base shrink-0">error</span>
                    <span>{errorMsg}</span>
                  </div>
                )}
                <button
                  disabled={submitting}
                  className="w-full sm:w-auto bg-[#63240D] text-white font-label-md text-xs px-6 py-3 rounded-lg hover:bg-[#4E1C0A] disabled:opacity-60 transition-colors shadow-xs font-semibold flex items-center justify-center gap-2 min-touch-target cursor-pointer"
                  type="submit"
                >
                  <span>{submitting ? "Envoi en cours..." : "Envoyer le message"}</span>
                  <span className="material-symbols-outlined text-sm">
                    {submitting ? "hourglass_top" : "send"}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Stacked Info Cards (Right Column) */}
          <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
            <div className="bg-[#FAF5F0] rounded-2xl border border-[#E8DDD0] p-4 sm:p-6 flex items-start gap-3.5 sm:gap-4 shadow-xs">
              <div className="w-10 h-10 bg-[#63240D] text-white rounded-full flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg">location_on</span>
              </div>
              <div className="space-y-1">
                <h3 className="font-headline-sm text-sm sm:text-base font-bold text-[#2C1D18]">
                  Localisation
                </h3>
                <p className="text-xs text-[#6B5E57] leading-relaxed">
                  {SITE_INFO.address}
                </p>
              </div>
            </div>

            <div className="bg-[#FAF5F0] rounded-2xl border border-[#E8DDD0] p-4 sm:p-6 flex items-start gap-3.5 sm:gap-4 shadow-xs">
              <div className="w-10 h-10 bg-[#63240D] text-white rounded-full flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg">call</span>
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-headline-sm text-sm sm:text-base font-bold text-[#2C1D18]">
                  Téléphone &amp; WhatsApp
                </h3>
                <a
                  href={SITE_INFO.phoneHref}
                  className="text-xs font-bold text-[#592500] hover:underline block"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
                <p className="text-[11px] text-[#6B5E57]">
                  Disponible par appel direct ou via le chat WhatsApp flottant.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF5F0] rounded-2xl border border-[#E8DDD0] p-4 sm:p-6 flex items-start gap-3.5 sm:gap-4 shadow-xs">
              <div className="w-10 h-10 bg-[#63240D] text-white rounded-full flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg">mail</span>
              </div>
              <div className="space-y-1">
                <h3 className="font-headline-sm text-sm sm:text-base font-bold text-[#2C1D18]">
                  Email Officiel
                </h3>
                <a
                  href={SITE_INFO.emailHref}
                  className="text-xs font-bold text-[#592500] hover:underline break-all block"
                >
                  {SITE_INFO.email}
                </a>
                <p className="text-[11px] text-[#6B5E57]">
                  Réponse du lundi au vendredi (08h00 – 17h00)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section "Nous trouver" — Google Maps */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 sm:mb-4">
          <div>
            <h2 className="font-display-lg text-lg sm:text-xl md:text-2xl font-bold text-[#2C1D18]">
              Nous trouver à Ndoulo
            </h2>
            <p className="text-xs text-[#6B5E57]">{SITE_INFO.address}</p>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Ndoulo+Diourbel+Senegal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#63240D] hover:underline inline-flex items-center gap-1 w-fit"
          >
            <span>Ouvrir dans Google Maps</span>
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        </div>

        <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-[#E8DDD0] relative shadow-xs bg-[#F2ECE4]">
          <iframe
            title="Localisation du CFP Ndoulo - Route Diourbel-Touba, Ndoulo"
            src="https://www.google.com/maps?q=Ndoulo,+Diourbel,+Senegal&z=14&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-10 sm:pb-16">
        <div className="text-center mb-6 sm:mb-8 space-y-2">
          <h2 className="font-display-lg text-xl sm:text-2xl md:text-3xl font-bold text-[#63240D]">
            Foire Aux Questions
          </h2>
          <p className="text-xs text-[#6B5E57] max-w-xl mx-auto">
            Trouvez rapidement des réponses aux questions fréquentes sur le CFP Ndoulo.
          </p>
        </div>
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#FAF5F0] border border-[#E8DDD0] rounded-xl overflow-hidden shadow-xs"
            >
              <button
                className="w-full text-left px-4 sm:px-6 py-3.5 sm:py-4 flex justify-between items-center focus:outline-none min-h-[44px] cursor-pointer"
                onClick={() => toggleFaq(idx)}
              >
                <span className="text-xs font-bold text-[#2C1D18] pr-2">
                  {faq.q}
                </span>
                <span className="material-symbols-outlined text-[#63240D] text-sm font-bold shrink-0">
                  {openFaq === idx ? "remove" : "add"}
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-4 sm:px-6 pb-4">
                  <p className="text-xs text-[#6B5E57] border-t border-[#EAE0D5] pt-3 leading-relaxed text-justify-pro">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
