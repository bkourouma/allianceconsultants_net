import { beforeEach, describe, expect, it, vi } from "vitest";
import { ZodError } from "zod";

const countMock = vi.fn();
const findPostMock = vi.fn();
const findUserMock = vi.fn();
const createPostMock = vi.fn();
const revalidateMock = vi.fn();

vi.mock("@/lib/prisma", () => ({
  prisma: {
    blogPost: { count: (...a: unknown[]) => countMock(...a), findUnique: (...a: unknown[]) => findPostMock(...a) },
    user: { findFirst: (...a: unknown[]) => findUserMock(...a) },
  },
}));
vi.mock("@/lib/admin/blog", () => ({ createBlogPost: (...a: unknown[]) => createPostMock(...a) }));
vi.mock("next/cache", () => ({ revalidateTag: (...a: unknown[]) => revalidateMock(...a) }));

const TOKEN = "k".repeat(40);
const { GET, POST } = await import("@/app/api/automation/blog/route");
const { isBlogAutomationAuthorized } = await import("@/lib/blog-automation");

let ipCounter = 0;
const req = (method: "GET" | "POST", opts: { token?: string | null; body?: unknown; ip?: string } = {}) =>
  new Request("http://localhost/api/automation/blog", {
    method,
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": opts.ip ?? `10.1.0.${(ipCounter += 1)}`,
      ...(opts.token === null ? {} : { Authorization: `Bearer ${opts.token ?? TOKEN}` }),
    },
    body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
  });

beforeEach(() => {
  vi.clearAllMocks();
  process.env.BLOG_AUTOMATION_TOKEN = TOKEN;
  process.env.NEXT_PUBLIC_SITE_URL = "https://allianceconsultants.net";
  findUserMock.mockResolvedValue({ id: "admin-1" });
  findPostMock.mockResolvedValue(null);
  createPostMock.mockResolvedValue({ id: "p1", slug: "guide-ged" });
});

describe("isBlogAutomationAuthorized", () => {
  it("est fermé sans jeton configuré ou avec un jeton trop court", () => {
    expect(isBlogAutomationAuthorized(`Bearer ${TOKEN}`, null)).toBe(false);
    expect(isBlogAutomationAuthorized("Bearer court", "court")).toBe(false);
  });
  it("n'accepte que le schéma Bearer avec le bon jeton", () => {
    expect(isBlogAutomationAuthorized(`Bearer ${TOKEN}`, TOKEN)).toBe(true);
    expect(isBlogAutomationAuthorized(`bearer ${TOKEN}`, TOKEN)).toBe(true);
    expect(isBlogAutomationAuthorized(TOKEN, TOKEN)).toBe(false);
    expect(isBlogAutomationAuthorized(`Bearer ${"x".repeat(40)}`, TOKEN)).toBe(false);
    expect(isBlogAutomationAuthorized(null, TOKEN)).toBe(false);
  });
});

describe("GET /api/automation/blog", () => {
  it("refuse sans jeton ou avec un mauvais jeton, accepte avec le bon", async () => {
    expect((await GET(req("GET", { token: null }))).status).toBe(401);
    expect((await GET(req("GET", { token: "z".repeat(40) }))).status).toBe(401);
    countMock.mockResolvedValue(7);
    const ok = await GET(req("GET"));
    expect(ok.status).toBe(200);
    expect(await ok.json()).toEqual({ ok: true, published: 7 });
  });
  it("reste fermé quand la variable n'est pas définie", async () => {
    delete process.env.BLOG_AUTOMATION_TOKEN;
    expect((await GET(req("GET"))).status).toBe(401);
  });
});

describe("POST /api/automation/blog", () => {
  const body = { title: "Guide pratique : archivage électronique", slug: "guide-ged", excerpt: "x".repeat(80), bodyHtml: "<p>" + "a".repeat(300) + "</p>" };

  it("refuse sans jeton et n'écrit rien", async () => {
    expect((await POST(req("POST", { token: null, body }))).status).toBe(401);
    expect(createPostMock).not.toHaveBeenCalled();
  });
  it("crée l'article publié, avec le premier administrateur comme auteur, et invalide le cache du blog", async () => {
    const res = await POST(req("POST", { body }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, id: "p1", slug: "guide-ged", url: "https://allianceconsultants.net/blog/guide-ged" });
    expect(createPostMock).toHaveBeenCalledWith(expect.objectContaining({ status: "PUBLISHED", slug: "guide-ged" }), "admin-1");
    expect(revalidateMock).toHaveBeenCalledWith("blog");
  });
  it("ne duplique pas un slug déjà publié (reprise après coupure)", async () => {
    findPostMock.mockResolvedValue({ id: "p0", slug: "guide-ged" });
    const res = await POST(req("POST", { body }));
    expect(await res.json()).toMatchObject({ ok: true, duplicate: true, id: "p0" });
    expect(createPostMock).not.toHaveBeenCalled();
  });
  it("renvoie 400 avec le détail quand le schéma refuse l'article", async () => {
    createPostMock.mockRejectedValue(new ZodError([{ code: "custom", message: "trop court", path: ["excerpt"] }]));
    const res = await POST(req("POST", { body }));
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ ok: false, errors: { excerpt: "trop court" } });
  });
  it("refuse un corps qui n'est pas un objet JSON et signale l'absence d'auteur", async () => {
    expect((await POST(req("POST", { body: ["x"] }))).status).toBe(400);
    findUserMock.mockResolvedValue(null);
    expect((await POST(req("POST", { body }))).status).toBe(500);
  });
  it("limite le débit par adresse", async () => {
    const ip = "10.9.9.9";
    let last = 200;
    for (let i = 0; i < 21; i += 1) last = (await POST(req("POST", { body, ip }))).status;
    expect(last).toBe(429);
  });
});
