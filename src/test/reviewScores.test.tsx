import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ReviewScores from "@/components/site/ReviewScores";
import { parseReviewScores } from "@/lib/buildingEntry";

const seedSql = readFileSync(
  resolve(process.cwd(), "supabase/migrations/20261218220100_seed_berlin_batch1.sql"),
  "utf8",
);

describe("Berlin Batch 1 seed", () => {
  it("upserts the four slugs with review scores and local photo paths", () => {
    for (const slug of [
      "neue-nationalgalerie",
      "berliner-philharmonie",
      "kapelle-der-versoehnung",
      "hufeisensiedlung-britz",
    ]) {
      expect(seedSql).toContain(slug);
    }
    expect(seedSql).toContain("review_scores");
    expect(seedSql).toContain("/buildings/neue-nationalgalerie/01-terrace.jpg");
    expect(seedSql).toContain("Gerd Eichmann");
    expect(seedSql).toContain("CC BY-SA 4.0");
    expect(seedSql).not.toContain("\u2014");
    expect(seedSql.toLowerCase()).not.toContain("plant floor");
    expect(seedSql.toLowerCase()).not.toContain("delete from public.projects");
    expect(seedSql.toLowerCase()).not.toContain("delete from public.project_images");
    expect(seedSql).toContain("'published'");
    expect(seedSql).toContain("featured = true");
  });
});

describe("ReviewScores", () => {
  it("renders the standout badge, five scores, and category notes", () => {
    const scores = parseReviewScores({
      concept: { score: 9, why: "A hard oval core inside a light timber shell." },
      materials_and_craft: { score: 10, why: "Load-bearing rammed earth with recycled brick." },
      light_and_atmosphere: { score: 8, why: "Light and shadow on the walkway." },
      place: { score: 9, why: "It stands on the old chancel footprint." },
      visit_experience: { score: 7, why: "The exterior is on a public street." },
      standout: "materials_and_craft",
      reviewed_at: "2026-12-14",
    });
    render(<ReviewScores scores={scores!} />);
    expect(screen.getByText("Standout: Materials and craft")).toBeInTheDocument();
    expect(screen.getByText("Concept")).toBeInTheDocument();
    expect(screen.getByText("Materials and craft")).toBeInTheDocument();
    expect(screen.getByText("Light and atmosphere")).toBeInTheDocument();
    expect(screen.getByText("Place")).toBeInTheDocument();
    expect(screen.getByText("Visit experience")).toBeInTheDocument();
    expect(screen.getByText("Load-bearing rammed earth with recycled brick.")).toBeInTheDocument();
    expect(screen.queryByText("\u2014")).not.toBeInTheDocument();
  });
});
