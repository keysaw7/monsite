import type { Accent } from "./stats";

export type MockKind = "funnel" | "inbox" | "market" | "menu" | "studio" | "pipeline";

export type Project = {
  id: string;
  /** nom du produit */
  name: string;
  /** ce que fait le projet, en une phrase */
  pitch: string;
  accent: Accent;
  emoji: string;
  /** domaine d'activité touché, affiché dans la bulle (aucun nom de client) */
  domain: string;
  points: [string, string, string];
  mock: MockKind;
};

/**
 * Réalisations présentées sur la page Palmarès.
 * Règle : aucun nom de client, aucun chiffre qui n'a pas été mesuré.
 */
export const PROJECTS: Project[] = [
  {
    id: "visities",
    name: "Visities",
    pitch: "Une machine d'acquisition de visiteurs pour les groupes d'affaires.",
    accent: "green",
    emoji: "🤝",
    domain: "Groupes d'affaires",
    points: ["Cible les métiers absents du groupe", "Invitation puis relance à J+3", "Suivi jusqu'à la visite"],
    mock: "funnel",
  },
  {
    id: "easysyndic",
    name: "EasySyndic",
    pitch: "Le traitement automatisé de la boîte mail d'un syndic.",
    accent: "purple",
    emoji: "🏢",
    domain: "Syndic de copropriété",
    points: ["Tri par sujet et urgence", "Chaque message au bon interlocuteur", "Testé sur 92 scénarios"],
    mock: "inbox",
  },
  {
    id: "marketplace",
    name: "Proximadeus Marketplace",
    pitch: "Des salariés numériques à louer, prêts à travailler.",
    accent: "yellow",
    emoji: "💼",
    domain: "PME et indépendants",
    points: ["Missions planifiées", "Résultats suivis en direct", "Vos accès restent protégés"],
    mock: "market",
  },
  {
    id: "rick",
    name: "Rick",
    pitch: "Un menu numérique intelligent, avec vente additionnelle intégrée.",
    accent: "pink",
    emoji: "🍽️",
    domain: "Restauration",
    points: ["Carte importée depuis une photo", "Traduite automatiquement", "Suggestions qui font grimper le panier"],
    mock: "menu",
  },
  {
    id: "gamestudio",
    name: "GameStudio",
    pitch: "Un studio automatisé de création de mini-jeux publicitaires.",
    accent: "purple",
    emoji: "📣",
    domain: "Publicité",
    points: ["3 idées de jeu proposées", "Décors et personnages générés", "Partage par lien, tous formats"],
    mock: "studio",
  },
  {
    id: "mysdr",
    name: "MySDR",
    pitch: "La prospection automatisée, de la recherche jusqu'au contact.",
    accent: "green",
    emoji: "📈",
    domain: "Prospection B2B",
    points: ["Entreprises qualifiées selon vos critères", "Décideur et contact vérifiés", "Messages rédigés et suivis"],
    mock: "pipeline",
  },
];
