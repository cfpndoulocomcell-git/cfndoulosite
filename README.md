# CFP Ndoulo — Site Vitrine Officiel

Portail web public et vitrine de présentation pour le **Centre de Formation Professionnelle de Ndoulo**.

## 🚀 Démarrage rapide

```bash
# 1. Installation des dépendances
npm install

# 2. Démarrage du serveur local (Port 3000)
npm run dev
```

Rendez-vous sur [http://localhost:3000](http://localhost:3000).

## 📄 Pages Incluses
- **Accueil (`/`)** : Hero banner avec photos réelles, ticker partenaires, réalisations apprenants, carrousel infini de témoignages avec pause au survol.
- **Formations (`/formations`)** : Présentation des 5 filières et des perspectives.
- **À Propos (`/a-propos`)** : Histoire, missions, valeurs.
- **Admission (`/admission`)** & **Inscription (`/inscription`)** : Candidatures et formulaires.
- **Galerie (`/galerie`)** & **Boutique (`/boutique`)** : Visuels et produits du centre.
- **Contact (`/contact`)** : Informations pratiques et FAQ.

## 🔗 Connexion avec le Gestionnaire
Le bouton **« Espace Gestion »** dans l'en-tête renvoie directement vers l'application interne (par défaut `http://localhost:3001`), configurable dans `.env.local` via `NEXT_PUBLIC_GESTION_URL`.
