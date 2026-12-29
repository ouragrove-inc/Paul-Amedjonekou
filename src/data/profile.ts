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

export interface Skill {
  name: string;
  detail?: string;
}

export const hrSkills: Skill[] = [
  {
    name: "Gestion administrative du personnel",
    detail: "Dossiers, contrats, congés",
  },
  {
    name: "Appui au recrutement",
    detail: "Tri de CV, préparation d’entretiens, rédaction d’offres",
  },
  { name: "Notions de paie et de droit du travail" },
  {
    name: "Notions de tableaux de bord RH sur Excel",
    detail: "Effectifs, absences",
  },
];

export const toolSkills: Skill[] = [
  {
    name: "Communication interne",
    detail: "Notes, affiches, supports d’information",
  },
  { name: "Animation de groupes et prise de parole" },
  { name: "Bureautique", detail: "Word, Excel, PowerPoint" },
  {
    name: "Infographie",
    detail: "Conception d’affiches, mise en page, impression",
  },
];

export const languages: Skill[] = [
  { name: "Français", detail: "Courant" },
  { name: "Éwé", detail: "Langue maternelle" },
  { name: "Anglais", detail: "Niveau élémentaire" },
];

export interface Education {
  title: string;
  place: string;
  from: number;
  to: number;
  details?: string;
}

export const education: Education[] = [
  {
    title: "Licence en Organisation et Gestion des Ressources Humaines",
    place: "FASEG, Université de Lomé",
    from: 2023,
    to: 2026,
    details:
      "Administration du personnel, relations sociales, droit du travail, gestion de la paie, recrutement et communication des organisations.",
  },
  {
    title: "Formation en infographie et sérigraphie",
    place: "Lomé",
    from: 2024,
    to: 2025,
    details:
      "Conception d’affiches et de supports visuels, impression sur tous types de supports.",
  },
  {
    title: "Baccalauréat série D, mention Bien",
    place: "Togo",
    from: 2023,
    to: 2023,
  },
];

// The dates are not confirmed yet, so none are shown.
export const experience = {
  title: "Animateur de groupes de préparation aux concours",
  place: "Lomé",
  details:
    "Organisation de séances de révision en petits groupes, répartition des thèmes de travail, suivi de la progression et accompagnement individuel des candidats en difficulté.",
};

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
