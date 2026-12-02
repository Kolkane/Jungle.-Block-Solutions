/* Les réalisations affichées dans le carrousel de l'accueil. Module sans "use client" :
   la page (serveur) y lit le nombre de cartes, le carrousel (client) leur contenu. */

export type Product = {
  name: string;
  tag: string;
  // Phrase courte sous le nom (Scanotop).
  line?: string;
  desc: string;
  href: string;
  metric?: { value: string; label: string };
  accent: "indigo" | "yellow" | "emerald" | "sky" | "violet" | "orange" | "marine";
};

export const PRODUCTS: Product[] = [
  {
    name: "CuiBono",
    tag: "Registre · Data",
    desc: "Qui prend le contrôle des PME de votre marché, et depuis quand. Chaque fait avec sa pièce BODACC ou RNE.",
    href: "https://www.cuibono.io",
    metric: { value: "J+1", label: "Après le BODACC" },
    accent: "orange",
  },
  {
    name: "Scanotop",
    tag: "Toitures · Data",
    line: "Le toit, le propriétaire, le numéro.",
    desc: "Prospection toiture par zone : toitures plates et sombres mesurées sur données IGN, occupant, propriétaire probable et numéro, en liste de travail. Un service Imbrin.",
    href: "https://scanotop.fr",
    metric: { value: "20 km", label: "Par zone exclusive" },
    accent: "marine",
  },
  {
    name: "Imbrin",
    tag: "Origination · M&A",
    desc: "Origination de cibles pour cabinets M&A. Détection de signaux de transmission sur les PME françaises, dossiers sourcés et vérifiés avant livraison.",
    href: "https://imbrin.fr",
    accent: "yellow",
  },
  {
    name: "Agentable",
    tag: "GEO · IA",
    desc: "Audit GEO automatisé pour PME : mesure de visibilité dans les LLM (ChatGPT, Perplexity, Gemini) et recommandations actionnables.",
    href: "https://agentable.fr",
    metric: { value: "10 min", label: "Audit complet" },
    accent: "indigo",
  },
  {
    name: "Rekovly",
    tag: "IA · Recouvrement",
    desc: "Premier agent IA de recouvrement pour TPE/PME. Marc, chargé de recouvrement virtuel, relance vos clients en retard 24/7 par email, SMS et courrier recommandé. Compatible Pennylane, Sellsy, Tiime, Axonaut.",
    href: "https://www.rekovly.com",
    metric: { value: "24/7", label: "Relances automatisées" },
    accent: "sky",
  },
  {
    name: "Bastien",
    tag: "IA · Expertise comptable",
    desc: "Collaborateur IA pour cabinets d'experts-comptables. Surveille la santé financière des clients PME via les FEC, détecte les difficultés 6 à 12 mois en avance, livre chaque lundi un rapport avec emails pré-rédigés. 100% souverain français.",
    href: "https://www.veillor.fr",
    metric: { value: "6-12 mois", label: "D'anticipation" },
    accent: "violet",
  },
  {
    name: "Veillor_Layer",
    tag: "Renseignement · CGP",
    desc: "Système de signaux faibles patrimoniaux pour cabinets CGP. Détection IA, scoring narratif, brief confidentiel hebdomadaire.",
    href: "#contact",
    metric: { value: "9 800+", label: "Annonces / semaine" },
    accent: "yellow",
  },
  {
    name: "Radar Immobilier",
    tag: "Intelligence territoriale",
    desc: "Scoring algorithmique de biens, carte thermique des opportunités, alertes temps réel. Déployable en white-label.",
    href: "#contact",
    metric: { value: "7 700+", label: "Biens scorés" },
    accent: "emerald",
  },
];
