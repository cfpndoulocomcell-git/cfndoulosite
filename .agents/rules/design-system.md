# Design System Officiel — CFP Ndoulo

Ce document contient la charte graphique et le design système officiel du projet CFP WEBSITE. **Toutes les pages actuelles et futures doivent se conformer scrupuleusement à ces directives.**

---

## 1. 🔤 Typographie & Polices

* **Plus Jakarta Sans** (`var(--font-plus-jakarta-sans)`) : Titres principaux (`h1`, `h2`), cartes d'en-tête, sections héro et bannières.
* **Inter** (`var(--font-inter)`) : Corps de texte, paragraphes, formulaires, menus, sous-titres et boutons.
* **Material Symbols Outlined** (Google Icons) : Icônes vectorielles standardisées (`schedule`, `qr_code_scanner`, `school`, `task_alt`, `calendar_today`, `groups`, `event_note`, etc.).

### Échelle des Tailles
* **Grand Titre Display (Desktop)** : `48px` (`text-display-lg`), font-weight `800`, line-height `1.15`.
* **Grand Titre Display (Mobile)** : `32px` (`text-display-lg-mobile`), font-weight `700`, line-height `1.2`.
* **Titre Moyen (Headline Medium)** : `32px` (`text-headline-md`), font-weight `700`.
* **Titre Petit (Headline Small)** : `22px` (`text-headline-sm`), font-weight `700`.
* **Titres de Section / Cartes** : `text-xl` (20px), `text-lg` (18px), `text-base` (16px), font-extrabold.
* **Body Large** : `17px` (`text-body-lg`), line-height `1.6`.
* **Body Medium / Standard** : `15px` (`text-body-md`), `14px` (`text-sm`).
* **Labels / Badges** : `12px` (`text-xs`), `11px`, `10px` (`uppercase tracking-wider font-extrabold`).

---

## 2. 🎨 Palette de Couleurs

### 🟤 Couleurs Institutionnelles (Brand Primary)
* **Marron Chocolat Principal** : `#592500` / `#63240D` (Titres majeurs, état actif, marque).
* **Marron Reste / Survol** : `#6C2F00` / `#4E1C0A` (Boutons au survol, état sélectionné des listes et menus).
* **Marron Cuir / Terre de Sienne** : `#8B4513` (Boutons secondaires d'action, scanners QR).

### 📜 Surfaces & Couleurs de Fond
* **Fond Principal Chaud** : `#FFF8F5` / `#F8F3EE` (Arrière-plan global des pages et dashboards).
* **Surface Douce Conteneur** : `#FBF2ED` / `#FAF5F0` (Bannières d'en-tête, cartes contextuelles).
* **Surface de Survol / Arrière-plan d'icônes** : `#F5ECE7` / `#F4ECE8` (Pills, boutons d'icônes).
* **Blanc Pur** : `#FFFFFF` (Cartes de statistiques, modales, popovers, conteneurs de tableau).

### ✏️ Bordures & Contours
* **Bordures Douces** : `#E8DFD9` / `#EFE6E2` (Séparateurs de listes, contours de cartes).
* **Bordures Finement Dessinées (1px)** : `#D5C9C1` (Contours de formulaires, boutons radio et sélecteurs sans gros cerclage).

### 🟢 🟠 🔴 Statuts & Badges
* **Émargé / Présent / Validé** : Vert `#15803D` / `#166534` (Sur fond `#DCFCE7` / `#F0FDF4`).
* **En attente / Retard / En cours** : Orange / Amber `#D97706` / `#914100` (Sur fond `#FEF3C7` / `#FFDBC9`).
* **Non émargé / Absent / Échec** : Rouge `#BA1A1A` / `#93000A` (Sur fond `#FFDAD6` / `#FEE2E2`).

---

## 3. 🔘 Style des Boutons

* **Bouton Action Principale** :
  * Class : `bg-[#6C2F00]` ou `bg-[#8B4513] text-white font-semibold text-xs rounded-xl shadow-xs hover:bg-[#522300] active:scale-95 transition-all`.
* **Bouton Action Secondaire** :
  * Class : `bg-[#E6E2DD]` ou `bg-[#FBF2ED] text-[#6C2F00] font-semibold text-xs rounded-xl hover:bg-[#E9E1DC] transition-colors`.
* **Boutons Radio & Filtres en Gélule (Pills)** :
  * Class : `border border-[#D5C9C1] rounded-full px-3.5 py-2 text-xs`.
  * Sélectionné : `bg-[#FBF2ED] border-[#592500] text-[#592500] font-bold`.
* **Boutons d'Icônes** :
  * Class : `w-8 h-8 rounded-xl bg-[#F5ECE7] text-[#6C2F00] flex items-center justify-center hover:bg-[#F4ECE8] transition-colors`.

---

## 4. 📋 Formulaires, Sélecteurs & Popovers

* **Champs Formulaires & Sélecteurs (`select`, `input`)** :
  * Bordure fine 1px sans gros ring bleu : `border border-[#D5C9C1] rounded-full px-3.5 py-2 text-xs focus:outline-none focus:border-[#592500] transition-colors`.
* **Sélecteur de Date Calendrier Sur-Mesure** :
  * Modale `bg-white rounded-2xl border border-[#E8DFD9] shadow-xl p-3.5 w-64`.
  * Navigation mois/année en marron `#6C2F00`.
  * Jours abrégés en français (`Lu`, `Ma`, `Me`, `Je`, `Ve`, `Sa`, `Di`).
  * Jour sélectionné en cercle gélule : `w-7 h-7 rounded-full bg-[#6C2F00] text-white shadow-2xs`.
* **Menus Déroulants Personnalisés (`CustomDropdown`)** :
  * Menu flottant `bg-white rounded-xl shadow-xl border border-[#E9E1DC] z-[100]`.
  * Option sélectionnée : `bg-[#6C2F00] text-white font-bold` avec coche `check`.

---

## 5. ✨ Animations & Micro-interactions

* **Bandeau Défilant (Ticker)** : `animation: ticker 35s linear infinite`.
* **Apparition Fondu / Zoom In** : `animate-in fade-in zoom-in-95 duration-150`.
* **Indicateur Pulsant (Status Pulse)** : `animate-pulse`.
* **Effet Verre Dépoli (Glassmorphism)** : `backdrop-blur-md bg-[#FFF8F5]/90` pour les barres d'en-tête collantes (`sticky top-0`).

---

## 6. 🔝 Barre d'En-tête Standardisée (TrainerHeader)

**RÈGLE STRICTE SUR TOUTES LES PAGES ACTUELLES ET FUTURES DU TABLEAU DE BORD FORMATEUR :**
Toutes les pages de l'espace formateur (`/dashboard/*`) doivent utiliser IMPÉRATIVEMENT le composant d'en-tête unique `<TrainerHeader />` ([`src/components/TrainerHeader.tsx`](file:///c:/Users/HP/Desktop/CFP%20WEBSITE/src/components/TrainerHeader.tsx)).

### Structure & Rendu Obligatoire :
1. **Hauteur & Style** : `h-16 bg-[#FFF8F5]/90 backdrop-blur-md sticky top-0 z-30 border-b border-[#E8DFD9] flex justify-between items-center px-5 sm:px-6`.
2. **Partie Gauche (Titre & Sous-titre)** :
   - Bouton Menu Hamburger mobile (`md:hidden`).
   - Titre de la page (`font-extrabold text-[#592500]`).
   - Sous-titre institutionnel (`Centre de Formation Professionnelle Ndoulo` en `text-[11px] text-[#665348] font-medium`).
3. **Partie Droite (Recherche, Notifications & Profil)** :
   - Pilule de recherche avec loupe (`border border-[#D5C9C1] rounded-full text-xs w-44 sm:w-56 md:w-64 lg:w-72`).
   - Bouton de notification avec puce rouge (`#BA1A1A`).
   - Séparateur vertical `border-l border-[#E8DFD9]`.
   - Menu profil formateur `<UserProfileMenu />`.

---

## 7. 🏷️ Carte Bannière Héro Sub-Header Standardisée (PageHeroBanner)

**RÈGLE STRICTE POUR TOUTES LES SECTIONS SITUÉES JUSTE APRÈS L'EN-TÊTE :**
Toutes les pages actuelles et futures (`/dashboard/*`, Cahier de Texte, Pointer ma Présence, Messagerie, Documents, Appel, etc.) doivent IMPÉRATIVEMENT intégrer la carte bannière héro sous l'en-tête via le composant unique `<PageHeroBanner />` ([`src/components/PageHeroBanner.tsx`](file:///c:/Users/HP/Desktop/CFP%20WEBSITE/src/components/PageHeroBanner.tsx)).

### Structure & Style de la Bannière Héro :
1. **Conteneur Carte** :
   - `relative overflow-hidden rounded-2xl bg-[#FBF2ED] border border-[#E9E1DC] p-5 sm:p-6 shadow-2xs`.
   - Effet de halo chaud discret en arrière-plan : `<div className="absolute -right-12 -top-12 w-64 h-64 bg-[#FFDBC9]/30 rounded-full blur-3xl" />`.
2. **Colonne Gauche (Informations)** :
   - **Gélule d'En-tête (Top Badge/Pill)** : `inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6E2DD] text-[#592500] text-xs font-bold` avec icône Google Material Symbol (`text-[16px]`).
   - **Titre Principal (`h1`)** : `text-xl sm:text-2xl font-extrabold text-[#592500] tracking-tight leading-tight`.
   - **Sous-titre Descriptif (`p`)** : `text-xs text-[#665348] leading-normal mt-1`.
3. **Colonne Droite (Boutons d'Action en Gélule / Statut)** :
   - **Bouton Gélule Secondaire (Blanc)** : `flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white text-[#1E1B18] font-bold text-xs hover:bg-[#F5ECE7] border border-[#D5C9C1] shadow-2xs transition-colors cursor-pointer`.
   - **Bouton Gélule Principal (Marron)** : `flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#6C2F00] text-white font-bold text-xs hover:bg-[#522300] transition-colors shadow-md active:scale-95 cursor-pointer`.

---

## 8. 🎓 Filières Officielles & Stratégie de Données Mocks

**RÈGLE STRICTE SUR L'ENSEMBLE DU SITE (PAGES PUBLIQUES & DASHBOARDS) :**
Les **5 filières officielles** du Centre de Formation Professionnelle Ndoulo sont exclusivement :
1. **Couture**
2. **Coiffure**
3. **Restauration**
4. **Électricien**
5. **Agri-élevage**

*Aucune autre filière ne doit être ajoutée ou affichée.*

### Méthodologie des Données Mocks & Rôles :
* **Utilisation de Données Mocks Prévue** : En phase préparatoire avant le développement Full-Stack final, le site fonctionne avec des jeux de données fictifs (mock data).
* **Rôles Système Standardisés** :
  - **Formateur** : Mme Diop (Électricien) / Mme Thioune (Communication)
  - **Direction des Études** : Direction Études
  - **Surveillant Général** : Mme Touré
  - **Administrateur** : M. Diongue
  - **Apprenants / Élèves** (ex: *Modou Fall, Fatou Binetou Sarr, Ousmane Cissé, Aminata Touré, Cheikh Tidiane Diop*)
* **Synchronisation à Temps Réel des Mocks** : Préparation des structures de données pour permettre la synchronisation temps réel entre ces rôles.
* **Consigne de Découpage** : Ne pas développer spontanément les autres tableaux de bord de rôles (Direction, Surveillant, Admin) à l'avance ; leur développement se fait uniquement étape par étape selon les instructions explicites de l'utilisateur.



