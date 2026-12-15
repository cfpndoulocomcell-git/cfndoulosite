import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { ACTIVE_FILIERES, PERSPECTIVE_FILIERES } from "@/lib/siteData";

/**
 * Supprime les retours à la ligne (\r, \n) et caractères de contrôle
 * pour prévenir l'injection d'en-têtes email / logs.
 */
export function sanitizeSingleLine(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Nettoie un texte multi-lignes en conservant les sauts de ligne légitimes
 * tout en supprimant les octets nuls et caractères de contrôle dangereux.
 */
export function sanitizeMultiLine(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

const ALLOWED_FILIERES = new Set<string>([
  ...ACTIVE_FILIERES.map((f) => f.formOptionValue),
  ...ACTIVE_FILIERES.map((f) => f.officialLabel),
  ...PERSPECTIVE_FILIERES.map((p) => `Intérêt (À venir) : ${p.name}`),
]);

const phoneRegex = /^[+0-9\s().-]{6,30}$/;

export const inscriptionSchema = z.object({
  prenom: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(z.string().min(2, "Prénom invalide.").max(80, "Prénom trop long.")),
  nom: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(z.string().min(2, "Nom invalide.").max(80, "Nom trop long.")),
  date_naissance: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .max(20)
        .regex(/^(\d{4}-\d{2}-\d{2})?$/, "Format de date invalide.")
    ),
  lieu_naissance: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeSingleLine)
    .pipe(z.string().max(120, "Lieu de naissance trop long.")),
  niveau: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeSingleLine)
    .pipe(z.string().max(100, "Niveau scolaire trop long.")),
  diplomes: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeSingleLine)
    .pipe(z.string().max(120, "Champ diplôme trop long.")),
  tel: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(6, "Numéro de téléphone invalide.")
        .max(30, "Numéro de téléphone trop long.")
        .regex(phoneRegex, "Format de téléphone invalide.")
    ),
  adresse: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeSingleLine)
    .pipe(z.string().max(200, "Adresse trop longue.")),
  nom_tuteur: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeSingleLine)
    .pipe(z.string().max(120, "Nom du tuteur trop long.")),
  tel_tuteur: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .max(30)
        .regex(/^([+0-9\s().-]{6,30})?$/, "Téléphone du tuteur invalide.")
    ),
  filiere: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2)
        .max(120)
        .refine((val) => ALLOWED_FILIERES.has(val), {
          message: "Filière non reconnue.",
        })
    ),
  website: z.string().optional().default(""),
});

export const contactSchema = z.object({
  name: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(z.string().min(2, "Nom invalide.").max(100, "Nom trop long.")),
  email: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .email("Adresse email invalide.")
        .max(150, "Adresse email trop longue.")
    ),
  subject: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(z.string().min(2, "Sujet invalide.").max(160, "Sujet trop long.")),
  message: z
    .string()
    .transform(sanitizeMultiLine)
    .pipe(
      z
        .string()
        .min(5, "Message trop court (5 caractères minimum).")
        .max(3000, "Message trop long (3000 caractères maximum).")
    ),
  website: z.string().optional().default(""),
});

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();
const MAX_STORE_ENTRIES = 2000;

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim().slice(0, 64);
  return "unknown";
}

export function checkRateLimit(
  bucket: string,
  ip: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();

  if (rateLimitStore.size > MAX_STORE_ENTRIES) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const key = `${bucket}:${ip}`;
  const existing = rateLimitStore.get(key);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export async function parseSafeJsonBody(
  request: Request,
  maxBytes = 16_384
): Promise<{ ok: true; data: unknown } | { ok: false; status: number; message: string }> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return { ok: false, status: 415, message: "Format de requête non supporté." };
  }

  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > maxBytes) {
      return { ok: false, status: 413, message: "Charge utile trop volumineuse." };
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, status: 400, message: "Données JSON invalides." };
    }
    return { ok: true, data: parsed };
  } catch {
    return { ok: false, status: 400, message: "Corps JSON invalide." };
  }
}

export function getServerSupabaseClient() {
  const url =
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const key =
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";

  if (
    typeof url !== "string" ||
    !url.startsWith("https://") ||
    url.includes("votre-projet") ||
    typeof key !== "string" ||
    key.length <= 20
  ) {
    return null;
  }

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
