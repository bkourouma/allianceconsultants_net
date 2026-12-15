import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Accès automatisé à la publication d'articles (POST /api/automation/blog), pour l'outil de supervision SEO.
 *
 * Authentification par jeton porteur (`Authorization: Bearer …`) comparé en temps constant à `BLOG_AUTOMATION_TOKEN`.
 * Sans variable (ou variable de moins de 32 caractères) l'accès est FERMÉ : aucune requête n'est acceptée.
 */
export const BLOG_AUTOMATION_MIN_TOKEN_LENGTH = 32;

const digest = (value: string) => createHash("sha256").update(value).digest();

export function isBlogAutomationAuthorized(
  authorization: string | null,
  token: string | null | undefined = process.env.BLOG_AUTOMATION_TOKEN,
): boolean {
  const expected = (token ?? "").trim();
  if (expected.length < BLOG_AUTOMATION_MIN_TOKEN_LENGTH) return false;
  const match = /^Bearer\s+(\S+)$/i.exec((authorization ?? "").trim());
  if (!match) return false;
  return timingSafeEqual(digest(match[1]), digest(expected));
}

export function blogPostUrl(slug: string, siteUrl: string | undefined = process.env.NEXT_PUBLIC_SITE_URL): string {
  const base = (siteUrl ?? "https://allianceconsultants.net").replace(/\/+$/, "");
  return `${base}/blog/${slug}`;
}
