"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { normalizeSectionOrder } from "./defaults";
import {
  hydratePageRecord,
  isMissingPagesTableError,
} from "./queries";
import {
  pageSlugSchema,
  savePageInputSchema,
  type BusinessPageRecord,
  type SavePageInput,
} from "./schema";

export interface SavePageResult {
  success: boolean;
  error?: string;
  warning?: string;
  page?: BusinessPageRecord;
  schemaReady?: boolean;
}

export interface SlugCheckResult {
  available: boolean;
  normalizedSlug: string;
  reason?: string;
}

export async function checkSlugAvailabilityAction(
  rawSlug: string
): Promise<SlugCheckResult> {
  const parsed = pageSlugSchema.safeParse(rawSlug);
  if (!parsed.success) {
    return {
      available: false,
      normalizedSlug: rawSlug.trim().toLowerCase(),
      reason: parsed.error.issues[0]?.message ?? "Invalid URL handle",
    };
  }

  const cleanSlug = parsed.data;

  if (!isSupabaseConfigured()) {
    return { available: true, normalizedSlug: cleanSlug };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: existing, error } = await supabase
    .from("pages")
    .select("user_id")
    .eq("slug", cleanSlug)
    .maybeSingle();

  if (error) {
    if (isMissingPagesTableError(error)) {
      return { available: true, normalizedSlug: cleanSlug };
    }
    return {
      available: false,
      normalizedSlug: cleanSlug,
      reason: "Could not verify handle availability right now.",
    };
  }

  if (!existing || (user && existing.user_id === user.id)) {
    return { available: true, normalizedSlug: cleanSlug };
  }

  return {
    available: false,
    normalizedSlug: cleanSlug,
    reason: "This URL handle is already claimed by another business.",
  };
}

export async function savePageAction(
  rawInput: SavePageInput
): Promise<SavePageResult> {
  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error: "Supabase environment variables are not configured.",
    };
  }

  const parsed = savePageInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues[0]?.message ??
        "Please check your page details and try again.",
    };
  }

  const input: SavePageInput = {
    ...parsed.data,
    sectionOrder: normalizeSectionOrder(parsed.data.sectionOrder),
    sections: {
      ...parsed.data.sections,
      hero: {
        ...parsed.data.sections.hero,
        enabled: true,
      },
    },
  };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      error: "Your session expired. Please sign in again.",
    };
  }

  // Check existing row to track slug renames and uniqueness
  const { data: currentRow, error: currentErr } = await supabase
    .from("pages")
    .select("id, slug")
    .eq("user_id", user.id)
    .maybeSingle();

  if (currentErr && isMissingPagesTableError(currentErr)) {
    // Fallback draft save into user_metadata until the user runs the SQL migration manually
    const { error: metaErr } = await supabase.auth.updateUser({
      data: {
        full_name: input.businessName,
        preferred_slug: input.slug,
        folio_page_draft: input,
      },
    });

    if (metaErr) {
      return {
        success: false,
        error: metaErr.message,
        schemaReady: false,
      };
    }

    revalidatePath("/dashboard");
    revalidatePath(`/${input.slug}`);

    return {
      success: true,
      schemaReady: false,
      warning: input.isPublished
        ? "Draft saved! Apply the public.pages SQL migration in Supabase to make your URL publicly visible to visitors."
        : undefined,
      page: {
        ...input,
        userId: user.id,
        updatedAt: new Date().toISOString(),
        storageMode: "metadata_fallback",
      },
    };
  }

  // Check if another user owns this slug
  const { data: slugOwner } = await supabase
    .from("pages")
    .select("user_id")
    .eq("slug", input.slug)
    .maybeSingle();

  if (slugOwner && slugOwner.user_id !== user.id) {
    return {
      success: false,
      error: `foliopage.co/${input.slug} is already claimed. Choose another handle.`,
      schemaReady: true,
    };
  }

  const { data: savedRow, error: upsertError } = await supabase
    .from("pages")
    .upsert(
      {
        user_id: user.id,
        slug: input.slug,
        business_name: input.businessName,
        category: input.category,
        tagline: input.tagline,
        theme: input.theme,
        is_published: input.isPublished,
        section_order: input.sectionOrder,
        sections: input.sections,
      },
      { onConflict: "user_id" }
    )
    .select("*")
    .single();

  if (upsertError || !savedRow) {
    if (upsertError?.code === "23505") {
      return {
        success: false,
        error: `foliopage.co/${input.slug} was just claimed. Pick a slightly different handle.`,
        schemaReady: true,
      };
    }
    return {
      success: false,
      error: upsertError?.message ?? "Unable to save your page right now.",
      schemaReady: true,
    };
  }

  // Keep user_metadata handle & name in sync
  await supabase.auth.updateUser({
    data: {
      full_name: input.businessName,
      preferred_slug: input.slug,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath(`/${input.slug}`);
  if (currentRow?.slug && currentRow.slug !== input.slug) {
    revalidatePath(`/${currentRow.slug}`);
  }

  return {
    success: true,
    schemaReady: true,
    page: hydratePageRecord(savedRow, user.email),
  };
}
