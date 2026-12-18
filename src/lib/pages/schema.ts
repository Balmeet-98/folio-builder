import { z } from "zod";

export const RESERVED_SLUGS = [
  "login",
  "signup",
  "verify-otp",
  "forgot-password",
  "reset-password",
  "dashboard",
  "auth",
  "api",
  "admin",
  "settings",
  "pricing",
  "privacy",
  "terms",
  "favicon.ico",
] as const;

export const pageSlugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "URL handle must be at least 2 characters")
  .max(48, "URL handle must be 48 characters or fewer")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers, and single hyphens only"
  )
  .refine(
    (val) => !(RESERVED_SLUGS as readonly string[]).includes(val),
    "This URL handle is reserved"
  );

export const pageThemeSchema = z.enum(["sky", "sage", "sand", "slate"]);
export type PageThemeKey = z.infer<typeof pageThemeSchema>;

export const SECTION_IDS = [
  "hero",
  "about",
  "services",
  "showcase",
  "process",
  "testimonials",
  "faq",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];
export const sectionIdSchema = z.enum(SECTION_IDS);

// 1. HERO SECTION
export const heroLayoutSchema = z.enum(["editorial", "centered", "minimal"]);
export type HeroLayout = z.infer<typeof heroLayoutSchema>;

export const heroCtaTypeSchema = z.enum([
  "whatsapp",
  "phone",
  "email",
  "contact",
  "url",
]);
export type HeroCtaType = z.infer<typeof heroCtaTypeSchema>;

export const heroDataSchema = z.object({
  badge: z.string().max(80).default(""),
  headline: z.string().min(1, "Headline is required").max(160),
  subheadline: z.string().max(360).default(""),
  primaryCtaLabel: z.string().max(40).default("Get in touch"),
  primaryCtaType: heroCtaTypeSchema.default("whatsapp"),
  primaryCtaUrl: z.string().max(300).default(""),
  secondaryCtaLabel: z.string().max(40).default("View offerings"),
  coverImageUrl: z.string().max(500).default(""),
  highlights: z.array(z.string().max(48)).max(4).default([]),
});

export const heroSectionSchema = z.object({
  enabled: z.literal(true).default(true),
  layout: heroLayoutSchema.default("editorial"),
  data: heroDataSchema,
});

// 2. ABOUT & CREDENTIALS SECTION
export const aboutLayoutSchema = z.enum(["split", "pillars", "founder"]);
export type AboutLayout = z.infer<typeof aboutLayoutSchema>;

export const credentialItemSchema = z.object({
  id: z.string(),
  value: z.string().max(40),
  label: z.string().max(80),
  detail: z.string().max(160).default(""),
});

export const aboutDataSchema = z.object({
  eyebrow: z.string().max(48).default("About & Practice"),
  heading: z.string().max(140).default(""),
  body: z.string().max(900).default(""),
  founderName: z.string().max(80).default(""),
  founderRole: z.string().max(80).default(""),
  credentials: z.array(credentialItemSchema).max(6).default([]),
});

export const aboutSectionSchema = z.object({
  enabled: z.boolean().default(true),
  layout: aboutLayoutSchema.default("split"),
  data: aboutDataSchema,
});

// 3. SERVICES & OFFERINGS SECTION
export const servicesLayoutSchema = z.enum(["list", "cards", "menu"]);
export type ServicesLayout = z.infer<typeof servicesLayoutSchema>;

export const serviceItemSchema = z.object({
  id: z.string(),
  title: z.string().max(100),
  description: z.string().max(280).default(""),
  price: z.string().max(48).default(""),
  tag: z.string().max(48).default(""),
  featured: z.boolean().default(false),
});

export const servicesDataSchema = z.object({
  eyebrow: z.string().max(48).default("Services & Offerings"),
  heading: z.string().max(140).default(""),
  subheading: z.string().max(280).default(""),
  items: z.array(serviceItemSchema).max(16).default([]),
});

export const servicesSectionSchema = z.object({
  enabled: z.boolean().default(true),
  layout: servicesLayoutSchema.default("list"),
  data: servicesDataSchema,
});

// 4. SHOWCASE / SELECTED WORK SECTION
export const showcaseLayoutSchema = z.enum(["cards", "featured", "index"]);
export type ShowcaseLayout = z.infer<typeof showcaseLayoutSchema>;

export const showcaseItemSchema = z.object({
  id: z.string(),
  title: z.string().max(100),
  tag: z.string().max(48).default(""),
  description: z.string().max(300).default(""),
  outcome: z.string().max(80).default(""),
  imageUrl: z.string().max(500).default(""),
});

export const showcaseDataSchema = z.object({
  eyebrow: z.string().max(48).default("Selected Work"),
  heading: z.string().max(140).default(""),
  subheading: z.string().max(280).default(""),
  items: z.array(showcaseItemSchema).max(12).default([]),
});

export const showcaseSectionSchema = z.object({
  enabled: z.boolean().default(true),
  layout: showcaseLayoutSchema.default("cards"),
  data: showcaseDataSchema,
});

// 5. PROCESS / HOW WE WORK SECTION
export const processLayoutSchema = z.enum(["cards", "timeline", "strip"]);
export type ProcessLayout = z.infer<typeof processLayoutSchema>;

export const processStepSchema = z.object({
  id: z.string(),
  title: z.string().max(100),
  description: z.string().max(260).default(""),
  duration: z.string().max(40).default(""),
});

export const processDataSchema = z.object({
  eyebrow: z.string().max(48).default("How We Work"),
  heading: z.string().max(140).default(""),
  subheading: z.string().max(280).default(""),
  steps: z.array(processStepSchema).max(6).default([]),
});

export const processSectionSchema = z.object({
  enabled: z.boolean().default(false),
  layout: processLayoutSchema.default("cards"),
  data: processDataSchema,
});

// 6. TESTIMONIALS / CLIENT PROOF SECTION
export const testimonialsLayoutSchema = z.enum([
  "cards",
  "spotlight",
  "minimal",
]);
export type TestimonialsLayout = z.infer<typeof testimonialsLayoutSchema>;

export const testimonialItemSchema = z.object({
  id: z.string(),
  quote: z.string().max(420),
  author: z.string().max(80),
  role: z.string().max(80).default(""),
});

export const testimonialsDataSchema = z.object({
  eyebrow: z.string().max(48).default("Client Notes"),
  heading: z.string().max(140).default(""),
  items: z.array(testimonialItemSchema).max(8).default([]),
});

export const testimonialsSectionSchema = z.object({
  enabled: z.boolean().default(false),
  layout: testimonialsLayoutSchema.default("cards"),
  data: testimonialsDataSchema,
});

// 7. FAQ SECTION
export const faqLayoutSchema = z.enum(["accordion", "columns", "split"]);
export type FaqLayout = z.infer<typeof faqLayoutSchema>;

export const faqItemSchema = z.object({
  id: z.string(),
  question: z.string().max(180),
  answer: z.string().max(600),
});

export const faqDataSchema = z.object({
  eyebrow: z.string().max(48).default("Common Questions"),
  heading: z.string().max(140).default(""),
  subheading: z.string().max(260).default(""),
  items: z.array(faqItemSchema).max(12).default([]),
});

export const faqSectionSchema = z.object({
  enabled: z.boolean().default(true),
  layout: faqLayoutSchema.default("accordion"),
  data: faqDataSchema,
});

// 8. CONTACT, HOURS & LOCATION SECTION
export const contactLayoutSchema = z.enum(["split", "tiles", "band"]);
export type ContactLayout = z.infer<typeof contactLayoutSchema>;

export const hoursItemSchema = z.object({
  id: z.string(),
  days: z.string().max(48),
  time: z.string().max(48),
});

export const contactDataSchema = z.object({
  eyebrow: z.string().max(48).default("Direct Contact & Hours"),
  heading: z.string().max(140).default(""),
  subheading: z.string().max(260).default(""),
  phone: z.string().max(40).default(""),
  whatsapp: z.string().max(40).default(""),
  email: z.string().max(120).default(""),
  address: z.string().max(200).default(""),
  mapUrl: z.string().max(400).default(""),
  hours: z.array(hoursItemSchema).max(7).default([]),
});

export const contactSectionSchema = z.object({
  enabled: z.boolean().default(true),
  layout: contactLayoutSchema.default("split"),
  data: contactDataSchema,
});

// FULL SECTIONS RECORD
export const pageSectionsSchema = z.object({
  hero: heroSectionSchema,
  about: aboutSectionSchema,
  services: servicesSectionSchema,
  showcase: showcaseSectionSchema,
  process: processSectionSchema,
  testimonials: testimonialsSectionSchema,
  faq: faqSectionSchema,
  contact: contactSectionSchema,
});

export type PageSections = z.infer<typeof pageSectionsSchema>;

export const savePageInputSchema = z.object({
  slug: pageSlugSchema,
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters")
    .max(90, "Business name is too long"),
  category: z.string().trim().max(80).default(""),
  tagline: z.string().trim().max(180).default(""),
  theme: pageThemeSchema.default("sky"),
  isPublished: z.boolean().default(false),
  sectionOrder: z.array(sectionIdSchema).min(1),
  sections: pageSectionsSchema,
});

export type SavePageInput = z.infer<typeof savePageInputSchema>;

export interface BusinessPageRecord extends SavePageInput {
  id?: string;
  userId: string;
  updatedAt?: string;
  storageMode: "database" | "metadata_fallback";
}
