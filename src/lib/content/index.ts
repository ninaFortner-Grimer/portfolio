import { mockContentAdapter } from "@/lib/content/mockAdapter";
import type { ContentRepository } from "@/types/content";

/**
 * Single content access seam for the entire Ratyverse frontend.
 *
 * Phase 2 uses mockContentAdapter (clearly labeled placeholder data).
 * Phase 5 swaps in sanityContentAdapter (NEXT_PUBLIC_CONTENT_SOURCE=sanity)
 * without requiring changes across page components or UI layouts.
 */
export function getContentRepository(): ContentRepository {
  // Future Phase 5 switch:
  // if (process.env.NEXT_PUBLIC_CONTENT_SOURCE === "sanity") return sanityContentAdapter;
  return mockContentAdapter;
}

export const contentRepo = getContentRepository();
