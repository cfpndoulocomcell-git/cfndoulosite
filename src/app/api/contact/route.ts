import { NextResponse } from "next/server";
import {
  checkRateLimit,
  contactSchema,
  getClientIp,
  getServerSupabaseClient,
  parseSafeJsonBody,
} from "@/lib/security";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit("contact", ip, 5, 10 * 60 * 1000);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Trop de messages envoyés. Veuillez patienter quelques minutes.",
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

  const parsed = contactSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Champs du formulaire invalides.";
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
    const { error } = await supabase.from("contact_messages").insert([
      {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
        is_read: false,
      },
    ]);

    if (error) {
      console.error("[API /contact] Echec insertion base:", error.code || "ERR");
      return NextResponse.json(
        {
          success: false,
          error:
            "Impossible d'envoyer votre message pour le moment. Veuillez réessayer ultérieurement.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, mode: "supabase" }, { status: 201 });
  } catch {
    console.error("[API /contact] Erreur interne inattendue");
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
