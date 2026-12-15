# Audit de Sécurité et Plan de Durcissement — CFP Ndoulo (Site Vitrine)

Ce document récapitule l'audit de sécurité applicative (AppSec) effectué sur le site vitrine du **CFP Ndoulo**, les correctifs appliqués dans le code source ainsi que les actions manuelles à exécuter dans les tableaux de bord Supabase et d'hébergement.

---

## 1. Failles identifiées et correctifs appliqués

### 🔴 Critique
1. **Validation serveur, anti-spam & rate limiting sur les formulaires publics (`/inscription`, `/contact`)**
   - *Constat initial* : Les formulaires appelaient directement le SDK Supabase depuis le navigateur sans validation serveur, sans limite de débit ni protection anti-bot.
   - *Correctifs appliqués* :
     - Création de `src/lib/security.ts` avec validation stricte **Zod** (`inscriptionSchema`, `contactSchema`), liste blanche des filières officielles (`ACTIVE_FILIERES` et `PERSPECTIVE_FILIERES`), normalisation des numéros de téléphone et emails, et limitation de taille des requêtes JSON (`16 Ko` max).
     - Création des routes API serveur `POST /api/inscription` (`src/app/api/inscription/route.ts`) et `POST /api/contact` (`src/app/api/contact/route.ts`).
     - Ajout d'un *rate limiter* par IP (`5` requêtes par fenêtre de `10 minutes`, réponse HTTP `429` avec `Retry-After`) et d'un champ *honeypot* invisible (`website`) sur les formulaires.
     - Nettoyage strict des caractères de contrôle et sauts de ligne (`\r`, `\n`) via `sanitizeSingleLine` pour bloquer toute injection d'en-têtes email.

2. **Vulnérabilité critique dans `next` (`16.3.3`)**
   - *Constat initial* : `npm audit --omit=dev` remontait `next` vulnérable (`GHSA-vcvr-r3jv-pc5j` et avis associés).
   - *Correctif appliqué* : Mise à jour vers `next@16.5.1` (`0` vulnérabilité détectée par `npm audit`).

### 🟠 Élevé
3. **Absence d'en-têtes de sécurité HTTP**
   - *Correctif appliqué* dans `next.config.ts` (`poweredByHeader: false` + `headers()`) :
     - `Content-Security-Policy` (restrictive : `'self'`, Google Fonts, Cloudinary, Google Maps iframe, `frame-ancestors 'none'`, `object-src 'none'`, `upgrade-insecure-requests` en production).
     - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
     - `X-Frame-Options: DENY`.
     - `X-Content-Type-Options: nosniff`.
     - `Referrer-Policy: strict-origin-when-cross-origin`.
     - `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`.

4. **Vulnérabilités élevées `sharp` & `source-map-js`**
   - *Correctif appliqué* : Résolues via `npm audit fix` (`0` vulnérabilité restante).

5. **Stockage de données personnelles (PII) en clair dans `localStorage`**
   - *Constat initial* : Le fallback `localStorage` stockait les données candidats et messages sur le navigateur client.
   - *Correctif appliqué* : Suppression du stockage `localStorage` dans `src/lib/supabaseClient.ts` ; tous les envois passent désormais exclusivement par les routes API serveur.

### 🟡 Moyen
6. **Masquage des erreurs techniques & gestion d'échec UI**
   - *Correctif appliqué* : Suppression des logs d'erreurs brutes Supabase côté client, journalisation serveur minimaliste (code erreur uniquement sans PII) et affichage de messages génériques propres à l'utilisateur dans `InscriptionClient.tsx` et `ContactClient.tsx`.

7. **Exclusion des sauvegardes et journaux dans `.gitignore`**
   - *Correctif appliqué* : Ajout de `*.sql`, `*.sqlite`, `*.db`, `*.zip`, `*.tar.gz`, `*.bak`, `*.log` dans `.gitignore`.

---

## 2. Actions manuelles obligatoires (Supabase & Hébergeur)

### A. Activation stricte du Row Level Security (RLS) dans Supabase
Exécutez ce script SQL dans **Supabase Dashboard → SQL Editor** afin de garantir qu'aucun utilisateur anonyme ne puisse lire, modifier ou supprimer les données des candidats ou messages :

```sql
-- 1. Activer RLS sur les deux tables
ALTER TABLE public.online_admissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- 2. Supprimer d'éventuelles politiques trop permissives existantes
DROP POLICY IF EXISTS "Allow public read" ON public.online_admissions;
DROP POLICY IF EXISTS "Allow public read" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow anon insert online_admissions" ON public.online_admissions;
DROP POLICY IF EXISTS "Allow anon insert contact_messages" ON public.contact_messages;

-- 3. Autoriser uniquement l'INSERT contrôlé pour le rôle anon
CREATE POLICY "Allow anon insert online_admissions"
ON public.online_admissions
FOR INSERT
TO anon
WITH CHECK (
  statut = 'En attente'
  AND char_length(prenom) BETWEEN 2 AND 80
  AND char_length(nom) BETWEEN 2 AND 80
  AND char_length(telephone) BETWEEN 6 AND 30
);

CREATE POLICY "Allow anon insert contact_messages"
ON public.contact_messages
FOR INSERT
TO anon
WITH CHECK (
  is_read = false
  AND char_length(name) BETWEEN 2 AND 100
  AND char_length(email) BETWEEN 5 AND 150
  AND char_length(subject) BETWEEN 2 AND 160
  AND char_length(message) BETWEEN 5 AND 3000
);

-- Note : Aucune politique SELECT, UPDATE ou DELETE n'est accordée à `anon`.
-- Seuls les utilisateurs authentifiés autorisés (rôle Admin/Secrétariat) peuvent lire ces tables.
```

### B. Variables d'environnement côté serveur (Hébergeur)
Dans les paramètres de votre hébergeur (Vercel / Netlify / VPS), privilégiez des variables **non préfixées par `NEXT_PUBLIC_`** afin qu'elles ne soient jamais incluses dans le bundle client :
- `SUPABASE_URL=https://votre-projet.supabase.co`
- `SUPABASE_ANON_KEY=...` (ou effectuer une rotation de clé dans Supabase si une ancienne clé a déjà été exposée)
- `NEXT_PUBLIC_GESTION_URL=https://votre-domaine-gestion`

### C. Recommandations complémentaires en production
- **CAPTCHA anti-bot avancé** : Si le trafic automatisé augmente, activer **Cloudflare Turnstile** sur les formulaires `/inscription` et `/contact` et vérifier le jeton côté serveur dans `/api/inscription` et `/api/contact`.
- **Rate limiting distribué** : Le *rate limiter* actuel protège efficacement une instance Node.js unique. En cas de déploiement serverless multi-régions, connecter un store distribué (ex. Upstash Redis) dans `src/lib/security.ts`.
