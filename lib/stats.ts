export type Accent = "purple" | "green" | "pink" | "yellow";

export type Stat = {
  id: string;
  emoji: string;
  value: string;
  label: string;
  accent: Accent;
};

/**
 * Statistiques qui tournent autour du bouton central.
 * Ordre = ordre d'apparition initial ; ensuite elles se relaient au hasard.
 */
export const STATS: Stat[] = [
  { id: "hours", emoji: "⏱️", value: "20 h", label: "économisées chaque mois", accent: "green" },
  { id: "revenue", emoji: "💶", value: "+10 000 €", label: "de chiffre d'affaires", accent: "yellow" },
  { id: "manual", emoji: "⌨️", value: "−80 %", label: "de saisie manuelle", accent: "purple" },
  { id: "reply", emoji: "⚡", value: "< 2 min", label: "pour répondre à un prospect", accent: "pink" },
  { id: "followups", emoji: "🔔", value: "0", label: "relance client oubliée", accent: "green" },
  { id: "quotes", emoji: "📄", value: "3×", label: "plus de devis envoyés", accent: "purple" },
  { id: "always-on", emoji: "🤖", value: "24/7", label: "vos process tournent seuls", accent: "yellow" },
  { id: "day", emoji: "🏖️", value: "1 jour", label: "libéré chaque semaine", accent: "pink" },
  { id: "leads", emoji: "🎯", value: "+35 %", label: "de prospects convertis", accent: "green" },
  { id: "invoice", emoji: "🧾", value: "1 clic", label: "pour facturer un client", accent: "yellow" },
  { id: "tools", emoji: "🔗", value: "5 outils", label: "qui se parlent enfin", accent: "purple" },
  { id: "payment", emoji: "📆", value: "−15 jours", label: "de délai de paiement", accent: "pink" },
  { id: "crm", emoji: "📇", value: "100 %", label: "des contacts suivis dans le CRM", accent: "green" },
  { id: "admin", emoji: "🗂️", value: "−50 %", label: "de temps sur l'administratif", accent: "purple" },
];
