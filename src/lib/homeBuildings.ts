import { parseReviewScores } from "@/lib/buildingEntry";

export interface HomeBuilding {
  id: string;
  name: string;
  slug: string;
  cover_image_url: string | null;
  hero_image_url: string | null;
  featured?: boolean | null;
  review_scores?: unknown;
  updated_at?: string | null;
  city: { name: string } | null;
}

export function homeBuildingImage(building: Pick<HomeBuilding, "cover_image_url" | "hero_image_url">): string | null {
  const src = building.cover_image_url || building.hero_image_url;
  if (!src || src.includes("picsum.photos")) return null;
  return src;
}

function reviewedStamp(building: HomeBuilding): string {
  return parseReviewScores(building.review_scores)?.reviewedAt || building.updated_at || "";
}

/**
 * Homepage showcase: newest reviewed buildings first, then other published
 * entries with a real photograph. Picsum placeholders never appear.
 */
export function selectHomeBuildings(projects: HomeBuilding[], limit = 5): HomeBuilding[] {
  const usable = projects.filter((project) => homeBuildingImage(project));
  const reviewed = usable
    .filter((project) => parseReviewScores(project.review_scores))
    .sort((a, b) => reviewedStamp(b).localeCompare(reviewedStamp(a)) || a.slug.localeCompare(b.slug));
  const rest = usable
    .filter((project) => !parseReviewScores(project.review_scores))
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (b.updated_at || "").localeCompare(a.updated_at || "") || a.slug.localeCompare(b.slug));
  return [...reviewed, ...rest].slice(0, limit);
}
