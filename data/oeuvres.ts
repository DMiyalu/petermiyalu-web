import type { Bilingue, Locale } from "@/i18n/config";
import { imagesOf, type Img } from "./images";

export type Categorie = "film" | "video" | "installation" | "performance" | "photographie";

export const filtresOeuvres: (Categorie | "all")[] = ["all", "film", "video", "installation", "performance", "photographie"];

export type Oeuvre = {
  slug: string;
  titre: string;
  /** Nature de l’œuvre (ex. « Film expérimental »). */
  type: Bilingue;
  /** Laisser à null tant que l’artiste n’a pas fourni l’information. */
  annee: string | null;
  duree: Bilingue | null;
  /** Paragraphes séparés par une ligne vide. Null tant que l’artiste n’a pas fourni de texte. */
  description: Bilingue | null;
  categories: Categorie[];
  /** Description des images, complétée par le numéro de l’image. */
  alt: Bilingue;
  cover: Img | null;
  images: Img[];
};

type OeuvreData = Omit<Oeuvre, "cover" | "images">;

const paragraphes = (...p: string[]) => p.join("\n\n");

// Une œuvre = un dossier de public/files/oeuvres/ (Fil rouge, Chorégraphie des villes
// et La danse du matin n’y figurent pas : elles restent dans Expositions et la biographie).
// Textes : « TEXTE/Document sans titre (3).pdf » et « Cartel Qualifié.docx », fournis par l’artiste.
// La première œuvre est mise en avant en grand format.
const data: OeuvreData[] = [
  {
    slug: "ngoma",
    titre: "Ngoma",
    type: { fr: "Film expérimental", en: "Experimental film" },
    annee: "2022",
    duree: { fr: "17 minutes", en: "17 minutes" },
    description: {
      fr: paragraphes(
        "Le projet Ngoma puise sa matière dans la mémoire oubliée de Goma. À travers un travail de reconstruction de la mémoire collective, le film explore les récits, les traces et les transformations qui façonnent son identité. Une voix off retraçant l’histoire de Goma dialogue avec des images d’archives de la ville, faisant émerger une réflexion sur les mémoires autochtones et contemporaines, ainsi que sur leur transmission.",
        "L’œuvre met également en scène un geste métaphorique visant à repenser l’espace urbain et à le réinventer en fonction des besoins humains. Cette intervention ouvre une réflexion sur d’autres formes d’habiter la ville et sur la possibilité d’un modèle de développement fondé sur la transformation écologique et la durabilité.",
        "Réalisé en mars 2022 à Goma, le projet a notamment impliqué des enfants ayant vécu les conséquences de l’éruption du volcan Nyiragongo en mai 2021. Leur participation inscrit l’œuvre dans une expérience collective de la catastrophe, de la résilience et de la reconstruction.",
      ),
      en: paragraphes(
        "Ngoma draws its material from the forgotten memory of Goma. By reconstructing collective memory, the film explores the stories, traces and transformations that shape the city’s identity. A voice-over recounting the history of Goma converses with archival images of the city, giving rise to a reflection on Indigenous and contemporary memories and on how they are passed on.",
        "The work also stages a metaphorical gesture that seeks to rethink urban space and reinvent it around human needs. This intervention opens a reflection on other ways of inhabiting the city and on the possibility of a development model grounded in ecological transformation and sustainability.",
        "Made in Goma in March 2022, the project involved children who had lived through the aftermath of the Nyiragongo volcano eruption in May 2021. Their participation places the work within a collective experience of disaster, resilience and reconstruction.",
      ),
    },
    categories: ["film"],
    alt: { fr: "Ngoma, photogramme du film", en: "Ngoma, film still" },
  },
  {
    slug: "urban-rythms",
    titre: "Urban Rythms",
    type: { fr: "Série photographique", en: "Photographic series" },
    annee: null,
    duree: null,
    description: {
      fr: paragraphes(
        "Urban Rythms est une série photographique qui explore les espaces urbains de Kinshasa. À travers ses rues, ses lieux de rassemblement et ses scènes de vie, elle témoigne de l’énergie, de la diversité et du mouvement qui caractérisent cette métropole en constante transformation. La série s’accompagne d’une création sonore inspirée de l’atmosphère de la ville, mêlant conversations, klaxons, cris des vendeurs, musiques et autres sonorités du quotidien.",
        "L’association de l’image et du son propose une expérience immersive de Kinshasa, invitant le spectateur non seulement à regarder la ville, mais aussi à l’écouter et à la ressentir.",
      ),
      en: paragraphes(
        "Urban Rythms is a photographic series exploring the urban spaces of Kinshasa. Through its streets, gathering places and scenes of everyday life, it bears witness to the energy, diversity and movement of a metropolis in constant transformation. The series is accompanied by a sound piece inspired by the atmosphere of the city, blending conversations, car horns, street vendors’ calls, music and other everyday sounds.",
        "Bringing image and sound together, the work offers an immersive experience of Kinshasa, inviting viewers not only to look at the city, but also to listen to it and feel it.",
      ),
    },
    categories: ["photographie"],
    alt: { fr: "Urban Rythms, photographie de rue à Kinshasa", en: "Urban Rythms, street photography in Kinshasa" },
  },
  {
    slug: "mutilation",
    titre: "Mutilation",
    type: { fr: "Installation vidéo", en: "Video installation" },
    annee: "2020",
    duree: { fr: "8 minutes en boucle", en: "8-minute loop" },
    description: {
      fr: paragraphes(
        "Cette installation vidéo met en scène un rituel de rasage interprété par l’artiste. À travers ce geste, le rasage du corps devient une métaphore de la mutilation collective, évoquant l’influence persistante de l’héritage colonial sur les façons de penser et de se représenter le monde.",
        "L’installation se compose d’écrans miroirs et de plusieurs téléviseurs diffusant différentes séquences vidéo. Certains écrans présentent des images de l’artiste accompagnées de messages explicites, tandis que d’autres diffusent des images du fleuve. Le dispositif crée un dialogue entre le corps, le reflet et les images en mouvement, invitant le spectateur à se confronter à sa propre image et aux symboles qui traversent l’œuvre.",
      ),
      en: paragraphes(
        "This video installation stages a shaving ritual performed by the artist. Through this gesture, the shaving of the body becomes a metaphor for collective mutilation, evoking the lasting influence of the colonial legacy on ways of thinking and of picturing the world.",
        "The installation is made up of mirror screens and several television sets playing different video sequences. Some screens show images of the artist with explicit messages, while others show images of the river. The setup creates a dialogue between the body, its reflection and moving images, inviting viewers to confront their own image and the symbols running through the work.",
      ),
    },
    categories: ["video", "installation"],
    alt: {
      fr: "Mutilation, installation vidéo avec écrans et téléviseurs",
      en: "Mutilation, video installation with screens and television sets",
    },
  },
  {
    slug: "serie-photo-qualifie",
    titre: "Qualifié",
    type: { fr: "Photographie et estampe numérique", en: "Photography and digital print" },
    annee: null,
    duree: null,
    description: {
      fr: paragraphes(
        "Ce projet de création s’inscrit dans une réflexion artistique sur les parcours migratoires et les dispositifs administratifs qui encadrent les corps en mouvement. Nourri par mon expérience d’étudiant étranger, il met en lumière les mécanismes contemporains de classification, d’évaluation et de hiérarchisation des individus, tout en révélant certaines continuités avec des systèmes historiques de contrôle.",
        "Au centre du dispositif, un autoportrait me représente portant une plaque en cuivre gravée du mot QUALIFIÉ. Ce matériau évoque à la fois l’histoire de l’exploitation minière congolaise et les dispositifs d’identification (badges, plaques) utilisés pour autoriser ou restreindre l’accès. Le terme « qualifié », issu du vocabulaire de l’immigration canadienne, interroge les critères d’admissibilité imposés aux personnes migrantes.",
        "Cette image dialogue avec une série de portraits photographiques inspirés du format passeport, représentant des personnes issues de l’immigration. Traités de manière frontale, ces portraits questionnent la réduction de l’identité à une image normative. Chacun est marqué par une empreinte visuelle évoquant un tampon administratif, symbole des processus de validation ou de refus. L’ensemble met en tension visibilité, contrôle et légitimité, transformant chaque image en document à la fois intime et politique.",
      ),
      en: paragraphes(
        "This project is part of an artistic reflection on migration journeys and on the administrative systems that govern bodies in motion. Drawing on my experience as an international student, it sheds light on the contemporary mechanisms by which individuals are classified, assessed and ranked, while revealing certain continuities with historical systems of control.",
        "At the heart of the work, a self-portrait shows me wearing a copper plate engraved with the word QUALIFIÉ (“qualified”). The material evokes both the history of Congolese mining and the identification devices (badges, plates) used to grant or restrict access. The term “qualified”, taken from the vocabulary of Canadian immigration, questions the eligibility criteria imposed on migrants.",
        "This image is in dialogue with a series of photographic portraits inspired by the passport format, depicting people with immigrant backgrounds. Shot head-on, these portraits question the reduction of identity to a normative image. Each one bears a visual mark recalling an administrative stamp, a symbol of approval or rejection. Together, they set visibility, control and legitimacy against one another, turning each image into a document that is both intimate and political.",
      ),
    },
    categories: ["photographie"],
    alt: { fr: "Qualifié, autoportrait en noir et blanc", en: "Qualifié, black-and-white self-portrait" },
  },
  {
    slug: "performance-1",
    titre: "Vide",
    type: { fr: "Performance", en: "Performance" },
    annee: null,
    duree: null,
    description: {
      fr: paragraphes(
        "La performance met en scène un rituel de contrôle dans lequel l’artiste inspecte dix valises disposées devant une chaise vide. Bien qu’elles paraissent vides, leur manipulation évoque le poids invisible des souvenirs, des expériences et des fragments de vie que l’on emporte avec nous.",
        "À travers la répétition des gestes, la performance évoque le déracinement et la nécessité de justifier son parcours, tout en interrogeant ce que l’on transporte et ce que l’on laisse derrière soi.",
      ),
      en: paragraphes(
        "The performance stages a ritual of inspection in which the artist examines ten suitcases set out in front of an empty chair. Although they appear empty, handling them evokes the invisible weight of the memories, experiences and fragments of life we carry with us.",
        "Through repeated gestures, the performance evokes uprooting and the need to justify one’s path, while questioning what we carry and what we leave behind.",
      ),
    },
    categories: ["performance"],
    alt: { fr: "Vide, l’artiste en scène avec des valises", en: "Vide, the artist on stage with suitcases" },
  },
  {
    slug: "performance-2",
    titre: "Ce qui reste sous les ongles",
    type: { fr: "Performance", en: "Performance" },
    annee: null,
    duree: null,
    description: {
      fr: "Ce travail interroge les liens entre l’exploitation minière dans l’est de la République démocratique du Congo et l’industrie technologique mondiale. Il met en lumière le coût humain de l’extraction des ressources indispensables aux technologies contemporaines, souvent au prix de la vie et de l’enfance de jeunes travailleurs dans les mines. À travers le corps et le geste, l’œuvre évoque les traces invisibles de cette exploitation, les responsabilités lointaines et les blessures collectives qui persistent derrière les objets que nous utilisons au quotidien.",
      en: "This work questions the links between mining in the eastern Democratic Republic of the Congo and the global technology industry. It highlights the human cost of extracting the resources that contemporary technologies depend on, often paid with the lives and childhoods of young mine workers. Through the body and gesture, the work evokes the invisible traces of this exploitation, distant responsibilities and the collective wounds that persist behind the objects we use every day.",
    },
    categories: ["performance"],
    alt: {
      fr: "Ce qui reste sous les ongles, performeur devant une projection vidéo",
      en: "Ce qui reste sous les ongles, performer in front of a video projection",
    },
  },
  {
    slug: "performance-3",
    titre: "Présence",
    type: { fr: "Performance de longue durée", en: "Durational performance" },
    annee: null,
    duree: null,
    description: {
      fr: paragraphes(
        "Présence est une performance de longue durée mettant en scène une main enfouie dans le sol, entourée de chaises disposées en cercle. Symbole du travail, de la violence et de la résistance, cette main évoque les différentes formes d’exploitation humaine à travers l’histoire. Elle incarne les traces de vies oubliées et de mémoires ensevelies.",
        "La disposition circulaire invite le public à prendre place autour de cette présence silencieuse, dans un espace de recueillement et de mémoire collective. L’œuvre interroge ainsi la persistance des violences historiques et la transmission des mémoires au-delà des frontières et des générations.",
      ),
      en: paragraphes(
        "Présence is a durational performance featuring a hand buried in the ground, surrounded by chairs arranged in a circle. A symbol of labour, violence and resistance, the hand evokes the many forms of human exploitation throughout history. It embodies the traces of forgotten lives and buried memories.",
        "The circular arrangement invites the audience to sit around this silent presence, in a space of contemplation and collective memory. The work thus questions the persistence of historical violence and the passing on of memory across borders and generations.",
      ),
    },
    categories: ["performance"],
    alt: {
      fr: "Présence, performance avec le public assis en cercle",
      en: "Présence, performance with the audience seated in a circle",
    },
  },
  {
    slug: "tala-ngai",
    titre: "Tala ngai",
    type: { fr: "Photographie", en: "Photography" },
    annee: null,
    duree: null,
    description: null,
    categories: ["photographie"],
    alt: {
      fr: "Tala ngai, portrait photographique entouré de fleurs sur fond noir",
      en: "Tala ngai, photographic portrait surrounded by flowers on a black background",
    },
  },
];

export const oeuvres: Oeuvre[] = data.map((o) => ({ ...o, ...imagesOf(o.slug) }));

export function sousTitre(o: Pick<Oeuvre, "type" | "annee" | "duree">, lang: Locale): string {
  return [o.type[lang], o.annee, o.duree?.[lang]].filter(Boolean).join(" · ");
}
