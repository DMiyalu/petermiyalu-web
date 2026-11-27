import type { Bilingue } from "@/i18n/config";
import { imageOf, imagesOf, portraits, type Img } from "./images";

export type Actualite = {
  repere: Bilingue;
  titre: Bilingue;
  /** Résumé affiché sur la carte. */
  texte: Bilingue;
  /** Texte complet affiché dans la fenêtre de détail (paragraphes séparés par une ligne vide). */
  detail: Bilingue;
  /** La première image sert de visuel de la carte. */
  images: Img[];
  alt: Bilingue;
};

const presentes = (...imgs: (Img | null)[]): Img[] => imgs.filter((i): i is Img => i !== null);

const ngoma = imagesOf("ngoma");

// Textes complets repris de la biographie.
export const actualites: Actualite[] = [
  {
    repere: { fr: "2025 · QUÉBEC", en: "2025 · QUEBEC" },
    titre: { fr: "1er Prix du Musée de la Performance", en: "First Prize, Musée de la Performance" },
    texte: {
      fr: "Une distinction obtenue dans le cadre de ses études à l’Université du Québec à Trois-Rivières.",
      en: "An award received during his studies at the Université du Québec à Trois-Rivières.",
    },
    detail: {
      fr: "En 2025, dans le cadre de ses études à l’Université du Québec à Trois-Rivières, Peter Miyalu a obtenu le 1er Prix du Musée de la Performance, soulignant la qualité et l’originalité de sa démarche artistique.\n\nPlus récemment, il s’est également vu décerner le 1er Prix d’excellence de la Section des arts de l’Université du Québec à Trois-Rivières, une distinction qui récompense l’excellence de son parcours académique et de sa contribution à la vie artistique universitaire.",
      en: "In 2025, during his studies at the Université du Québec à Trois-Rivières, Peter Miyalu received the First Prize of the Musée de la Performance, recognising the quality and originality of his artistic practice.\n\nMore recently, he was also awarded the First Prize for Excellence of the Arts Section of the Université du Québec à Trois-Rivières, an honour recognising both his outstanding academic record and his contribution to the university’s artistic life.",
    },
    images: presentes(portraits[1] ?? null),
    alt: { fr: "Portrait en noir et blanc de Peter Miyalu", en: "Black-and-white portrait of Peter Miyalu" },
  },
  {
    repere: { fr: "2022 · CINÉMA", en: "2022 · FILM" },
    titre: { fr: "Ngoma, de Goma à New York", en: "Ngoma, from Goma to New York" },
    texte: {
      fr: "Réalisé en résidence à Yolé! Africa, le film participe à Ishango Encunter et à Congo in Harlem.",
      en: "Made during a residency at Yolé! Africa, the film was shown at Ishango Encunter and Congo in Harlem.",
    },
    detail: {
      fr: "Avec son film Ngoma, réalisé en 2022 pendant une résidence de création à Yolé! Africa, à Goma, Peter Miyalu a participé au festival international du cinéma Ishango Encunter en 2022, ainsi qu’à la 14e édition du festival international du cinéma Congo in Harlem, à New York.",
      en: "With his film Ngoma, made in 2022 during a creative residency at Yolé! Africa in Goma, Peter Miyalu took part in the Ishango Encunter international film festival in 2022, as well as the 14th edition of the Congo in Harlem international film festival in New York.",
    },
    images: presentes(ngoma.cover, ...ngoma.images),
    alt: {
      fr: "Photogramme du film Ngoma : lessive au bord de l’eau à Goma",
      en: "Still from the film Ngoma: washing laundry by the water in Goma",
    },
  },
  {
    repere: { fr: "2023 · ATLANTA", en: "2023 · ATLANTA" },
    titre: { fr: "Africa Awareness Week", en: "Africa Awareness Week" },
    texte: {
      fr: "Peter Miyalu participe à Africa Awareness Week aux États-Unis en avril 2023.",
      en: "Peter Miyalu takes part in Africa Awareness Week in the United States in April 2023.",
    },
    detail: {
      fr: "En avril 2023, Peter Miyalu a participé à Africa Awareness Week à Atlanta, aux États-Unis, dans le cadre du Congo Film Showcase.",
      en: "In April 2023, Peter Miyalu took part in Africa Awareness Week in Atlanta, in the United States, as part of the Congo Film Showcase.",
    },
    images: presentes(imageOf("urban-rythms", 1)),
    alt: {
      fr: "Vue de Kinshasa au coucher du soleil, série Urban Rythms",
      en: "View of Kinshasa at sunset, Urban Rythms series",
    },
  },
];

export const contact = {
  email: "Petermiyalu22@gmail.com",
};
