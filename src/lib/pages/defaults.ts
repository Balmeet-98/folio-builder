import {
  SECTION_IDS,
  pageSectionsSchema,
  type PageSections,
  type SavePageInput,
  type SectionId,
} from "./schema";

export interface SectionCatalogMeta {
  id: SectionId;
  name: string;
  shortName: string;
  description: string;
  alwaysOn?: boolean;
  layouts: {
    id: string;
    name: string;
    caption: string;
  }[];
}

export const SECTION_CATALOG_META: Record<SectionId, SectionCatalogMeta> = {
  hero: {
    id: "hero",
    name: "Hero & Primary CTA",
    shortName: "Hero",
    description:
      "Your opening statement, positioning summary, and primary client action.",
    alwaysOn: true,
    layouts: [
      {
        id: "editorial",
        name: "Editorial Split",
        caption: "Left statement + right studio brief card",
      },
      {
        id: "centered",
        name: "Centered Masthead",
        caption: "Symmetric display header + highlight bar",
      },
      {
        id: "minimal",
        name: "Architectural Brief",
        caption: "Monogram badge + ruled executive header",
      },
    ],
  },
  about: {
    id: "about",
    name: "About & Credentials",
    shortName: "About",
    description:
      "Your practice narrative, years of experience, licenses, or key pillars.",
    layouts: [
      {
        id: "split",
        name: "Story + Metrics",
        caption: "Narrative left + 3 credential stat tiles",
      },
      {
        id: "pillars",
        name: "3-Pillar Grid",
        caption: "Headline + 3 tinted strength cards",
      },
      {
        id: "founder",
        name: "Principal Note",
        caption: "Editorial pull-quote + credential chips",
      },
    ],
  },
  services: {
    id: "services",
    name: "Services & Offerings",
    shortName: "Services",
    description:
      "Structured packages, starting prices, retainers, or treatment menus.",
    layouts: [
      {
        id: "list",
        name: "Editorial Ruled List",
        caption: "Numbered rows with right-aligned pricing",
      },
      {
        id: "cards",
        name: "Tiered Cards",
        caption: "Structured package cards with featured badge",
      },
      {
        id: "menu",
        name: "2-Column Menu",
        caption: "Compact dual-column offering sheet",
      },
    ],
  },
  showcase: {
    id: "showcase",
    name: "Selected Work & Spaces",
    shortName: "Showcase",
    description:
      "Past projects, client engagements, case outcomes, or studio spaces.",
    layouts: [
      {
        id: "cards",
        name: "2-Column Cards",
        caption: "Visual preview cards with outcome tags",
      },
      {
        id: "featured",
        name: "Lead Spotlight",
        caption: "Featured case banner + supporting grid",
      },
      {
        id: "index",
        name: "Numbered Index",
        caption: "Crisp typographic rows — great with or without photos",
      },
    ],
  },
  process: {
    id: "process",
    name: "How We Work",
    shortName: "Process",
    description:
      "Walk prospective clients through your engagement steps from first inquiry.",
    layouts: [
      {
        id: "cards",
        name: "Step Cards",
        caption: "Connected numbered cards in a clean grid",
      },
      {
        id: "timeline",
        name: "Split Timeline",
        caption: "Left heading + vertical step sequence",
      },
      {
        id: "strip",
        name: "Ruled Columns",
        caption: "Minimal top-ruled architectural steps",
      },
    ],
  },
  testimonials: {
    id: "testimonials",
    name: "Client Notes & Proof",
    shortName: "Proof",
    description:
      "Selected client feedback and outcomes presented with quiet authority.",
    layouts: [
      {
        id: "cards",
        name: "Quote Cards",
        caption: "Balanced multi-column client quote cards",
      },
      {
        id: "spotlight",
        name: "Lead Pull-Quote",
        caption: "Tinted hero quote + supporting notes",
      },
      {
        id: "minimal",
        name: "Ruled Ledger",
        caption: "Clean editorial quote rows",
      },
    ],
  },
  faq: {
    id: "faq",
    name: "Common Questions",
    shortName: "FAQ",
    description:
      "Answer recurring questions about availability, scope, and booking.",
    layouts: [
      {
        id: "accordion",
        name: "Interactive Accordion",
        caption: "Expandable rows inside a framed card",
      },
      {
        id: "columns",
        name: "2-Column Q&A",
        caption: "All answers open and scannable at once",
      },
      {
        id: "split",
        name: "Editorial Split",
        caption: "Left heading rail + right ruled Q&A list",
      },
    ],
  },
  contact: {
    id: "contact",
    name: "Contact, Hours & Location",
    shortName: "Contact",
    description:
      "One-tap phone, WhatsApp, email, map directions, and opening schedule.",
    layouts: [
      {
        id: "split",
        name: "Action Card + Hours",
        caption: "Direct contact buttons + hours table",
      },
      {
        id: "tiles",
        name: "3-Tile Reach Grid",
        caption: "Direct reach, address, and schedule cards",
      },
      {
        id: "band",
        name: "Closing Banner",
        caption: "Atmospheric closing CTA + compact details",
      },
    ],
  },
};

export function sanitizeSlugCandidate(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);

  return cleaned.length >= 2 ? cleaned : "my-studio";
}

export function createStarterSections(
  businessName: string,
  email?: string
): PageSections {
  const cleanName = businessName.trim() || "Your Studio";

  return pageSectionsSchema.parse({
    hero: {
      enabled: true,
      layout: "editorial",
      data: {
        badge: "Accepting new client inquiries",
        headline: `${cleanName} — thoughtful work, clear communication, and lasting results.`,
        subheadline:
          "We help clients move from initial idea to finished execution with transparent scope, dedicated attention, and zero unnecessary complexity.",
        primaryCtaLabel: "Inquire on WhatsApp",
        primaryCtaType: "contact",
        primaryCtaUrl: "",
        secondaryCtaLabel: "Explore services",
        coverImageUrl: "",
        highlights: [
          "Direct senior attention",
          "Transparent fixed scopes",
          "Reply within 1 business day",
        ],
      },
    },
    about: {
      enabled: true,
      layout: "split",
      data: {
        eyebrow: "About & Practice",
        heading: "Built on clarity, craft, and accountable delivery.",
        body: `${cleanName} combines focused expertise with a calm, structured client experience. Every engagement starts by understanding what actually matters to your outcome—then executing cleanly without agency bloat.`,
        founderName: cleanName,
        founderRole: "Principal & Lead Practice",
        credentials: [
          {
            id: "cred-1",
            value: "8+ yrs",
            label: "Dedicated practice",
            detail: "Consistent track record across private and commercial work.",
          },
          {
            id: "cred-2",
            value: "120+",
            label: "Completed engagements",
            detail: "Delivered on clear timelines with direct communication.",
          },
          {
            id: "cred-3",
            value: "24 hr",
            label: "Response standard",
            detail: "Direct answers from the person leading your work.",
          },
        ],
      },
    },
    services: {
      enabled: true,
      layout: "list",
      data: {
        eyebrow: "Services & Offerings",
        heading: "Clear offerings tailored to your scope.",
        subheading:
          "Straightforward starting scopes so you know how we work before reaching out.",
        items: [
          {
            id: "srv-1",
            title: "Initial Consultation & Assessment",
            description:
              "Focused 60-minute diagnostic session with written recommendations and clear next steps.",
            price: "$180",
            tag: "60 min",
            featured: false,
          },
          {
            id: "srv-2",
            title: "Core Full-Scope Engagement",
            description:
              "End-to-end planning, execution, and hands-on delivery tailored to your primary objective.",
            price: "From $1,800",
            tag: "Most requested",
            featured: true,
          },
          {
            id: "srv-3",
            title: "Ongoing Advisory & Retainer",
            description:
              "Dedicated monthly priority access, continuous refinements, and scheduled check-ins.",
            price: "$750 / mo",
            tag: "Monthly",
            featured: false,
          },
        ],
      },
    },
    showcase: {
      enabled: true,
      layout: "cards",
      data: {
        eyebrow: "Selected Work",
        heading: "Recent projects and client outcomes.",
        subheading:
          "A concise look at representative commissions and delivered results.",
        items: [
          {
            id: "work-1",
            title: "Northline Studio Commission",
            tag: "2026 · Full Scope",
            description:
              "Complete direction and execution delivered on a six-week schedule with measurable client uplift.",
            outcome: "Delivered in 6 weeks",
            imageUrl: "",
          },
          {
            id: "work-2",
            title: "Morrow Private Residence",
            tag: "2025 · Advisory & Craft",
            description:
              "Tailored planning, material selection, and end-to-end coordination from concept to handover.",
            outcome: "100% on-budget",
            imageUrl: "",
          },
        ],
      },
    },
    process: {
      enabled: true,
      layout: "cards",
      data: {
        eyebrow: "How We Work",
        heading: "Three considered steps from inquiry to delivery.",
        subheading: "A predictable process that respects your time.",
        steps: [
          {
            id: "step-1",
            title: "Brief & Alignment Call",
            description:
              "We review your goals, timeline, and constraints in a short conversation to confirm fit.",
            duration: "Day 1–2",
          },
          {
            id: "step-2",
            title: "Written Scope & Schedule",
            description:
              "You receive a clear proposal with fixed deliverables, milestones, and transparent pricing.",
            duration: "Week 1",
          },
          {
            id: "step-3",
            title: "Focused Execution & Handover",
            description:
              "We execute the work with regular progress updates and a thorough final walkthrough.",
            duration: "Delivery",
          },
        ],
      },
    },
    testimonials: {
      enabled: false,
      layout: "cards",
      data: {
        eyebrow: "Client Notes",
        heading: "Words from people we have worked with.",
        items: [
          {
            id: "test-1",
            quote:
              "Exceptionally well-organized from our first conversation. Every milestone landed on time and the quality spoke for itself.",
            author: "Claire Vance",
            role: "Founder, Vance & Co.",
          },
          {
            id: "test-2",
            quote:
              "Calm, direct, and remarkably thorough. Having everything clearly scoped upfront made the entire engagement effortless.",
            author: "Davidaren Lind",
            role: "Managing Partner",
          },
        ],
      },
    },
    faq: {
      enabled: true,
      layout: "accordion",
      data: {
        eyebrow: "Common Questions",
        heading: "Helpful details before you reach out.",
        subheading: "Answers to the questions prospective clients ask most.",
        items: [
          {
            id: "faq-1",
            question: "How quickly can we get started?",
            answer:
              "Initial consultations are typically scheduled within 3 to 5 business days, with new engagements starting shortly after scope approval.",
          },
          {
            id: "faq-2",
            question: "Do you provide fixed upfront pricing?",
            answer:
              "Yes. After a brief discovery conversation, every engagement receives a clear written scope and transparent fee before any commitment.",
          },
          {
            id: "faq-3",
            question: "Can we work together remotely as well as in person?",
            answer:
              "Yes—consultations and ongoing reviews are available both in person by appointment and remotely for out-of-town clients.",
          },
        ],
      },
    },
    contact: {
      enabled: true,
      layout: "split",
      data: {
        eyebrow: "Direct Contact & Hours",
        heading: "Start a conversation.",
        subheading:
          "Reach out directly by phone, WhatsApp, or email and we will reply promptly.",
        phone: "+1 (555) 234-5678",
        whatsapp: "",
        email: email ?? "hello@yourbusiness.com",
        address: "140 Market Street, Suite 4B",
        mapUrl: "",
        hours: [
          { id: "hr-1", days: "Monday – Friday", time: "09:00 – 18:00" },
          { id: "hr-2", days: "Saturday", time: "10:00 – 15:00 (By appt)" },
          { id: "hr-3", days: "Sunday", time: "Closed" },
        ],
      },
    },
  });
}

export function createDefaultPageInput(params: {
  businessName: string;
  slug: string;
  email?: string;
}): SavePageInput {
  return {
    slug: sanitizeSlugCandidate(params.slug),
    businessName: params.businessName.trim() || "Your Studio",
    category: "Independent Studio & Advisory",
    tagline:
      "Thoughtful service, transparent scope, and direct senior attention.",
    theme: "sky",
    isPublished: false,
    sectionOrder: [...SECTION_IDS],
    sections: createStarterSections(params.businessName, params.email),
  };
}

export function normalizeSectionOrder(rawOrder: unknown): SectionId[] {
  const valid: SectionId[] = ["hero"];
  if (Array.isArray(rawOrder)) {
    for (const item of rawOrder) {
      if (
        typeof item === "string" &&
        item !== "hero" &&
        (SECTION_IDS as readonly string[]).includes(item) &&
        !valid.includes(item as SectionId)
      ) {
        valid.push(item as SectionId);
      }
    }
  }
  for (const id of SECTION_IDS) {
    if (!valid.includes(id)) {
      valid.push(id);
    }
  }
  return valid;
}
