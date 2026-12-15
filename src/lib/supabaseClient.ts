export interface AdmissionPayload {
  prenom: string;
  nom: string;
  date_naissance?: string;
  lieu_naissance?: string;
  niveau?: string;
  diplomes?: string;
  tel: string;
  adresse?: string;
  nom_tuteur?: string;
  tel_tuteur?: string;
  filiere: string;
  website?: string;
}

export interface ContactMessagePayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

/**
 * Envoie une candidature d'admission via l'endpoint serveur sécurisé /api/inscription
 * (validation Zod, protection anti-bot et limitation de débit).
 */
export async function sendOnlineAdmission(payload: AdmissionPayload) {
  const response = await fetch("/api/inscription", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prenom: payload.prenom,
      nom: payload.nom,
      date_naissance: payload.date_naissance || "",
      lieu_naissance: payload.lieu_naissance || "",
      niveau: payload.niveau || "",
      diplomes: payload.diplomes || "",
      tel: payload.tel,
      adresse: payload.adresse || "",
      nom_tuteur: payload.nom_tuteur || "",
      tel_tuteur: payload.tel_tuteur || "",
      filiere: payload.filiere,
      website: payload.website || "",
    }),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.success) {
    throw new Error(
      result?.error ||
        "Une erreur est survenue lors de l'enregistrement de votre pré-inscription."
    );
  }

  return result;
}

/**
 * Envoie un message de contact via l'endpoint serveur sécurisé /api/contact
 * (validation Zod, protection CRLF, anti-bot et limitation de débit).
 */
export async function sendContactMessage(payload: ContactMessagePayload) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      website: payload.website || "",
    }),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.success) {
    throw new Error(
      result?.error ||
        "Impossible d'envoyer votre message pour le moment. Veuillez réessayer."
    );
  }

  return result;
}
