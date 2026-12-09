import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  FOR_ARCHITECTS_DEFAULTS,
  badgeLabel,
  mergeForArchitects,
  SIANA_SERVICE,
} from "@/lib/forArchitects";

const copy = JSON.stringify(FOR_ARCHITECTS_DEFAULTS);

describe("for architects data", () => {
  it("ships a small verified shelf and keeps guides in the file", () => {
    expect(FOR_ARCHITECTS_DEFAULTS.tools.length).toBeGreaterThanOrEqual(10);
    expect(FOR_ARCHITECTS_DEFAULTS.tools.length).toBeLessThanOrEqual(15);
    expect(FOR_ARCHITECTS_DEFAULTS.resources.length).toBeGreaterThanOrEqual(5);
    expect(FOR_ARCHITECTS_DEFAULTS.guides.map((guide) => guide.slug)).toEqual([
      "project-descriptions",
      "preparing-for-publication",
      "image-rights",
    ]);
    expect(copy).not.toMatch(/—|–/);
    expect(FOR_ARCHITECTS_DEFAULTS.tools.every((tool) => tool.badge === "")).toBe(true);
    expect(FOR_ARCHITECTS_DEFAULTS.tools.every((tool) => tool.url.startsWith("https://") && tool.sourceUrl.startsWith("https://"))).toBe(true);
    expect(FOR_ARCHITECTS_DEFAULTS.resources.every((resource) => resource.url.startsWith("https://"))).toBe(true);
  });

  it("keeps a price only when the publisher page was stored, and says See pricing otherwise", () => {
    const speckle = FOR_ARCHITECTS_DEFAULTS.tools.find((tool) => tool.slug === "speckle");
    const revit = FOR_ARCHITECTS_DEFAULTS.tools.find((tool) => tool.slug === "revit");
    expect(speckle?.pricing).toContain("See pricing");
    expect(speckle?.sourceUrl).toBe("https://speckle.systems/pricing/");
    expect(revit?.pricing).toContain("US$3,005");
    expect(revit?.sourceUrl).toBe("https://www.autodesk.com/products/revit/compare");
    const rights = FOR_ARCHITECTS_DEFAULTS.guides.find((guide) => guide.slug === "image-rights");
    expect(rights?.paragraphs.join(" ")).toMatch(/written permission/i);
    expect(rights?.paragraphs.join(" ")).toMatch(/credit next to the picture/i);
  });

  it("lets an editor replace tools without dropping the guides", () => {
    const merged = mergeForArchitects({
      tools: [{
        slug: "sample",
        name: "Sample",
        category: "BIM",
        summary: "A note.",
        pricing: "See pricing",
        url: "https://example.com",
        sourceUrl: "https://example.com/pricing",
        checked: "2026-12-09",
        badge: "sponsored",
      }],
    });
    expect(merged.tools).toHaveLength(1);
    expect(badgeLabel(merged.tools[0].badge)).toBe("Sponsored");
    expect(merged.guides).toHaveLength(3);
    expect(merged.resources).toHaveLength(FOR_ARCHITECTS_DEFAULTS.resources.length);
  });

  it("points the old directory addresses at the new section", () => {
    const vercel = JSON.parse(readFileSync(resolve(process.cwd(), "vercel.json"), "utf8"));
    expect(vercel.redirects).toEqual(expect.arrayContaining([
      { source: "/d/tools", destination: "/for-architects/tools", permanent: true },
      { source: "/d/marketing-agency", destination: SIANA_SERVICE.href, permanent: true },
    ]));
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    expect(sitemap).toContain("https://sianaarchitecture.com/for-architects/tools");
    expect(sitemap).toContain("https://sianaarchitecture.com/for-architects/skills/image-rights");
    expect(sitemap).not.toContain("https://sianaarchitecture.com/d/tools");
    expect(sitemap).not.toContain("https://sianaarchitecture.com/d/marketing-agency");
  });
});
