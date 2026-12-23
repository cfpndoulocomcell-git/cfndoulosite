export const SITE_INFO = {
  name: "CFP Ndoulo",
  fullName: "Centre de Formation Professionnelle de Ndoulo",
  logoUrl: "https://res.cloudinary.com/rxgwklvv/image/upload/v1797117356/PROFIL_TIKTOK.png",
  creationYear: "2011",
  decree: "Arrêté n° 17499 du 05/11/2013",
  ministry: "Ministère de l'Emploi, de la Formation Professionnelle et Technique (MEFPT)",
  ministryShort: "MEFPT",
  address: "Route Diourbel-Touba, face à la Brigade de Gendarmerie – Ndoulo",
  addressShort: "Route Diourbel-Touba, Ndoulo",
  phoneDisplay: "+221 76 635 21 21",
  phoneHref: "tel:+221766352121",
  whatsappNumber: "221766352121",
  whatsappBaseUrl: "https://wa.me/221766352121",
  tiktokUrl: "https://www.tiktok.com/@cfp_ndoulo?_r=1&_t=ZS-9C7e0CRWQEO",
  email: "cfpndoulo@gmail.com",
  emailHref: "mailto:cfpndoulo@gmail.com",
  mefptPortalUrl: "https://smart-ejokkoo.sec.gouv.sn/portail/",
  mefptPortalName: "Smart E-Jokkoo",
  pdfFichePath: "/docs/fiche-renseignements-cfp-ndoulo.pdf",
  copyrightYear: "2026",
} as const;

export interface PartnerItem {
  name: string;
  fullName: string;
  role: string;
  description: string;
  icon: string;
}

export const OFFICIAL_PARTNERS: PartnerItem[] = [
  {
    name: "3FPT",
    fullName: "Fonds de Financement de la Formation Professionnelle et Technique",
    role: "Financement & Bourses",
    description: "Appui financier, prise en charge et bourses de formation pour les apprenants.",
    icon: "account_balance_wallet",
  },
  {
    name: "ONFP",
    fullName: "Office National de Formation Professionnelle",
    role: "Appui Technique & Certification",
    description: "Renforcement des capacités techniques, équipements et référentiels métiers.",
    icon: "workspace_premium",
  },
  {
    name: "FIT Sénégal",
    fullName: "Programme Formation, Insertion & Emploi",
    role: "Insertion Professionnelle",
    description: "Accompagnement vers l'emploi salarié et l'entrepreneuriat des jeunes.",
    icon: "trending_up",
  },
  {
    name: "PF2E",
    fullName: "Programme de Formation École-Entreprise",
    role: "Formation Duale",
    description: "Apprentissage de type dual associant formation en centre et immersion en entreprise.",
    icon: "business_center",
  },
  {
    name: "LuxDev",
    fullName: "Agence Luxembourgeoise pour la Coopération au Développement",
    role: "Coopération & Équipement",
    description: "Modernisation des plateaux techniques et appui à la formation rurale.",
    icon: "handshake",
  },
  {
    name: "Mairie de Ndoulo",
    fullName: "Commune de Ndoulo",
    role: "Ancrage Territorial",
    description: "Soutien institutionnel local et mobilisation de la jeunesse de la commune.",
    icon: "location_city",
  },
  {
    name: "Chambres consulaires",
    fullName: "Chambres consulaires de Diourbel",
    role: "Artisanat & Apprentissage",
    description: "Liaison avec les maîtres-artisans, stages pratiques et qualification.",
    icon: "engineering",
  },
];

export interface ActiveFiliere {
  id: string;
  anchorId: string;
  name: string;
  officialLabel: string;
  diplomaBadge: string;
  shortDesc: string;
  category: string;
  icon: string;
  img: string;
  degrees: string[];
  duration: string;
  accessLevel: string;
  modules: string[];
  careers: string[];
  formOptionValue: string;
}

export const ACTIVE_FILIERES: ActiveFiliere[] = [
  {
    id: "coiffure",
    anchorId: "coiffure",
    name: "Coiffure",
    officialLabel: "Coiffure",
    diplomaBadge: "CAP • Attesté",
    shortDesc: "Esthétique, soins capillaires et techniques professionnelles.",
    category: "Esthétique & Beauté",
    icon: "content_cut",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364558/WhatsApp_Image_2026-10-30_at_12.45.25_9.jpg",
    degrees: [
      "Certificat d'Aptitude Professionnelle (CAP)",
      "Filière Attestée (Attestation de Fin de Formation)",
    ],
    duration: "CAP : 3 ans • Attesté : 3 ans",
    accessLevel: "CAP : Niveau min. 4ème • Attesté : Sans barrière de diplôme",
    modules: [
      "Soins capillaires, diagnostic & hygiène du cuir chevelu",
      "Tresses traditionnelles, modernes et pose de perruques",
      "Coupe, brushing, coloration et coiffure événementielle",
      "Accueil client, esthétique et gestion d'un salon",
    ],
    careers: [
      "Coiffeur / Coiffeuse professionnel(le)",
      "Gérant(e) de salon de coiffure et beauté",
      "Conseiller(ère) en soins capillaires et esthétique",
      "Maquilleur(se) / Coiffeur(se) événementiel(le)",
    ],
    formOptionValue: "Coiffure",
  },
  {
    id: "restauration",
    anchorId: "restauration",
    name: "Restauration",
    officialLabel: "Restauration",
    diplomaBadge: "CAP • Attesté",
    shortDesc: "Arts culinaires, service et gestion de restaurant.",
    category: "Arts Culinaires & Hôtellerie",
    icon: "restaurant",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364570/WhatsApp_Image_2026-10-30_at_12.45.25_21.jpg",
    degrees: [
      "Certificat d'Aptitude Professionnelle (CAP)",
      "Filière Attestée (Attestation de Fin de Formation)",
    ],
    duration: "CAP : 3 ans • Attesté : 3 ans",
    accessLevel: "CAP : Niveau min. 4ème • Attesté : Sans barrière de diplôme",
    modules: [
      "Techniques culinaires sénégalaises et internationales",
      "Pâtisserie, boulangerie et arts de la table",
      "Hygiène alimentaire (normes HACCP) et sécurité en cuisine",
      "Service en salle, traiteur événementiel et gestion des stocks",
    ],
    careers: [
      "Cuisinier(ère) / Chef de partie",
      "Traiteur événementiel indépendant",
      "Pâtissier(ère) / Boulanger(ère)",
      "Serveur(se) qualifié(e) & Gestionnaire de restaurant",
    ],
    formOptionValue: "Restauration",
  },
  {
    id: "couture",
    anchorId: "couture",
    name: "Habillement",
    officialLabel: "Habillement",
    diplomaBadge: "CAP • Attesté",
    shortDesc: "Design, patronage et confection textile.",
    category: "Mode & Confection Textile",
    icon: "styler",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364564/WhatsApp_Image_2026-10-30_at_12.45.25_11.jpg",
    degrees: [
      "Certificat d'Aptitude Professionnelle (CAP)",
      "Filière Attestée (Attestation de Fin de Formation)",
    ],
    duration: "CAP : 3 ans • Attesté : 3 ans",
    accessLevel: "CAP : Niveau min. 4ème • Attesté : Sans barrière de diplôme",
    modules: [
      "Prise de mesures, coupe à plat et patronage",
      "Montage de tenues traditionnelles, modernes et blouses scolaires",
      "Broderie, finitions haut de gamme et retouches",
      "Choix des textiles, stylisme et entrepreneuriat d'atelier",
    ],
    careers: [
      "Tailleur / Couturier(ère) modéliste",
      "Chef d'atelier de confection textile",
      "Créateur(trice) de tenues sur mesure et prêt-à-porter",
      "Brodeur(se) et finisseur(se) textile",
    ],
    formOptionValue: "Couture",
  },
  {
    id: "agri-elevage",
    anchorId: "agri-elevage",
    name: "Agri-Élevage",
    officialLabel: "Agri-Élevage",
    diplomaBadge: "CAP • Attesté",
    shortDesc: "Techniques agricoles et élevage moderne.",
    category: "Agropastoral & Ferme d'application",
    icon: "agriculture",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793367320/ADRI_3.jpg",
    degrees: [
      "Certificat d'Aptitude Professionnelle (CAP)",
      "Filière Attestée (Attestation de Fin de Formation)",
    ],
    duration: "CAP : 3 ans • Attesté : 3 ans (pratique sur terrain)",
    accessLevel: "CAP : Niveau min. 4ème • Attesté : Sans barrière de diplôme",
    modules: [
      "Maraîchage biologique, pépinière et conduite des cultures",
      "Irrigation goutte-à-goutte et gestion durable des sols",
      "Aviculture moderne, embouche bovine/ovine et santé animale",
      "Gestion technico-économique d'une exploitation agricole",
    ],
    careers: [
      "Exploitant(e) agropastoral(e) / Ferme-entrepreneur",
      "Technicien(ne) en maraîchage et irrigation",
      "Éleveur(se) avicole ou spécialiste en embouche",
      "Responsable de ferme d'application ou coopérative rurale",
    ],
    formOptionValue: "Agri-élevage",
  },
  {
    id: "electricite",
    anchorId: "electricite",
    name: "Électricité",
    officialLabel: "Électricité",
    diplomaBadge: "CAP • BEP",
    shortDesc: "Installation résidentielle, industrielle et maintenance.",
    category: "Énergie & Maintenance",
    icon: "bolt",
    img: "https://res.cloudinary.com/rxgwklvv/image/upload/v1793364574/WhatsApp_Image_2026-10-30_at_12.45.25_23.jpg",
    degrees: [
      "Certificat d'Aptitude Professionnelle (CAP)",
      "Brevet d'Études Professionnelles (BEP)",
    ],
    duration: "CAP : 3 ans • BEP : 2 ans",
    accessLevel: "Niveau minimum 4ème (BFEM souhaité)",
    modules: [
      "Schémas électriques, câblage et installations domestiques",
      "Électricité industrielle, moteurs et armoires de commande",
      "Initiation aux systèmes solaires photovoltaïques",
      "Diagnostic de pannes, sécurité électrique et maintenance",
    ],
    careers: [
      "Électricien(ne) bâtiment et tertiaire",
      "Technicien(ne) de maintenance électrique industrielle",
      "Installateur(trice) de systèmes solaires photovoltaïques",
      "Artisan électricien indépendant / Chef de chantier",
    ],
    formOptionValue: "Électricien",
  },
];

export interface PerspectiveFiliere {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const PERSPECTIVE_FILIERES: PerspectiveFiliere[] = [
  {
    id: "froid-climatisation",
    name: "Froid et Climatisation",
    icon: "ac_unit",
    description: "Installation, entretien et dépannage de systèmes frigorifiques et climatiseurs.",
  },
  {
    id: "plomberie",
    name: "Plomberie",
    icon: "plumbing",
    description: "Réseaux d'alimentation en eau, installations sanitaires et évacuation.",
  },
  {
    id: "maconnerie",
    name: "Maçonnerie",
    icon: "construction",
    description: "Gros œuvre, lecture de plans, béton armé et techniques de construction durable.",
  },
  {
    id: "ouvrages-metalliques",
    name: "Ouvrages Métalliques",
    icon: "precision_manufacturing",
    description: "Soudure, ferronnerie, charpente métallique et fabrication de menuiserie métallique.",
  },
  {
    id: "menuiserie-bois",
    name: "Menuiserie Bois",
    icon: "carpenter",
    description: "Ébénisterie, ameublement, charpente bois et agencement intérieur.",
  },
  {
    id: "cps",
    name: "CPS",
    icon: "school",
    description: "Nouvelle filière en cours d'ouverture selon la carte de formation du MEFPT.",
  },
];

export const TUITION_FEES = {
  dossier: "1 000 FCFA",
  inscriptionAnnuelle: "15 000 FCFA",
};

export const ACADEMIC_CALENDAR = [
  {
    label: "Dépôt des dossiers",
    period: "Fin septembre – Mi-octobre",
    note: "Retrait et dépôt du dossier complet au secrétariat du CFP ou pré-inscription en ligne.",
    badgeTone: "neutral" as const,
  },
  {
    label: "Test d'entrée",
    period: "Fin octobre",
    note: "Évaluation de positionnement et entretien d'orientation selon la filière choisie.",
    badgeTone: "warning" as const,
  },
  {
    label: "Rentrée des classes",
    period: "Début novembre",
    note: "Début octobre pour les anciens apprenants • Début novembre pour les nouveaux entrants.",
    badgeTone: "primary" as const,
  },
];
