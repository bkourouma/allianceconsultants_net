import { slugify } from "@/lib/slug";

const ID_AT_END = /(?:^|-)(c[a-z0-9]{24})$/;

/**
 * Longueur maximale de la partie lisible du segment (sans l'identifiant), pour
 * rester sous ~115 caractères par URL (audit « URL trop longues »). L'identifiant
 * de 25 caractères reste intact en suffixe, donc les anciennes adresses restent
 * résolues par `referenceIdFromParam`.
 */
const READABLE_MAX = 60;

/** Coupe un slug à `max` caractères, sur un tiret (pas au milieu d'un mot). */
export function truncateSlug(slug: string, max: number = READABLE_MAX): string {
  if (slug.length <= max) return slug;
  const cut = slug.slice(0, max);
  const lastDash = cut.lastIndexOf("-");
  return (lastDash > 0 ? cut.slice(0, lastDash) : cut).replace(/-+$/, "");
}

/**
 * Chemin public d'une référence : `/references/<client>-<projet>-<id>`.
 * L'identifiant reste en suffixe pour retrouver la fiche sans changer la base.
 */
export function referencePath(ref: {
  id: string;
  companyName: string;
  projectTitle: string;
}): string {
  const readable = truncateSlug(slugify(`${ref.companyName} ${ref.projectTitle}`));
  return `/references/${readable ? `${readable}-` : ""}${ref.id}`;
}

/** Extrait l'identifiant d'un segment d'URL (ancienne forme `<id>` ou nouvelle forme). */
export function referenceIdFromParam(param: string): string {
  return ID_AT_END.exec(param)?.[1] ?? param;
}
