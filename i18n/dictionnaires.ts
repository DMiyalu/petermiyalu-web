import type { Locale } from "./config";

/** Textes d’interface. Les contenus (œuvres, expositions…) sont traduits dans data/. */
const fr = {
  meta: {
    title: "Peter Miyalu — Artiste visuel & Cinéaste",
    description:
      "Peter Miyalu, artiste visuel et cinéaste congolais. Films, installations, performances, photographies et images en mouvement.",
  },
  nav: {
    accueil: "Accueil",
    oeuvres: "Œuvres",
    expositions: "Expositions",
    apropos: "À propos",
    actualites: "Actualités",
    contact: "Contact",
    ouvrirMenu: "Ouvrir le menu",
    fermerMenu: "Fermer le menu",
    langue: "Langue du site",
  },
  hero: {
    metier: ["ARTISTE VISUEL", "& CINÉASTE"],
    decouvrir: ["DÉCOUVRIR", "SON UNIVERS"],
    diaporama: "Diaporama",
    afficherImage: (n: number) => `Afficher l’image ${n}`,
    alts: [
      "Autoportrait en noir et blanc de Peter Miyalu, série Qualifié",
      "Silhouette à la fenêtre au coucher du soleil, série Urban Rythms",
      "Portrait entouré de fleurs sur fond noir, Tala ngai",
      "Autoportrait au passeport, série Qualifié",
    ],
  },
  oeuvres: {
    eyebrow: "SÉLECTION",
    titre: "Œuvres",
    intro: "Installations, vidéos d’art, performances et films à la croisée des territoires, des mémoires et des mouvements contemporains.",
    voirExpositions: "VOIR LES EXPOSITIONS",
    filtrer: "Filtrer les œuvres",
    filtres: {
      all: "Tous",
      film: "Films",
      video: "Vidéos",
      installation: "Installations",
      performance: "Performances",
      photographie: "Photographies",
    },
  },
  expositions: {
    titre: "Expositions",
    intro: ["Expositions, festivals et projections", "à travers le monde."],
    filtrer: "Filtrer les expositions",
    filtres: { all: "Tous", exposition: "Expositions", "festival-projection": "Festivals & projections" },
    types: { exposition: "Exposition", festival: "Festival", projection: "Projection" },
    altVisuel: (titre: string) => `${titre}, visuel de l’œuvre présentée`,
  },
  apropos: {
    titre: "À propos",
    alt: "Portrait en noir et blanc de Peter Miyalu, souriant, accroupi",
  },
  actualites: {
    titre: "Actualités",
    eyebrow: "REPÈRES DU PARCOURS",
  },
  contact: {
    titre: "Contact",
    texte: "Pour des expositions, projections, collaborations et demandes professionnelles.",
  },
  footer: {
    metier: "Artiste visuel & Cinéaste",
  },
  modale: {
    precedente: "Image précédente",
    suivante: "Image suivante",
    fermer: "Fermer",
    imageSur: (i: number, n: number) => `image ${i} sur ${n}`,
    projection: "DEMANDER UNE PROJECTION",
  },
  retourEnHaut: "Retour en haut",
  visuelTypo: "visuel typographique",
};

export type Dictionnaire = typeof fr;

const en: Dictionnaire = {
  meta: {
    title: "Peter Miyalu — Visual Artist & Filmmaker",
    description:
      "Peter Miyalu, Congolese visual artist and filmmaker. Films, installations, performances, photography and moving images.",
  },
  nav: {
    accueil: "Home",
    oeuvres: "Works",
    expositions: "Exhibitions",
    apropos: "About",
    actualites: "News",
    contact: "Contact",
    ouvrirMenu: "Open menu",
    fermerMenu: "Close menu",
    langue: "Site language",
  },
  hero: {
    metier: ["VISUAL ARTIST", "& FILMMAKER"],
    decouvrir: ["DISCOVER", "HIS WORK"],
    diaporama: "Slideshow",
    afficherImage: (n: number) => `Show image ${n}`,
    alts: [
      "Black-and-white self-portrait of Peter Miyalu, Qualifié series",
      "Silhouette at a window at sunset, Urban Rythms series",
      "Portrait surrounded by flowers on a black background, Tala ngai",
      "Self-portrait with a passport, Qualifié series",
    ],
  },
  oeuvres: {
    eyebrow: "SELECTION",
    titre: "Works",
    intro: "Installations, video art, performances and films at the crossroads of territories, memories and contemporary movements.",
    voirExpositions: "SEE THE EXHIBITIONS",
    filtrer: "Filter works",
    filtres: {
      all: "All",
      film: "Films",
      video: "Videos",
      installation: "Installations",
      performance: "Performances",
      photographie: "Photography",
    },
  },
  expositions: {
    titre: "Exhibitions",
    intro: ["Exhibitions, festivals and screenings", "around the world."],
    filtrer: "Filter exhibitions",
    filtres: { all: "All", exposition: "Exhibitions", "festival-projection": "Festivals & screenings" },
    types: { exposition: "Exhibition", festival: "Festival", projection: "Screening" },
    altVisuel: (titre: string) => `${titre}, image of the work shown`,
  },
  apropos: {
    titre: "About",
    alt: "Black-and-white portrait of Peter Miyalu, smiling, crouching",
  },
  actualites: {
    titre: "News",
    eyebrow: "HIGHLIGHTS",
  },
  contact: {
    titre: "Contact",
    texte: "For exhibitions, screenings, collaborations and professional enquiries.",
  },
  footer: {
    metier: "Visual Artist & Filmmaker",
  },
  modale: {
    precedente: "Previous image",
    suivante: "Next image",
    fermer: "Close",
    imageSur: (i: number, n: number) => `image ${i} of ${n}`,
    projection: "REQUEST A SCREENING",
  },
  retourEnHaut: "Back to top",
  visuelTypo: "typographic visual",
};

const dictionnaires: Record<Locale, Dictionnaire> = { fr, en };

export const getDict = (lang: Locale): Dictionnaire => dictionnaires[lang];
