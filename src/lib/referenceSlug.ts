import { slugify } from "@/lib/slug";

const ID_AT_END = /(?:^|-)(c[a-z0-9]{24})$/;

/**
 * Chemin public d'une référence : `/references/<client>-<projet>-<id>`.
 * L'identifiant reste en suffixe pour retrouver la fiche sans changer la base.
 */
export function referencePath(ref: {
  id: string;
  companyName: string;
  projectTitle: string;
}): string {
  // URL ≤ 115 caractères : « /references/ » (12) + partie lisible + « - » + id (25).
  const full = slugify(`${ref.companyName} ${ref.projectTitle}`);
  const cut = full.slice(0, 70);
  const lastDash = cut.lastIndexOf("-");
  const readable =
    full.length > 70 && lastDash > 30 ? cut.slice(0, lastDash) : cut;
  return `/references/${readable ? `${readable}-` : ""}${ref.id}`;
}

/** Extrait l'identifiant d'un segment d'URL (ancienne forme `<id>` ou nouvelle forme). */
export function referenceIdFromParam(param: string): string {
  return ID_AT_END.exec(param)?.[1] ?? param;
}
