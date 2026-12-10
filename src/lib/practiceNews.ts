/** The only category filter on /practice. Metric and data pieces live here. */
export const NEWS_CATEGORY = "News";

export const NEWS_SLUG = "news";

/** Footer and bookmarks used this before News had its own value. */
export const REPORTAGE_SLUG = "reportage";

export function practiceNewsActive(categorySlug: string | null): boolean {
  return categorySlug === NEWS_SLUG || categorySlug === REPORTAGE_SLUG;
}

/**
 * Old category addresses no longer have tabs.
 * `reportage` becomes `news`. Anything else is cleared so the page is All.
 */
export function practiceCategoryRedirect(categorySlug: string | null): "news" | "clear" | null {
  if (!categorySlug || categorySlug === NEWS_SLUG) return null;
  if (categorySlug === REPORTAGE_SLUG) return "news";
  return "clear";
}
