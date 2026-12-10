import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ARTICLE_TOC_MIN, pickActiveHeading, prepareArticleHeadings, slugifyHeading, tocHeadings } from "@/lib/articleToc.mjs";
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
    expect(tocHeadings(headings).map((heading) => heading.id)).toEqual([
      "architect-salary-by-state-2026",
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

  it("counts only H2s toward the contents minimum and still ids the H3s", () => {
    const short = prepareArticleHeadings("<h2>One</h2><h2>Two</h2><h3>Three</h3>");
    expect(tocHeadings(short.headings)).toHaveLength(2);
    expect(tocHeadings(short.headings).length).toBeLessThan(ARTICLE_TOC_MIN);
    expect(short.html).toContain("<h3 id=\"three\">");
    const long = prepareArticleHeadings("<h2>One</h2><h2>Two</h2><h2>Three</h2>");
    expect(tocHeadings(long.headings).length).toBeGreaterThanOrEqual(ARTICLE_TOC_MIN);
  });

  it("picks the last heading that has passed the line under the header", () => {
    const ids = ["state", "highest", "career", "sources"];
    const tops = { state: -820, highest: -240, career: 88, sources: 640 };
    expect(pickActiveHeading(ids, (id) => tops[id], 112)).toBe("career");
    expect(pickActiveHeading(ids, () => 400, 112)).toBe("state");
    expect(pickActiveHeading(ids, (id) => (id === "sources" ? 40 : -200), 112)).toBe("sources");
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
    expect(tocHeadings(headings).map((heading) => heading.text)).toEqual([
      "Architect salary by state, 2026",
      "Highest-paying and lowest-paying states for architects, 2026",
      "Architect salary by career stage, 2026",
      "Requesting a copy of this report",
      "Sources",
    ]);
    expect(tocHeadings(headings).some((heading) => heading.text.startsWith("The architect salary"))).toBe(false);
  });

  it("asks prerender to stamp the same ids into the static article", () => {
    const prerender = readFileSync(resolve(process.cwd(), "scripts/prerender.mjs"), "utf8");
    expect(prerender).toContain('import { prepareArticleHeadings } from "../src/lib/articleToc.mjs"');
    expect(prerender).toContain("prepareArticleHeadings(expandReportShortcodes");
  });
});
