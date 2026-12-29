import { describe, expect, it } from "vitest";
import { SPRINGFIELD_CATEGORIES, SPRINGFIELD_PLACE, categoryIsIndexable } from "@/data/architectPlaces";
import { profileBySlug, profileForCredit, profileStructuredData } from "@/data/architectProfiles";
import { SPRINGFIELD_PROFILES } from "@/data/springfieldProfiles";
import { architectEntries, filterDirectoryEntries, readMinutes, selectHomeDirectoryEntries, usableDirectoryImage } from "@/lib/directory";

describe("directory", () => {
  it("groups architect credits without splitting a shared line", () => {
    const entries = architectEntries([
      { id: "1", slug: "unite-d-habitation-berlin", name: "Unité", architect: "Le Corbusier", updated_at: "2026-01-01", image: "/buildings/unite-d-habitation-berlin/01-slab-on-the-lawn.jpg", imageAlt: "The slab" },
      { id: "2", slug: "other", name: "Other", architect: "Le Corbusier", updated_at: "2026-06-01", image: "https://picsum.photos/seed/x/200" },
      { id: "3", slug: "maeusebunker", name: "Mäusebunker", architect: "Gerd Hänska, Magdalena Hänska, with Kurt Schmersow", image: "/buildings/maeusebunker/01-sloped-flank.jpg" },
    ]);
    expect(entries.map((entry) => entry.name)).toEqual([
      "Le Corbusier",
      "Gerd Hänska, Magdalena Hänska, with Kurt Schmersow",
    ]);
    expect(entries[0].buildings).toBe(2);
    expect(entries[0].meta).toBe("2 buildings");
    expect(entries[0].image).toBe("/buildings/unite-d-habitation-berlin/01-slab-on-the-lawn.jpg");
    expect(entries[0].href).toBe("/projects/unite-d-habitation-berlin");
  });

  it("keeps homepage directory credits on photographed buildings and prefers reviews", () => {
    const scores = {
      concept: { score: 9, why: "One idea." },
      materials_and_craft: { score: 8, why: "Sound materials." },
      light_and_atmosphere: { score: 8, why: "Daylight." },
      place: { score: 8, why: "The street." },
      visit_experience: { score: 7, why: "Open hours." },
      standout: "concept",
      reviewed_at: "2026-12-14",
    };
    const entries = selectHomeDirectoryEntries([
      { id: "1", slug: "8-house", name: "8 House", architect: "BIG", image: "https://picsum.photos/seed/siana-8-house/1200/1500" },
      { id: "2", slug: "casa-batllo", name: "Casa Batllo", architect: "Antoni Gaudi", image: "https://picsum.photos/seed/siana-casa-batllo/1200/1500" },
      { id: "3", slug: "bierpinsel", name: "Bierpinsel", architect: "Ralf Schuler, Ursulina Schuler-Witte", image: "/buildings/bierpinsel/01-schlossstrasse-2009.jpg", updated_at: "2026-10-21" },
      { id: "4", slug: "icc-berlin", name: "ICC Berlin", architect: "Ralf Schuler, Ursulina Schuler-Witte", image: "/buildings/icc-berlin/01-from-funkturm.jpg", updated_at: "2026-10-21" },
      { id: "5", slug: "neue-nationalgalerie", name: "Neue Nationalgalerie", architect: "Ludwig Mies van der Rohe", image: "/buildings/neue-nationalgalerie/01-terrace.jpg", review_scores: scores, updated_at: "2026-12-18" },
      { id: "6", slug: "unite-d-habitation-berlin", name: "Unite", architect: "Le Corbusier", image: "/buildings/unite-d-habitation-berlin/01-slab-on-the-lawn.jpg", updated_at: "2026-10-21" },
    ]);
    expect(entries.map((entry) => entry.name)).toEqual([
      "Ludwig Mies van der Rohe",
      "Ralf Schuler, Ursulina Schuler-Witte",
      "Le Corbusier",
    ]);
    expect(entries.map((entry) => entry.href)).toEqual([
      "/projects/neue-nationalgalerie",
      "/projects/bierpinsel",
      "/projects/unite-d-habitation-berlin",
    ]);
    expect(entries.some((entry) => entry.href.includes("8-house") || entry.name === "BIG")).toBe(false);
  });

  it("drops placeholder and removed interior photographs", () => {
    expect(usableDirectoryImage("https://picsum.photos/seed/siana/200")).toBeNull();
    expect(usableDirectoryImage("/buildings/icc-berlin/08-saal-1.jpg")).toBeNull();
    expect(usableDirectoryImage("/buildings/icc-berlin/07-car-tunnel.jpg")).toBeNull();
    expect(usableDirectoryImage("/buildings/icc-berlin/01-from-funkturm.jpg")).toBe("/buildings/icc-berlin/01-from-funkturm.jpg");
  });

  it("searches credits, buildings and cities, and leaves other categories empty", () => {
    const entries = architectEntries([
      { id: "1", slug: "unite-d-habitation-berlin", name: "Unité d'Habitation Berlin", architect: "Le Corbusier", city: "Berlin" },
      { id: "2", slug: "maeusebunker", name: "Mäusebunker", architect: "Gerd Hänska, Magdalena Hänska, with Kurt Schmersow", city: "Berlin" },
    ]);
    expect(filterDirectoryEntries(entries, { query: "hänska" }).map((entry) => entry.name)).toEqual([
      "Gerd Hänska, Magdalena Hänska, with Kurt Schmersow",
    ]);
    expect(filterDirectoryEntries(entries, { query: "unité" })).toHaveLength(1);
    expect(filterDirectoryEntries(entries, { query: "berlin" })).toHaveLength(2);
    expect(filterDirectoryEntries(entries, { query: "" })).toHaveLength(2);
    expect(filterDirectoryEntries(entries, { category: "tools", query: "berlin" })).toEqual([]);
    expect(filterDirectoryEntries(entries, { category: "architects", query: "missing" })).toEqual([]);
    expect(filterDirectoryEntries(entries, { category: "architects", city: "Berlin" })).toHaveLength(2);
    expect(filterDirectoryEntries(entries, { category: "architects", city: "Lisbon" })).toEqual([]);
  });

  it("links only the exact Herzog & de Meuron credit to a profile", () => {
    expect(profileForCredit("Herzog & de Meuron")?.slug).toBe("herzog-de-meuron");
    expect(profileForCredit("Herzog & de Meuron with someone")).toBeNull();
    expect(profileForCredit("Amanda Levete (AL_A)")).toBeNull();
  });

  it("keeps nine Springfield profiles clear of the Herzog slug and of cleared photographs", () => {
    const slugs = ["herzog-de-meuron", ...SPRINGFIELD_PROFILES.map((profile) => profile.slug)];
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).not.toContain("springfield-missouri");
    expect(SPRINGFIELD_PROFILES.length).toBeGreaterThan(9);
    expect(SPRINGFIELD_PROFILES[0].slug).toBe("baron-design-associates");
    const baron = profileBySlug("baron-design-associates");
    expect(baron?.mark?.permissionStatus).toBe("official-identifying-mark");
    expect(baron?.mark?.license).toBe("Official identifying mark");
    expect(baron?.projects.every((project) => project.image === null)).toBe(true);
    expect(baron?.registration[0].status).toBe("Missouri registered architect: Janet Rothberg White, no. 003658");
    expect(baron?.registration[1].status).toContain("2003003845");
    expect(baron?.registration[1].note).toContain("2003003845-D");
    expect(baron?.registration[2].status).toBe("Not verified");
    expect(baron?.registration[2].note.toLowerCase()).not.toContain("unlicensed");
    expect(profileBySlug("brp-architects")?.registration[0].status).toBe("Missouri registered architect: Christopher Michael Swan, no. 2007005985");
    expect(profileBySlug("nform-architecture")?.mark).toBeNull();
    const data = profileStructuredData(baron!);
    const encoded = JSON.stringify(data);
    expect(encoded).toContain("BreadcrumbList");
    expect(encoded).toContain("ProfessionalService");
    expect(encoded).not.toContain("2003003845");
    expect(encoded).not.toContain("aggregateRating");
  });

  it("keeps the Springfield heading and puts 2026 only in the document title", () => {
    expect(SPRINGFIELD_PLACE.title).toBe("Best architects in Springfield, Missouri");
    expect(SPRINGFIELD_PLACE.edition).toBe("2026");
    expect(`${SPRINGFIELD_PLACE.title} in ${SPRINGFIELD_PLACE.edition} - Siana Architecture`).toBe(
      "Best architects in Springfield, Missouri in 2026 - Siana Architecture",
    );
  });

  it("indexes a Springfield category only when three firms have evidence", () => {
    const counts = Object.fromEntries(SPRINGFIELD_CATEGORIES.map((category) => [category.id, category.firms.length]));
    expect(counts).toEqual({
      residential: 10,
      commercial: 10,
      "interior-design": 10,
      healthcare: 10,
      "education-civic": 10,
    });
    expect(SPRINGFIELD_CATEGORIES.filter(categoryIsIndexable).map((category) => category.id)).toEqual([
      "residential",
      "commercial",
      "interior-design",
      "healthcare",
      "education-civic",
    ]);
    expect(SPRINGFIELD_CATEGORIES.every((category) => category.firms.every((row) => row.projectUrl.startsWith("http")))).toBe(true);
    expect(SPRINGFIELD_CATEGORIES.every((category) => !category.title.includes("\u2014") && !category.summary.includes("\u2014"))).toBe(true);
  });

  it("counts reading time only from real copy", () => {
    expect(readMinutes("")).toBeNull();
    expect(readMinutes("word ".repeat(220))).toBe(1);
    expect(readMinutes("word ".repeat(440))).toBe(2);
  });
});