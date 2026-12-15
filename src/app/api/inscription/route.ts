import { NextResponse } from "next/server";
import {
  checkRateLimit,
  getClientIp,
  getServerSupabaseClient,
  inscriptionSchema,
  parseSafeJsonBody,
} from "@/lib/security";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit("inscription", ip, 5, 10 * 60 * 1000);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Trop de tentatives. Veuillez patienter quelques minutes avant de réessayer.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const bodyResult = await parseSafeJsonBody(request);
  if (!bodyResult.ok) {
    return NextResponse.json(
      { success: false, error: bodyResult.message },
      { status: bodyResult.status }
    );
  }

  const parsed = inscriptionSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Données du formulaire invalides.";
    return NextResponse.json(
      { success: false, error: firstIssue },
      { status: 400 }
    );
  }

  // Protection anti-bot (honeypot) : réponse neutre sans insertion
  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json({ success: true, mode: "accepted" }, { status: 200 });
  }

  const supabase = getServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ success: true, mode: "offline" }, { status: 200 });
  }

  try {
    const { error } = await supabase.from("online_admissions").insert([
      {
        prenom: parsed.data.prenom,
        nom: parsed.data.nom,
        date_naissance: parsed.data.date_naissance || null,
        lieu_naissance: parsed.data.lieu_naissance || null,
        niveau_etudes: parsed.data.niveau || null,
        diplomes: parsed.data.diplomes || null,
        telephone: parsed.data.tel,
        adresse: parsed.data.adresse || null,
        nom_tuteur: parsed.data.nom_tuteur || null,
        telephone_tuteur: parsed.data.tel_tuteur || null,
        filiere: parsed.data.filiere,
        statut: "En attente",
      },
    ]);

    if (error) {
      console.error("[API /inscription] Echec insertion base:", error.code || "ERR");
      return NextResponse.json(
        {
          success: false,
          error:
            "Impossible d'enregistrer votre pré-inscription pour le moment. Veuillez réessayer ou contacter le secrétariat.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, mode: "supabase" }, { status: 201 });
  } catch {
    console.error("[API /inscription] Erreur interne inattendue");
    return NextResponse.json(
      {
        success: false,
        error:
          "Une erreur technique est survenue. Veuillez réessayer ultérieurement.",
      },
      { status: 500 }
    );
  }
}
