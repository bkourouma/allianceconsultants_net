import { z } from "zod";

export const MenuItemSchema = z.object({
  label: z.string().min(2).max(40),
  href: z.string().min(1),
  primary: z.boolean().optional(),
});

export const SiteSettingsSchema = z.object({
  brand: z.object({
    name: z.string().min(2),
    alternateName: z.string().optional(),
    tagline: z.string().min(10).max(200),
    logoUrl: z.string().min(1),
    foundingYear: z.number().int().min(1900).max(2100),
  }),
  contact: z.object({
    email: z.string().email(),
    phones: z
      .array(z.string().regex(/^\+[\d\s]{6,30}\d$/))
      .min(1),
    whatsapp: z
      .string()
      .regex(/^\+[\d\s]{6,30}\d$/)
      .nullable()
      .optional(),
    address: z.object({
      street: z.string().min(2),
      city: z.string().min(2),
      country: z.string().length(2),
      postOfficeBox: z.string().min(2).nullable().optional(),
    }),
  }),
  social: z.object({
    linkedin: z.string().url().nullable().optional(),
    facebook: z.string().url().nullable().optional(),
    youtube: z.string().url().nullable().optional(),
    x: z.string().url().nullable().optional(),
  }),
  primaryMenu: z.array(MenuItemSchema).min(1),
  footerMenu: z.record(z.string(), z.array(MenuItemSchema)),
});

export const CtaSchema = z
  .object({
    label: z.string().min(2).max(40),
    intent: z
      .enum(["demo", "contact", "training", "automation", "diagnostic"])
      .optional(),
    href: z.string().optional(),
    primary: z.boolean().optional(),
  })
  .refine((c) => c.intent || c.href, {
    message: "CTA must have either intent or href",
  });

export const HomepageSchema = z.object({
  seoTitle: z.string().min(10).max(60),
  seoDescription: z.string().min(50).max(160),
  ogImage: z.string().optional(),
  hero: z.object({
    title: z.string().min(10),
    subtitle: z.string().min(20),
    ctas: z.array(CtaSchema).min(1).max(3),
    reassuranceBadges: z.array(z.string()).min(6),
  }),
  solutionsSection: z.object({
    title: z.string().min(2),
    intro: z.string().optional(),
  }),
  guidesSection: z
    .object({
      title: z.string().min(2),
      intro: z.string().optional(),
      /** Slugs d'articles de blog ; seuls ceux qui existent et sont publiés s'affichent. */
      slugs: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1).max(6),
    })
    .optional(),
  aiSection: z.object({
    title: z.string().min(2),
    bullets: z.array(z.string()).min(5),
    ctaLabel: z.string().min(2),
  }),
  trainingsSection: z.object({
    title: z.string(),
    intro: z.string().optional(),
    modalities: z.array(z.string()).length(3),
  }),
  referencesSection: z.object({
    title: z.string(),
    history: z.array(z.object({ year: z.number(), label: z.string() })),
  }),
  techSection: z.object({
    title: z.string(),
    stack: z.array(z.string()).min(3),
    methodSummary: z.string(),
  }),
  finalCta: z.object({
    title: z.string().min(10),
    label: z.string().min(2),
  }),
});

export const SolutionSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .max(60),
  name: z.string().min(2).max(80),
  category: z.string().min(2),
  shortDescription: z.string().min(20).max(220),
  mainBenefit: z.string().min(10).max(160),
  iconKey: z.string().optional(),
  homepageOrder: z.number().int().min(0),
  showOnHomepage: z.boolean(),
  externalUrl: z.string().url().nullable().optional(),
  seoTitle: z.string().min(10).max(60).optional(),
  seoDescription: z.string().min(50).max(160).optional(),
  ogImage: z.string().optional(),
});

// ============================================================================
// SolutionDetail — schéma étendu pour les pages /solutions/[slug]
// (feature 001-pages-corporate-solutions). Compose SolutionSchema afin de
// garder une seule source de vérité par MDX et la rétrocompat homepage.
// ============================================================================

export const SolutionLeadIntentSchema = z.enum([
  "demo",
  "contact",
  "training",
  "automation",
  "diagnostic",
]);

export const SolutionHeroCtaSchema = z.object({
  label: z.string().min(2).max(40),
  intent: SolutionLeadIntentSchema,
  fromBlock: z.string().max(60).optional(),
});

export const SolutionHeroSecondaryCtaSchema = z.object({
  label: z.string().min(2).max(40),
  href: z.string().regex(/^(https?:\/\/|\/|#)/),
  intent: SolutionLeadIntentSchema.optional(),
});

export const SolutionHeroImageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(4).max(160),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const SolutionHeroSchema = z.object({
  headline: z.string().min(10).max(120),
  tagline: z.string().min(10).max(200),
  primaryCta: SolutionHeroCtaSchema,
  secondaryCta: SolutionHeroSecondaryCtaSchema.optional(),
  image: SolutionHeroImageSchema.optional(),
});

export const TargetAudienceItemSchema = z.object({
  label: z.string().min(2).max(60),
  description: z.string().min(2).max(240),
});

export const SolutionFeatureSchema = z.object({
  title: z.string().min(2).max(80),
  description: z.string().min(2).max(240),
});

export const SolutionFeatureGroupSchema = z.object({
  title: z.string().min(2).max(80),
  features: z.array(SolutionFeatureSchema).min(3),
});

export const SolutionBenefitSchema = z.object({
  title: z.string().min(2).max(80),
  description: z.string().min(2).max(240),
  metric: z.string().min(1).max(40).optional(),
});

export const SolutionUseCaseSchema = z.object({
  title: z.string().min(2).max(80),
  summary: z.string().min(2).max(400),
});

export const ProofLogoSchema = z.object({
  name: z.string().min(2),
  src: z.string().min(1),
  alt: z.string().min(4),
});

export const ProofStatSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(2),
});

export const ProofTestimonialSchema = z.object({
  quote: z.string().min(10).max(400),
  author: z.string().min(2),
  role: z.string().optional(),
  organization: z.string().optional(),
});

export const SolutionProofSchema = z.object({
  logos: z.array(ProofLogoSchema).optional(),
  stats: z.array(ProofStatSchema).optional(),
  testimonials: z.array(ProofTestimonialSchema).optional(),
});

export const FaqEntrySchema = z.object({
  question: z.string().min(10).max(200),
  answer: z.string().min(10).max(1000),
});

export const RelatedSolutionSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/).max(60),
  differentiator: z.string().min(10).max(200),
});

export const SolutionProductLinkSchema = z.object({
  label: z.string().min(2).max(40),
  href: z.string().regex(/^https?:\/\//),
});

export const SolutionComparisonPointSchema = z.object({
  label: z.string().min(2).max(80),
  text: z.string().min(10).max(400),
});

/** Section « face à un tableur / un logiciel généraliste » (facultative). */
export const SolutionComparisonSchema = z.object({
  title: z.string().min(10).max(120),
  intro: z.string().min(10).max(300).optional(),
  points: z.array(SolutionComparisonPointSchema).min(2).max(5),
});

/** Section éditoriale facultative (paragraphes thématiques, focus métier). */
export const SolutionSectionSchema = z.object({
  title: z.string().min(2).max(120),
  body: z.string().min(10),
});

export const SolutionDetailSchema = SolutionSchema.extend({
  // SEO promu en obligatoire au niveau page détail
  seoTitle: z.string().min(10).max(60),
  seoDescription: z.string().min(50).max(160),
  hero: SolutionHeroSchema,
  valueProposition: z.string().min(60).max(400),
  targetAudience: z.array(TargetAudienceItemSchema).min(2),
  problemsSolved: z.array(z.string().min(2).max(240)).min(3),
  featureGroups: z.array(SolutionFeatureGroupSchema).min(1),
  benefits: z.array(SolutionBenefitSchema).min(3),
  useCases: z.array(SolutionUseCaseSchema).optional(),
  proof: SolutionProofSchema.optional(),
  faq: z.array(FaqEntrySchema).min(3),
  relatedSolutions: z
    .array(RelatedSolutionSchema)
    .min(2)
    .max(3),
  productLink: SolutionProductLinkSchema.optional(),
  comparison: SolutionComparisonSchema.optional(),
  editorialSections: z.array(SolutionSectionSchema).optional(),
});

export type SolutionLeadIntent = z.infer<typeof SolutionLeadIntentSchema>;
export type SolutionHero = z.infer<typeof SolutionHeroSchema>;
export type SolutionHeroCta = z.infer<typeof SolutionHeroCtaSchema>;
export type TargetAudienceItem = z.infer<typeof TargetAudienceItemSchema>;
export type SolutionFeature = z.infer<typeof SolutionFeatureSchema>;
export type SolutionFeatureGroup = z.infer<typeof SolutionFeatureGroupSchema>;
export type SolutionBenefit = z.infer<typeof SolutionBenefitSchema>;
export type SolutionUseCase = z.infer<typeof SolutionUseCaseSchema>;
export type SolutionProof = z.infer<typeof SolutionProofSchema>;
export type FaqEntry = z.infer<typeof FaqEntrySchema>;
export type RelatedSolution = z.infer<typeof RelatedSolutionSchema>;
export type SolutionComparison = z.infer<typeof SolutionComparisonSchema>;
export type SolutionDetail = z.infer<typeof SolutionDetailSchema>;

export const ServiceSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .max(60),
  title: z.string().min(2).max(80),
  /** H1 de la page de détail si différent du titre court (cartes, fil d'Ariane). */
  h1: z.string().min(10).max(100).optional(),
  shortDescription: z.string().min(20).max(220),
  benefit: z.string().min(10).max(160),
  iconKey: z.string().optional(),
  homepageOrder: z.number().int().min(0),
  showOnHomepage: z.boolean(),
  seoTitle: z.string().min(10).max(60).optional(),
  seoDescription: z.string().min(50).max(160).optional(),
  /**
   * Questions fréquentes (facultatif) : section visible « Questions
   * fréquentes » sur la page + JSON-LD FAQPage. Réponses en texte brut.
   */
  faq: z.array(FaqEntrySchema).min(3).optional(),
});

export const TrainingSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .max(60),
  title: z.string().min(2).max(80),
  shortDescription: z.string().min(20).max(220),
  category: z.string().min(2),
  modalities: z.object({
    presentiel: z.boolean(),
    distanciel: z.boolean(),
    intra: z.boolean(),
  }),
  homepageOrder: z.number().int().min(0),
  showOnHomepage: z.boolean(),
  /** Title de la page, tel quel (sinon `title` + suffixe de marque). */
  seoTitle: z.string().min(10).max(90).optional(),
  /** Mention tarifaire courte affichée dans l'en-tête et la colonne latérale. */
  priceNote: z.string().min(5).max(120).optional(),
  /** Questions fréquentes : section visible + JSON-LD FAQPage. */
  faq: z.array(FaqEntrySchema).min(3).optional(),
});

export const ReferenceSchema = z.object({
  id: z.string().min(1),
  type: z.enum(["LOGO", "TESTIMONIAL", "CASE_STUDY"]),
  clientName: z.string().min(2),
  sector: z.string().optional(),
  logoUrl: z.string().optional(),
  testimonialQuote: z.string().optional(),
  testimonialAuthor: z.string().optional(),
  testimonialRole: z.string().optional(),
  validated: z.boolean(),
  showOnHomepage: z.boolean(),
  homepageOrder: z.number().int().min(0),
});

export type SiteSettings = z.infer<typeof SiteSettingsSchema>;
export type Homepage = z.infer<typeof HomepageSchema>;
export type Solution = z.infer<typeof SolutionSchema>;
export type Service = z.infer<typeof ServiceSchema>;
export type Training = z.infer<typeof TrainingSchema>;
export type Reference = z.infer<typeof ReferenceSchema>;
export type MenuItem = z.infer<typeof MenuItemSchema>;

// ============================================================================
// Assistant IA (feature 003) — content/assistant.json
// Textes éditoriaux de l'assistant : accroche proactive, message d'ouverture,
// réponses rapides et axes de découverte par page. Validé au build.
// ============================================================================

export const AssistantTopicSchema = z.object({
  /** Identifiant de page : chemin sans slash initial ("solutions/cliniquepro"), "home" ou "default". */
  id: z.string().regex(/^(default|home|[a-z0-9-]+(\/[a-z0-9-]+)?)$/),
  kind: z.enum(["default", "home", "section", "solution", "service", "training"]),
  /** Libellé utilisé dans les prompts ("CliniquePro", "nos services"). */
  label: z.string().min(2).max(60),
  /** Ligne de réseau (couleur d'accent) — facultatif. */
  line: z
    .enum(["docupro", "medicpro", "cliniquepro", "immotopia", "annonces", "ecole", "academie"])
    .optional(),
  /** Bulle d'accroche proactive, affichée après quelques actions du visiteur. */
  nudge: z.string().min(20).max(140),
  /** Premier message de l'assistant lorsque le visiteur ouvre la conversation depuis cette page. */
  opener: z.string().min(40).max(420),
  /** Réponses rapides proposées sous le message d'ouverture. */
  replies: z.array(z.string().min(2).max(40)).min(2).max(4),
  /** Axes de découverte transmis au modèle (jamais affichés au visiteur). */
  focus: z.string().min(20).max(600),
});

export const AssistantConfigSchema = z
  .object({
    name: z.string().min(2).max(40),
    /** URL Calendly de prise de rendez-vous (https://calendly.com/…). `null` : repli sur le formulaire de contact. */
    calendlyUrl: z
      .string()
      .url()
      .regex(/^https:\/\/calendly\.com\//, "L'URL doit commencer par https://calendly.com/")
      .nullable(),
    topics: z.array(AssistantTopicSchema).min(2),
  })
  .refine((c) => c.topics.some((t) => t.id === "default"), {
    message: 'Il faut un sujet "default"',
  })
  .refine((c) => new Set(c.topics.map((t) => t.id)).size === c.topics.length, {
    message: "Identifiants de sujet dupliqués",
  });

export type AssistantTopic = z.infer<typeof AssistantTopicSchema>;
export type AssistantConfig = z.infer<typeof AssistantConfigSchema>;
