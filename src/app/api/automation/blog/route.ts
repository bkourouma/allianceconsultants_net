import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { ZodError } from "zod";
import { prisma } from "@/lib/prisma";
import { createBlogPost } from "@/lib/admin/blog";
import { blogPostUrl, isBlogAutomationAuthorized } from "@/lib/blog-automation";
import { consumeRateLimit, getClientIpFromHeaders } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const unauthorized = () => NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });

/** Vérification d'accès et état du blog (sans effet de bord) : l'outil l'appelle avant de rédiger un article. */
export async function GET(req: Request) {
  if (!isBlogAutomationAuthorized(req.headers.get("authorization"))) return unauthorized();
  const published = await prisma.blogPost.count({ where: { status: "PUBLISHED" } });
  return NextResponse.json({ ok: true, published }, { headers: { "Cache-Control": "no-store" } });
}

/**
 * Crée un article publié (statut PUBLISHED par défaut). Même schéma de validation et même nettoyage du HTML que le back-office.
 * Rejouer la requête avec le même slug ne crée pas de doublon : l'article existant est renvoyé (`duplicate: true`).
 */
export async function POST(req: Request) {
  if (!isBlogAutomationAuthorized(req.headers.get("authorization"))) return unauthorized();

  const limit = consumeRateLimit({
    bucket: "blog-automation",
    identifier: getClientIpFromHeaders(req.headers),
    max: 20,
    windowMs: 60 * 60 * 1000,
  });
  if (!limit.allowed) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }
  const input: Record<string, unknown> = { status: "PUBLISHED", ...(body as Record<string, unknown>) };

  if (typeof input.slug === "string" && input.slug.trim()) {
    const existing = await prisma.blogPost.findUnique({ where: { slug: input.slug.trim() }, select: { id: true, slug: true } });
    if (existing) {
      return NextResponse.json({ ok: true, duplicate: true, id: existing.id, slug: existing.slug, url: blogPostUrl(existing.slug) });
    }
  }

  const author = await prisma.user.findFirst({ where: { role: "ADMIN" }, orderBy: { createdAt: "asc" }, select: { id: true } });
  if (!author) return NextResponse.json({ ok: false, error: "no_author" }, { status: 500 });

  try {
    const post = await createBlogPost(input, author.id);
    revalidateTag("blog");
    return NextResponse.json({ ok: true, id: post.id, slug: post.slug, url: blogPostUrl(post.slug) });
  } catch (e) {
    if (e instanceof ZodError) {
      const errors: Record<string, string> = {};
      for (const issue of e.issues) errors[issue.path.join(".") || "_root"] = issue.message;
      return NextResponse.json({ ok: false, error: "invalid", errors }, { status: 400 });
    }
    console.error("Blog automation create failed", e);
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
