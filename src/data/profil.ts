/**
 * Source unique de tout le contenu du portfolio.
 * La future page « CV interactif » (et sa version PDF) liront les mêmes données :
 * on ne met à jour son parcours qu'à un seul endroit.
 */

export type Lien = { label: string; href: string };

export type Experience = {
  poste: string;
  entreprise: string;
  contexte?: string;
  periode: string;
  points: string[];
  /** Missions confiées au sein du poste (sous-parties avec leurs propres dates) */
  missions?: { titre: string; periode: string; points: string[] }[];
  /** Contexte plus court pour le CV (une page) */
  contexteCv?: string;
};

export type Formation = {
  diplome: string;
  ecole: string;
  annee: string;
  /** Mémoire ou projet de fin d'études */
  detail?: string;
};

export type Projet = {
  slug: string;
  titre: string;
  sousTitre: string;
  /** "pro" = réalisé en poste (code non public), "recherche" = travail universitaire, "perso" = projet personnel ou client */
  cadre: "pro" | "recherche" | "perso";
  statut: string;
  contexte: string;
  realisation: string[];
  resultat: string;
  stack: string[];
  liens: Lien[];
  note?: string;
  /** Résumé en une ligne pour le CV */
  resumeCv?: string;
};

/** "pro" = utilisé en production en entreprise, "projets" = utilisé dans mes projets */
export type GroupeCompetences = {
  titre: string;
  pro: string[];
  projets: string[];
};

export const identite = {
  prenom: "Ines Assia",
  nom: "HOUNKPONOU",
  titre: "Développeuse backend Python & intégration IA",
  sousTitre: "Aussi à l'aise en full-stack avec Next.js",
  accroche:
    "De 2023 à 2026, j'ai été développeuse à l'ASIN, l'Agence des Systèmes d'Information et du Numérique du Bénin, mon pays d'origine. J'y ai conçu des APIs et des services web en production pour le portail national des services publics, dont un moteur de recherche sémantique. En parallèle, je réalise des sites complets pour des clients et des projets personnels.",
  /** Version courte de l'accroche, affichée sur téléphone */
  accrocheCourte:
    "Développeuse à l'ASIN, au Bénin, de 2023 à 2026 : APIs et services web en production pour le portail national des services publics, dont un moteur de recherche sémantique.",
  ville: "Valenciennes (59)",
  mobilite: "Postes à Valenciennes, Lille et alentours · missions freelance à distance",
  disponibilite: "Disponible dès décembre 2026 : CDI et missions freelance",
  email: "inesassiahounkponou@gmail.com",
  cv: "/CV_Ines_HOUNKPONOU.pdf",
  github: "https://github.com/inesassia",
  // Masqué tant que le profil n'est pas à jour. Pour le réafficher :
  // "https://www.linkedin.com/in/ines-assia-hounkponou-a56156235/"
  linkedin: null as string | null,
  // À compléter après la mise en ligne (ex. "https://ines-hounkponou.vercel.app") : s'affiche sur le CV
  site: "https://ines-hounkponou.vercel.app" as string | null,
};

/** Textes propres au CV (page /cv et PDF). Le téléphone n'y figure volontairement pas. */
export const cv = {
  profil: [
    "3 ans de développement à l'ASIN (Agence des Systèmes d'Information et du Numérique du Bénin), de 2023 à 2026, en stage puis comme développeuse junior, sur des e-services publics en production : conception d'APIs REST, développement de nouveaux services, tests et déploiements.",
    "Diplômée d'un Master Big Data & Intelligence Artificielle (2026), mémoire sur la reconnaissance vocale du fon. J'ai conçu un moteur de recherche sémantique pour le portail national du Bénin et je réalise des applications web en Next.js.",
  ],
  competences: [
    "Conception d'APIs REST · Intégration d'outils IA · Fine-tuning et évaluation de modèles (Hugging Face, LoRA)",
    "Applications web full-stack (Next.js, React, TypeScript) · Bases de données (PostgreSQL, Prisma)",
    "Déploiements applicatifs (Jenkins, GitLab CI, Docker, Vercel) · Tests techniques et fonctionnels",
    "Maintenance applicative (TMA) · Analyse d'incidents en production · Travail en environnement client",
  ],
  stackPro: "Python (FastAPI), JavaScript, NestJS, Docker, Jenkins, GitLab CI, Postman, Graylog, Grafana",
  stackProjets: "TypeScript, Next.js, React, Prisma, PostgreSQL, Tailwind CSS, Django, Django REST Framework, Vitest, Vercel",
  /** Projets affichés sur le CV, dans cet ordre (slugs de `projets`) */
  projets: ["fonbench", "mathspro", "expansion"],
};

export const experiences: Experience[] = [
  {
    poste: "Développeuse junior",
    entreprise: "ASIN",
    contexte: "Agence des Systèmes d'Information et du Numérique, Bénin",
    contexteCv: "Bénin",
    periode: "Septembre 2024 – novembre 2026",
    points: [],
    missions: [
      {
        titre: "Maintenance applicative (TMA) du portail service-public.bj",
        periode: "Novembre 2024 – novembre 2026",
        points: [
          "Conception d'une API de recherche sémantique en Python (FastAPI), intégrée au portail développé en Java",
          "Développement d'un module arithmétique sur le backend",
          "Participation à l'intégration du module d'authentification entreprise",
          "Optimisation de la gestion des exceptions pour les services interconnectés à l'API APIEX",
          "Amélioration de la robustesse et de la fiabilité des services exposés",
          "Maintenance évolutive et corrective d'e-services publics en production",
          "Diagnostic d'incidents via les logs (Graylog), tests d'APIs (Postman)",
          "Déploiements autonomes en préproduction et en production (Jenkins)",
        ],
      },
      {
        titre: "Développement d'e-services publics",
        periode: "Septembre – octobre 2024",
        points: [
          "Développement de nouveaux e-services publics et mise à jour des services en production",
          "Tests fonctionnels et techniques, validation avant mise en production avec les équipes métiers",
        ],
      },
    ],
  },
  {
    poste: "Développeuse (stage)",
    entreprise: "ASIN",
    contexte: "Direction des Systèmes d'Information et Digitalisation, Bénin",
    contexteCv: "Bénin",
    periode: "Juillet 2023 – août 2024",
    points: [
      "Maintenance évolutive d'e-services en production sur service-public.bj",
      "Développement de nouveaux e-services, de l'analyse du besoin au déploiement",
      "Conception et paramétrage d'e-services sur la pile UXP Service / APM, intégration d'API externes",
      "Amélioration de la gestion des exceptions de l'API APIEX",
      "Développement de scripts d'exploitation et d'automatisation",
      "Recueil et validation des besoins auprès des administrations partenaires",
      "Documentations techniques et guides utilisateurs (ex. guide CNSR), accompagnement de développeurs juniors",
    ],
  },
];

export const formations: Formation[] = [
  {
    diplome: "Master Big Data & Intelligence Artificielle",
    ecole: "ESGIS Bénin",
    annee: "2026",
    detail: "Mémoire : reconnaissance automatique de la parole pour le fon, langue tonale du Bénin (FonBench)",
  },
  {
    diplome: "Licence Génie Logiciel & Systèmes d'Information",
    ecole: "Faculté des Sciences de Gabès (Tunisie)",
    annee: "2022",
    detail: "Projet de fin d'études : détection de crises épileptiques par IA sur signaux EEG, modernisé en 2026 (98 %, démo en ligne)",
  },
];

export const langues = ["Français : langue maternelle", "Anglais : niveau technique"];

export const projets: Projet[] = [
  {
    slug: "recherche-semantique",
    titre: "Moteur de recherche sémantique",
    sousTitre: "Portail national des services publics du Bénin · mission à l'ASIN",
    cadre: "pro",
    statut: "En production",
    contexte:
      "Le portail national des services publics du Bénin (service-public.bj) regroupe de nombreux e-services. Les usagers doivent retrouver le bon service à partir de leur besoin, exprimé avec leurs propres mots.",
    realisation: [
      "Conception du moteur de recherche sémantique, exposé sous forme d'API en Python (FastAPI)",
      "Intégration de cette API au framework du portail, développé en Java",
      "Tests et déploiement en production",
    ],
    resultat: "Recherche intelligente intégrée au portail national des services publics du Bénin, utilisée en production.",
    stack: ["Python", "FastAPI", "IA", "Recherche sémantique", "API REST", "Jenkins"],
    liens: [],
    note: "Projet réalisé en entreprise : le code n'est pas public.",
  },
  {
    slug: "fonbench",
    titre: "FonBench",
    sousTitre: "Mémoire de Master · reconnaissance vocale du fon, langue tonale du Bénin",
    cadre: "recherche",
    statut: "Publié · 2026",
    contexte:
      "Le fon, parlé par des millions de personnes au Bénin, n'a presque aucun outil de reconnaissance vocale. Plusieurs modèles multilingues récents annoncent le prendre en charge, mais aucune étude n'avait mesuré ce qu'ils valent réellement sur cette langue.",
    realisation: [
      "Benchmark de 6 modèles de reconnaissance vocale multilingues (MMS, Whisper, XLSR-53, SeamlessM4T, AfriHuBERT, OmniASR) sur 3 541 enregistrements de test",
      "Création du T-WER, une métrique qui pénalise les erreurs de ton, décisives dans une langue où le ton change le sens des mots",
      "Adaptation de MMS-1b au fon : 4 configurations comparées, en fine-tuning complet et en LoRA",
      "Expériences tracées sur Weights & Biases, modèles publiés sur Hugging Face, leaderboard interactif en ligne",
    ],
    resultat:
      "Taux d'erreur sur les mots ramené de 83 % à 19,3 % après fine-tuning, et à 28,8 % avec LoRA en n'entraînant que 0,82 % des paramètres du modèle.",
    stack: ["Python", "IA", "Hugging Face", "LoRA", "Weights & Biases", "Gradio"],
    liens: [
      { label: "Code source", href: "https://github.com/inesassia/FonBench" },
      { label: "Leaderboard", href: "https://huggingface.co/spaces/inesassia/fonbench-leaderboard" },
      { label: "Modèle", href: "https://huggingface.co/inesassia/fonbench-mms-1b-fon-ft" },
    ],
    resumeCv:
      "Benchmark de 6 modèles de reconnaissance vocale sur le fon, puis adaptation de MMS-1b : taux d'erreur de 83 % à 19,3 % (fine-tuning), 28,8 % avec LoRA (0,82 % des paramètres). Création du T-WER, une métrique qui tient compte des tons.",
  },
  {
    slug: "eeg-epilepsie",
    titre: "Détection de crises épileptiques",
    sousTitre: "Projet de fin d'études de Licence (2022), modernisé en 2026 · signaux EEG",
    cadre: "recherche",
    statut: "Démo en ligne",
    contexte:
      "Repérer les crises dans un EEG demande de longues heures de relecture aux neurologues. Ce projet de fin d'études, soutenu en 2022, classait des signaux EEG de la base publique de l'Université de Bonn. Je l'ai repris en 2026 pour le rendre rigoureux, reproductible et utilisable.",
    realisation: [
      "Code de 2022 conservé tel quel, et ses résultats reproduits à 0,1 point près",
      "Évaluation corrigée : les enregistrements de test ne sont jamais vus à l'entraînement",
      "29 attributs au lieu de 5 (Hjorth, bandes de fréquence, ondelettes) et 6 modèles comparés",
      "Paquet Python testé avec intégration continue, interface web pour analyser son propre EEG",
    ],
    resultat:
      "98,1 % d'exactitude équilibrée pour distinguer une crise de tout le reste : 97,1 % des crises détectées, moins de 1 % de fausses alarmes.",
    stack: ["Python", "IA", "scikit-learn", "Traitement du signal", "Gradio"],
    liens: [
      { label: "Démo", href: "https://huggingface.co/spaces/inesassia/eeg-epilepsie-demo" },
      { label: "Code source", href: "https://github.com/inesassia/eeg-epilepsie" },
    ],
    resumeCv:
      "Classification de signaux EEG (base de Bonn) : 98 % d'exactitude équilibrée sur des enregistrements jamais vus, 29 attributs, 6 modèles, démo en ligne.",
  },
  {
    slug: "mathspro",
    titre: "MathsPro",
    sousTitre: "Site et espace de gestion pour un professeur de maths à Valenciennes",
    cadre: "perso",
    statut: "En ligne",
    contexte:
      "Un professeur particulier voulait présenter ses cours, partager des ressources et gérer ses demandes d'élèves sans tableur ni allers-retours par message.",
    realisation: [
      "Site public : cours, capsules vidéo, fiches de synthèse, avis",
      "Formulaire de contact où l'élève choisit directement un créneau libre",
      "Espace admin sécurisé (JWT) : demandes, groupes, disponibilités, calendrier, ajout de cours et de fichiers",
      "Évolution du projet : maquette HTML, puis Astro, puis application Next.js complète",
    ],
    resultat:
      "Site en production avec déploiement automatique. Une V2 est en cours : comptes élèves, contenus payants et paiement Stripe.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Vitest", "Vercel"],
    liens: [{ label: "Voir le site", href: "https://mathspro-next.vercel.app" }],
    resumeCv:
      "Site et back-office : réservation de créneaux, demandes, groupes, calendrier, admin sécurisé (JWT). En production.",
  },
  {
    slug: "expansion",
    titre: "Expansion",
    sousTitre: "Inscriptions et billetterie pour un événement",
    cadre: "perso",
    statut: "En ligne pour l'événement de 2025",
    contexte:
      "Les organisateurs d'un événement (formations, plénières, masterclass) devaient gérer les inscriptions, envoyer les billets et contrôler les entrées.",
    realisation: [
      "Formulaire d'inscription en plusieurs étapes : infos personnelles, catégorie, logistique, masterclass, récapitulatif",
      "Prototype de paiement mobile money (FedaPay) testé en mode sandbox, non mis en production",
      "Billet PDF avec QR code généré et envoyé automatiquement par email",
      "Back-office Django pour suivre les participants et les inscriptions",
    ],
    resultat:
      "Plateforme utilisée pour les inscriptions réelles de l'événement en 2025, mise hors ligne une fois l'événement passé.",
    stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Docker", "FedaPay"],
    liens: [{ label: "Code source", href: "https://github.com/inesassia/ExpansionNew" }],
    resumeCv:
      "Inscriptions en plusieurs étapes, billets PDF avec QR code par email, prototype de paiement FedaPay (test). Utilisé en 2025.",
  },
  {
    slug: "alliance",
    titre: "Alliance",
    sousTitre: "Application de rencontres chrétiennes",
    cadre: "perso",
    statut: "MVP terminé",
    contexte:
      "Une application de rencontre pour des relations sérieuses, où la sécurité des membres passe avant tout.",
    realisation: [
      "Inscription, profils détaillés et photos (stockage S3)",
      "Découverte de profils, likes et matchs ; la messagerie ne s'ouvre qu'après un intérêt mutuel",
      "Signalement, blocage et espace de modération",
      "Validation des données (zod) et vérification de la configuration au démarrage",
    ],
    resultat: "MVP complet couvert par 17 fichiers de tests automatisés.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Vitest"],
    liens: [{ label: "Code source", href: "https://github.com/inesassia/love_site" }],
    resumeCv:
      "Application de rencontre : profils et photos, matchs, messagerie, signalement et modération. 17 fichiers de tests automatisés.",
  },
];

export const autresProjets: { titre: string; description: string; stack: string[] }[] = [
  {
    titre: "Bibliothèque Impact Junior",
    description: "Application de gestion de bibliothèque pour une association.",
    stack: ["Python", "Django"],
  },
  {
    titre: "Diagnostic bien-être",
    description:
      "Questionnaire d'orientation en santé mentale, avec détection des situations de crise. En conception.",
    stack: ["Next.js", "Prisma"],
  },
];

export const competences: GroupeCompetences[] = [
  {
    titre: "Backend",
    pro: ["Python", "FastAPI", "API REST", "JavaScript", "NestJS"],
    projets: ["Django", "Django REST Framework", "Node.js"],
  },
  {
    titre: "IA & données",
    pro: ["Recherche sémantique", "IA"],
    projets: ["Hugging Face", "LoRA", "Weights & Biases", "PostgreSQL", "Prisma", "SQLite"],
  },
  {
    titre: "Front & full-stack",
    pro: [],
    projets: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Astro"],
  },
  {
    titre: "Déploiement & qualité",
    pro: ["Jenkins", "GitLab CI", "Docker", "Postman", "Tests fonctionnels"],
    projets: ["Vercel", "Vitest"],
  },
  {
    titre: "Exploitation & support",
    pro: ["Graylog", "Grafana", "GLPI", "Redmine", "Analyse d'incidents"],
    projets: [],
  },
];

export const offreFreelance = [
  {
    titre: "Site vitrine",
    description: "Pour un indépendant, un commerce ou une association : clair, rapide, bien référencé.",
  },
  {
    titre: "Espace de gestion sur mesure",
    description: "Demandes, réservations, créneaux, calendrier : un back-office simple à la place des tableurs.",
  },
  {
    titre: "Inscriptions et paiement en ligne",
    description: "Formulaires, paiement, billets ou confirmations envoyés automatiquement.",
  },
  {
    titre: "Intégration d'outils IA",
    description: "Recherche intelligente, assistants, automatisation de tâches répétitives.",
  },
];
