// Everything here is public. Never add a phone number, a home address,
// or another person's name.

export const email = "kossiganomega@gmail.com";

export const sections = [
  { id: "profil", title: "Profil" },
  { id: "competences", title: "Compétences" },
  { id: "parcours", title: "Parcours" },
  { id: "conferences", title: "Prises de parole" },
  { id: "contact", title: "Contact" },
] as const;

export const skills = [
  {
    title: "Ressources humaines",
    items: [
      "Gestion administrative du personnel : dossiers, contrats, congés",
      "Appui au recrutement : tri de CV, préparation d’entretiens, rédaction d’offres",
      "Notions de paie et de droit du travail",
      "Notions de tableaux de bord RH sur Excel : effectifs, absences",
    ],
  },
  {
    title: "Communication et outils",
    items: [
      "Communication interne : notes, affiches, supports d’information",
      "Animation de groupes et prise de parole",
      "Bureautique : Word, Excel, PowerPoint",
      "Infographie : conception d’affiches, mise en page, impression",
    ],
  },
  {
    title: "Langues",
    items: [
      "Français : courant",
      "Éwé : langue maternelle",
      "Anglais : niveau élémentaire",
    ],
  },
];

interface Entry {
  title: string;
  place: string;
  period?: string;
  details?: string;
}

export const education: Entry[] = [
  {
    title: "Licence en Organisation et Gestion des Ressources Humaines",
    place: "FASEG, Université de Lomé",
    period: "2023 – 2026",
    details:
      "Administration du personnel, relations sociales, droit du travail, gestion de la paie, recrutement et communication des organisations.",
  },
  {
    title: "Formation en infographie et sérigraphie",
    place: "Lomé",
    period: "2024 – 2025",
    details:
      "Conception d’affiches et de supports visuels, impression sur tous types de supports.",
  },
  {
    title: "Baccalauréat série D, mention Bien",
    place: "Togo",
    period: "2023",
  },
];

// The dates are not confirmed yet, so none are shown.
export const experience: Entry[] = [
  {
    title: "Animateur de groupes de préparation aux concours",
    place: "Lomé",
    details:
      "Organisation de séances de révision en petits groupes, répartition des thèmes de travail, suivi de la progression et accompagnement individuel des candidats en difficulté.",
  },
];

export const talks = [
  {
    title:
      "Comment démarrer une activité durable en plus de votre activité principale",
    date: "2026-10-22",
    dateLabel: "22 octobre 2026",
  },
  {
    title: "Entreprendre à l’ère du digital",
    date: "2026-09-17",
    dateLabel: "17 septembre 2026",
  },
];
