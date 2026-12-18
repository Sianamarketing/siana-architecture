import { describe, expect, it } from "vitest";
import { homeBuildingImage, selectHomeBuildings, type HomeBuilding } from "@/lib/homeBuildings";

const scores = (reviewedAt: string) => ({
  concept: { score: 9, why: "One idea." },
  materials_and_craft: { score: 8, why: "Sound materials." },
  light_and_atmosphere: { score: 8, why: "Daylight." },
  place: { score: 8, why: "The street." },
  visit_experience: { score: 7, why: "Open hours." },
  standout: "concept",
  reviewed_at: reviewedAt,
});

const building = (partial: Partial<HomeBuilding> & Pick<HomeBuilding, "slug" | "name">): HomeBuilding => ({
  id: partial.slug,
  cover_image_url: `/buildings/${partial.slug}/01.jpg`,
  hero_image_url: null,
  city: { name: "Berlin" },
  ...partial,
});

describe("selectHomeBuildings", () => {
  it("puts newest reviewed buildings first and drops picsum placeholders", () => {
    const selected = selectHomeBuildings([
      building({ slug: "8-house", name: "8 House", featured: true, cover_image_url: "https://picsum.photos/seed/siana-8-house/1200/1500" }),
      building({ slug: "unite-d-habitation-berlin", name: "Unite", featured: true, cover_image_url: "https://upload.wikimedia.org/unite.jpg", updated_at: "2026-10-01" }),
      building({ slug: "kapelle-der-versoehnung", name: "Kapelle", review_scores: scores("2026-12-14") }),
      building({ slug: "neue-nationalgalerie", name: "Neue Nationalgalerie", review_scores: scores("2026-12-15") }),
      building({ slug: "maeusebunker", name: "Mausebunker", cover_image_url: "/buildings/maeusebunker/01.jpg", updated_at: "2026-10-20" }),
    ]);
    expect(selected.map((item) => item.slug)).toEqual([
      "neue-nationalgalerie",
      "kapelle-der-versoehnung",
      "unite-d-habitation-berlin",
      "maeusebunker",
    ]);
    expect(selected.every((item) => homeBuildingImage(item))).toBe(true);
  });
});
