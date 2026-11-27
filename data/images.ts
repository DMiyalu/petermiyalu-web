import manifest from "./images-manifest.json";

export type Img = { src: string; width: number; height: number };

type ManifestEntry = { slug: string; cover: Img | null; images: Img[] };

const bySlug = new Map<string, ManifestEntry>(
  (manifest.oeuvres as ManifestEntry[]).map((o) => [o.slug, o]),
);

export function imagesOf(slug: string): { cover: Img | null; images: Img[] } {
  const entry = bySlug.get(slug);
  return { cover: entry?.cover ?? null, images: entry?.images ?? [] };
}

/** Image n de l’œuvre : 0 = couverture, 1 = <slug>-01, etc. */
export function imageOf(slug: string, index = 0): Img | null {
  const { cover, images } = imagesOf(slug);
  return index === 0 ? cover : (images[index - 1] ?? null);
}

export const portraits: Img[] = manifest.profil.map(({ src, width, height }) => ({ src, width, height }));

const sansSource = ({ src, width, height }: Img): Img => ({ src, width, height });

/** Photo de la section À propos (Photo portrait/official.JPG). */
export const portraitOfficiel: Img | null = manifest.official ? sansSource(manifest.official) : null;

/** Images du carrousel du hero (dossier « For carrousel »). */
export const carrousel: Img[] = manifest.carrousel.map(sansSource);

/** Cadrage dans une vignette recadrée : portrait → haut (la tête reste visible), paysage → centre. */
export const cadrage = (img: Img) => (img.height > img.width ? "object-top" : "object-center");
