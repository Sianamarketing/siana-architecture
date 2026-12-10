import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ARTICLE_TOC_MIN, prepareArticleHeadings, slugifyHeading } from "@/lib/articleToc.mjs";
import { articleBody } from "@/lib/architectSalaryReport.mjs";

describe("article heading ids", () => {
  it("builds a stable slug and keeps an id an editor already set", () => {
    expect(slugifyHeading("Architect salary by state, 2026")).toBe("architect-salary-by-state-2026");
    const { html, headings } = prepareArticleHeadings(
      `<h2>Architect salary by state, 2026</h2><h3 id="architect-salary-table">The table</h3><p id="sources">Note</p><h2>Sources</h2>`,
    );
    expect(headings.map((heading) => heading.id)).toEqual([
      "architect-salary-by-state-2026",
      "architect-salary-table",
      "sources-2",
    ]);
    expect(html).toContain('<h2 id="architect-salary-by-state-2026">');
    expect(html).toContain('<h3 id="architect-salary-table">');
    expect(html).toContain('<p id="sources">');
  });

  it("numbers a repeated heading and skips an empty one", () => {
    const { headings } = prepareArticleHeadings("<h2>Notes</h2><h2></h2><h2>Notes</h2><h3>Detail</h3>");
    expect(headings.map((heading) => [heading.level, heading.id])).toEqual([
      [2, "notes"],
      [2, "notes-2"],
      [3, "detail"],
    ]);
  });

  it("is idempotent, so a second pass does not rewrite ids", () => {
    const once = prepareArticleHeadings("<h2 class=\"section\">Keep reading</h2><h2>Keep reading</h2>");
    const twice = prepareArticleHeadings(once.html);
    expect(twice.html).toBe(once.html);
    expect(twice.headings).toEqual(once.headings);
  });

  it("hides the contents until there are at least three headings", () => {
    const short = prepareArticleHeadings("<h2>One</h2><h2>Two</h2>");
    expect(short.headings.length).toBeLessThan(ARTICLE_TOC_MIN);
    const long = prepareArticleHeadings("<h2>One</h2><h2>Two</h2><h3>Three</h3>");
    expect(long.headings.length).toBeGreaterThanOrEqual(ARTICLE_TOC_MIN);
  });

  it("stamps the salary report headings and keeps the table anchors", () => {
    const { html, headings } = prepareArticleHeadings(articleBody);
    expect(headings.filter((heading) => heading.level === 2).map((heading) => heading.text)).toEqual([
      "Architect salary by state, 2026",
      "Highest-paying and lowest-paying states for architects, 2026",
      "Architect salary by career stage, 2026",
      "Requesting a copy of this report",
      "Sources",
    ]);
    expect(html).toContain('id="architect-salary-by-state-2026"');
    expect(html).toContain('id="architect-salary-table"');
    expect(html).toContain('id="architect-salary-tiers"');
    expect(html).toContain('id="architect-salary-career"');
    expect(html).toContain('data-report="architect-salary-by-state"');
    expect(headings.length).toBeGreaterThanOrEqual(ARTICLE_TOC_MIN);
  });

  it("asks prerender to stamp the same ids into the static article", () => {
    const prerender = readFileSync(resolve(process.cwd(), "scripts/prerender.mjs"), "utf8");
    expect(prerender).toContain('import { prepareArticleHeadings } from "../src/lib/articleToc.mjs"');
    expect(prerender).toContain("prepareArticleHeadings(expandReportShortcodes");
  });
});
