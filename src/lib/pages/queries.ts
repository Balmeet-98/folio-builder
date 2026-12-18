import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  createDefaultPageInput,
  createStarterSections,
  normalizeSectionOrder,
  sanitizeSlugCandidate,
} from "./defaults";
import {
  RESERVED_SLUGS,
  pageSectionsSchema,
  pageSlugSchema,
  pageThemeSchema,
  savePageInputSchema,
  type BusinessPageRecord,
  type SavePageInput,
} from "./schema";

export function isMissingPagesTableError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = "code" in err ? String((err as { code?: unknown }).code) : "";
  const msg =
    "message" in err ? String((err as { message?: unknown }).message) : "";
  return (
    code === "PGRST205" ||
    code === "42P01" ||
    msg.includes("Could not find the table 'public.pages'") ||
    msg.includes('relation "public.pages" does not exist')
  );
}

interface RawPageRow {
  id: string;
  user_id: string;
  slug: string;
  business_name: string;
  category: string | null;
  tagline: string | null;
  theme: string | null;
  is_published: boolean | null;
  section_order: unknown;
  sections: unknown;
  updated_at: string | null;
}

export function hydratePageRecord(
  row: RawPageRow,
  fallbackEmail?: string
): BusinessPageRecord {
  const starter = createStarterSections(row.business_name, fallbackEmail);
  const rawSections =
    row.sections && typeof row.sections === "object"
      ? (row.sections as Record<string, unknown>)
      : {};

  // Deep-merge section defaults so future schema additions never break existing rows
  const mergedCandidate = {
    hero: {
      ...starter.hero,
      ...(rawSections.hero as object),
      enabled: true as const,
      data: {
        ...starter.hero.data,
        ...((rawSections.hero as { data?: object } | undefined)?.data ?? {}),
      },
    },
    about: {
      ...starter.about,
      ...(rawSections.about as object),
      data: {
        ...starter.about.data,
        ...((rawSections.about as { data?: object } | undefined)?.data ?? {}),
      },
    },
    services: {
      ...starter.services,
      ...(rawSections.services as object),
      data: {
        ...starter.services.data,
        ...((rawSections.services as { data?: object } | undefined)?.data ?? {}),
      },
    },
    showcase: {
      ...starter.showcase,
      ...(rawSections.showcase as object),
      data: {
        ...starter.showcase.data,
        ...((rawSections.showcase as { data?: object } | undefined)?.data ?? {}),
      },
    },
    process: {
      ...starter.process,
      ...(rawSections.process as object),
      data: {
        ...starter.process.data,
        ...((rawSections.process as { data?: object } | undefined)?.data ?? {}),
      },
    },
    testimonials: {
      ...starter.testimonials,
      ...(rawSections.testimonials as object),
      data: {
        ...starter.testimonials.data,
        ...((rawSections.testimonials as { data?: object } | undefined)?.data ??
          {}),
      },
    },
    faq: {
      ...starter.faq,
      ...(rawSections.faq as object),
      data: {
        ...starter.faq.data,
        ...((rawSections.faq as { data?: object } | undefined)?.data ?? {}),
      },
    },
    contact: {
      ...starter.contact,
      ...(rawSections.contact as object),
      data: {
        ...starter.contact.data,
        ...((rawSections.contact as { data?: object } | undefined)?.data ?? {}),
      },
    },
  };

  const parsedSections = pageSectionsSchema.safeParse(mergedCandidate);
  const parsedTheme = pageThemeSchema.safeParse(row.theme);

  return {
    id: row.id,
    userId: row.user_id,
    slug: row.slug,
    businessName: row.business_name,
    category: row.category ?? "",
    tagline: row.tagline ?? "",
    theme: parsedTheme.success ? parsedTheme.data : "sky",
    isPublished: Boolean(row.is_published),
    sectionOrder: normalizeSectionOrder(row.section_order),
    sections: parsedSections.success ? parsedSections.data : starter,
    updatedAt: row.updated_at ?? undefined,
    storageMode: "database",
  };
}

function buildSeedInputFromUser(user: User): SavePageInput {
  const metaDraft = user.user_metadata?.folio_page_draft;
  if (metaDraft && typeof metaDraft === "object") {
    const parsed = savePageInputSchema.safeParse(metaDraft);
    if (parsed.success) {
      return {
        ...parsed.data,
        sectionOrder: normalizeSectionOrder(parsed.data.sectionOrder),
      };
    }
  }

  const fullName =
    (user.user_metadata?.full_name as string | undefined)?.trim() ||
    user.email?.split("@")[0] ||
    "My Studio";

  const rawSlug =
    (user.user_metadata?.preferred_slug as string | undefined)?.trim() ||
    fullName;

  let candidateSlug = sanitizeSlugCandidate(rawSlug);
  if ((RESERVED_SLUGS as readonly string[]).includes(candidateSlug)) {
    candidateSlug = `${candidateSlug}-page`;
  }

  return createDefaultPageInput({
    businessName: fullName,
    slug: candidateSlug,
    email: user.email,
  });
}

export async function getOrProvisionDashboardPage(user: User): Promise<{
  page: BusinessPageRecord;
  schemaReady: boolean;
}> {
  const supabase = await createClient();

  const { data: existing, error: selectError } = await supabase
    .from("pages")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (selectError) {
    if (isMissingPagesTableError(selectError)) {
      const seed = buildSeedInputFromUser(user);
      return {
        page: {
          ...seed,
          userId: user.id,
          storageMode: "metadata_fallback",
        },
        schemaReady: false,
      };
    }
    throw new Error(selectError.message);
  }

  if (existing) {
    return {
      page: hydratePageRecord(existing as RawPageRow, user.email),
      schemaReady: true,
    };
  }

  // Auto-provision initial page row in public.pages
  const seed = buildSeedInputFromUser(user);
  const chosenSlug = seed.slug;

  for (let attempt = 0; attempt < 6; attempt++) {
    const trySlug =
      attempt === 0
        ? chosenSlug
        : `${chosenSlug.slice(0, 42)}-${Math.floor(100 + Math.random() * 900)}`;

    const { data: inserted, error: insertError } = await supabase
      .from("pages")
      .insert({
        user_id: user.id,
        slug: trySlug,
        business_name: seed.businessName,
        category: seed.category,
        tagline: seed.tagline,
        theme: seed.theme,
        is_published: seed.isPublished,
        section_order: seed.sectionOrder,
        sections: seed.sections,
      })
      .select("*")
      .single();

    if (!insertError && inserted) {
      return {
        page: hydratePageRecord(inserted as RawPageRow, user.email),
        schemaReady: true,
      };
    }

    // 23505 = unique_violation (either slug collision or concurrent user_id insert)
    if (insertError?.code === "23505") {
      const { data: raceExisting } = await supabase
        .from("pages")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();
      if (raceExisting) {
        return {
          page: hydratePageRecord(raceExisting as RawPageRow, user.email),
          schemaReady: true,
        };
      }
      continue;
    }

    if (insertError && isMissingPagesTableError(insertError)) {
      return {
        page: {
          ...seed,
          userId: user.id,
          storageMode: "metadata_fallback",
        },
        schemaReady: false,
      };
    }

    if (insertError) {
      throw new Error(insertError.message);
    }
  }

  return {
    page: {
      ...seed,
      userId: user.id,
      storageMode: "metadata_fallback",
    },
    schemaReady: true,
  };
}

export async function getPublicBusinessPageBySlug(slug: string): Promise<{
  page: BusinessPageRecord | null;
  isOwnerPreview: boolean;
}> {
  if (!isSupabaseConfigured()) {
    return { page: null, isOwnerPreview: false };
  }

  const parsedSlug = pageSlugSchema.safeParse(slug);
  if (!parsedSlug.success) {
    return { page: null, isOwnerPreview: false };
  }

  const cleanSlug = parsedSlug.data;
  const supabase = await createClient();

  const { data: row, error } = await supabase
    .from("pages")
    .select("*")
    .eq("slug", cleanSlug)
    .maybeSingle();

  if (error) {
    if (isMissingPagesTableError(error)) {
      // If owner hasn't applied SQL yet, still let the logged-in owner preview their own handle!
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const seed = buildSeedInputFromUser(user);
        if (seed.slug === cleanSlug) {
          return {
            page: {
              ...seed,
              userId: user.id,
              storageMode: "metadata_fallback",
            },
            isOwnerPreview: true,
          };
        }
      }
    }
    return { page: null, isOwnerPreview: false };
  }

  if (!row) {
    return { page: null, isOwnerPreview: false };
  }

  const hydrated = hydratePageRecord(row as RawPageRow);

  if (hydrated.isPublished) {
    return { page: hydrated, isOwnerPreview: false };
  }

  // Row returned while is_published = false -> RLS confirmed current user is the owner
  return { page: hydrated, isOwnerPreview: true };
}
