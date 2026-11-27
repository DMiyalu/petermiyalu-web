import type { Bilingue } from "@/i18n/config";
import { imageOf, type Img } from "./images";

export type TypeExposition = "exposition" | "festival" | "projection";

export const filtresExpositions = ["all", "exposition", "festival-projection"] as const;

export type Exposition = {
  annee: Bilingue;
  /** Vide si le lieu n’est pas connu. */
  lieu: Bilingue;
  titre: Bilingue;
  detail: Bilingue | null;
  type: TypeExposition;
  /** Slug de l’œuvre liée, dont la couverture sert de visuel. */
  oeuvre: string | null;
  /** « cv » : ajoutée après croisement avec le CV (absente du tableau de CHANTIER.md). */
  source: "chantier" | "cv";
  image: Img | null;
};

const meme = (s: string): Bilingue => ({ fr: s, en: s });
const TR = { fr: "Trois-Rivières (Canada)", en: "Trois-Rivières (Canada)" };
const ALLEMAGNE = { fr: "Allemagne", en: "Germany" };
const KIN = meme("Kinshasa");

// Dates de la biographie gardées partout : Fil rouge = 2021, Image en mouvement = 2019.
// TODO: confirmer avec Peter (CV = 2022 / 2020)
// Fil rouge, Chorégraphie des villes : pas d’œuvre liée (visuel typographique).
const data: Omit<Exposition, "image">[] = [
  { annee: meme("2025"), lieu: TR, titre: meme("Liberté et censure"), detail: { fr: "Exposition collective dans le cadre du Festival MAP", en: "Group exhibition as part of the MAP Festival" }, type: "exposition", oeuvre: null, source: "cv" },
  { annee: { fr: "Avril 2023", en: "April 2023" }, lieu: { fr: "Atlanta (États-Unis)", en: "Atlanta (USA)" }, titre: meme("Africa Awareness Week"), detail: meme("Congo Film Showcase"), type: "festival", oeuvre: null, source: "chantier" },
  { annee: meme("2023"), lieu: TR, titre: meme("Là où naît la parole"), detail: { fr: "Organisée par la Sana Trois-Rivières, Galerie d’art du Parc", en: "Organised by Sana Trois-Rivières, Galerie d’art du Parc" }, type: "exposition", oeuvre: null, source: "cv" },
  { annee: meme("2023"), lieu: TR, titre: meme("Inclusion"), detail: { fr: "Organisée par la Sana Trois-Rivières, Atelier Silex", en: "Organised by Sana Trois-Rivières, Atelier Silex" }, type: "exposition", oeuvre: null, source: "cv" },
  { annee: meme("2022"), lieu: ALLEMAGNE, titre: meme("Chorégraphie des villes"), detail: { fr: "Exposition vidéo à ACUD, co-organisée avec Fluctuating-Images", en: "Video exhibition at ACUD, co-organised with Fluctuating-Images" }, type: "exposition", oeuvre: null, source: "chantier" },
  { annee: meme("2022"), lieu: KIN, titre: meme("Lumbung film"), detail: { fr: "Programmation Lumbung film de la Documenta de Kassel 15", en: "Lumbung film programme of documenta fifteen, Kassel" }, type: "projection", oeuvre: null, source: "chantier" },
  { annee: meme("2022"), lieu: meme("New York"), titre: meme("Congo in Harlem"), detail: { fr: "14e édition du festival, avec le film Ngoma", en: "14th edition of the festival, with the film Ngoma" }, type: "festival", oeuvre: "ngoma", source: "chantier" },
  { annee: meme("2022"), lieu: meme(""), titre: meme("Ishango Encunter"), detail: { fr: "Festival international du cinéma, avec le film Ngoma", en: "International film festival, with the film Ngoma" }, type: "festival", oeuvre: "ngoma", source: "chantier" },
  { annee: meme("2022"), lieu: ALLEMAGNE, titre: meme("Filmcollage 60x60"), detail: { fr: "Festival international du Filmcollage 60x60, Museum Brot und Kunst", en: "Filmcollage 60x60 international festival, Museum Brot und Kunst" }, type: "festival", oeuvre: null, source: "chantier" },
  { annee: meme("2021"), lieu: KIN, titre: meme("Fil rouge"), detail: { fr: "Exposition au centre culturel Texaf Bilembo, où Peter Miyalu a présenté ses vidéos et installations", en: "Exhibition at the Texaf Bilembo cultural centre, where Peter Miyalu showed his videos and installations" }, type: "exposition", oeuvre: null, source: "chantier" },
  { annee: meme("2020"), lieu: KIN, titre: { fr: "Exposition virtuelle", en: "Virtual exhibition" }, detail: { fr: "Avec Laboratoire Kontempo, Académie des Beaux-Arts", en: "With Laboratoire Kontempo, Académie des Beaux-Arts" }, type: "exposition", oeuvre: null, source: "chantier" },
  { annee: meme("2019"), lieu: KIN, titre: meme("Image en mouvement et créateur en puissance"), detail: { fr: "Collectif SADI, centre culturel Le Mont des arts", en: "SADI collective, Le Mont des arts cultural centre" }, type: "exposition", oeuvre: null, source: "chantier" },
  { annee: meme("2019"), lieu: KIN, titre: meme("Histoire des villes"), detail: meme("Goethe-Institut"), type: "exposition", oeuvre: null, source: "cv" },
  { annee: meme("2019"), lieu: KIN, titre: meme("Documenter le quotidien"), detail: { fr: "Dans le cadre du Festival du film européen en RD Congo, Institut Français", en: "As part of the European Film Festival in DR Congo, Institut Français" }, type: "exposition", oeuvre: null, source: "cv" },
];

export const expositions: Exposition[] = data.map((e) => ({
  ...e,
  image: e.oeuvre ? imageOf(e.oeuvre) : null,
}));
