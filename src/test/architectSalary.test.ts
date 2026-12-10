import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  META_DESCRIPTION,
  META_TITLE,
  REPORT_CATEGORY,
  analyzeSalary,
  architectSalaryJsonLd,
  articleBody,
  colorForMedian,
} from "@/lib/architectSalaryReport.mjs";
import { expandReportShortcodes } from "@/lib/reportEmbed";

describe("architect salary figures", () => {
  const stats = analyzeSalary();

  it("keeps the BLS national anchors", () => {
    expect(stats.national).toMatchObject({
      median: 99280,
      mean: 106260,
      p10: 62300,
      p25: 77960,
      p75: 126550,
      p90: 161420,
    });
  });

  it("ranks Wyoming first and New Mexico last, with New York on the national median", () => {
    expect(stats.states).toHaveLength(51);
    expect(stats.highest).toMatchObject({ name: "Wyoming", median: 120580, employment: 130, p75: 123500 });
    expect(stats.lowest).toMatchObject({ name: "New Mexico", median: 77720 });
    expect(stats.states.find((row) => row.name === "New York")?.vs).toBe(0);
  });

  it("recomputes the derived comparisons from the state rows", () => {
    expect(stats.spread).toBe(42860);
    expect(stats.spreadPercent.toFixed(1)).toBe("55.1");
    expect(stats.bottomAverage).toBe(78992);
    expect(stats.atMedianStates).toBe(20);
    expect(stats.includesDcAtMedian).toBe(true);
    expect(stats.at100kStates).toBe(17);
    expect(Math.round(stats.employmentRatio)).toBe(102);
    expect(stats.wideBottom.map((row) => row.name)).toEqual(["Louisiana", "Mississippi"]);
    expect(stats.top.find((row) => row.name === "Maryland")?.iqr).toBe(67420);
    expect(stats.bottom.find((row) => row.name === "Arkansas")?.iqr).toBe(36320);
  });

  it("uses a light-to-terracotta scale", () => {
    expect(colorForMedian(77720)).toBe("#f3efe8");
    expect(colorForMedian(120580)).toBe("#bf3a18");
  });
});

describe("architect salary article", () => {
  it("states the corrected counts and does not repeat the rejected claims", () => {
    expect(articleBody).toContain("and Oklahoma ($100,350)");
    expect(articleBody).toContain("Twenty states and the District of Columbia");
    expect(articleBody).toContain("Seventeen states and the District of Columbia are at or above $100,000");
    expect(articleBody).toContain("$78,992");
    expect(articleBody).toContain("102 times");
    expect(articleBody).toContain("55.1 percent");
    expect(articleBody).toContain("$124,940");
    expect(articleBody).toContain("not a wage for the District of Columbia area");
    expect(articleBody).not.toContain("79,012");
    expect(articleBody).not.toContain("Eighteen states and the District of Columbia report medians at or above");
    expect(articleBody).not.toContain("37 to 40");
    expect(articleBody).not.toContain("\u2014");
    expect(articleBody).not.toContain("\u2013");
  });

  it("keeps the tables, the directory links, and the map placeholder in the HTML", () => {
    expect(articleBody).toContain('id="architect-salary-table"');
    expect(articleBody).toContain("<td>Wyoming</td>");
    expect(articleBody).toContain("<td>New Mexico</td>");
    expect(articleBody).toContain('href="/d/architects"');
    expect(articleBody).toContain('href="/cities"');
    expect(articleBody).toContain('href="/about"');
    expect(articleBody).toContain('data-report="architect-salary-by-state"');
    expect(articleBody).toContain("wealthvieu.com");
  });

  it("uses the requested title, a short description, and the News category", () => {
    expect(META_TITLE).toBe("Architect Salary by State: 2026 Report");
    expect(META_DESCRIPTION.length).toBeLessThanOrEqual(160);
    expect(REPORT_CATEGORY).toBe("News");
    expect(architectSalaryJsonLd("https://sianaarchitecture.com")["@graph"][0].image).toBeUndefined();
  });

  it("expands the map shortcode into a placeholder the chart can mount", () => {
    const html = expandReportShortcodes("<p>Before</p>[map:architect-salary-by-state]");
    expect(html).toContain('data-report="architect-salary-by-state"');
    expect(html).toContain("report-embed-fallback");
    expect(expandReportShortcodes("[map:not a slug]")).toBe("[map:not a slug]");
  });

  it("is included in prerender as an article with dataset structured data", () => {
    const prerender = readFileSync(resolve(process.cwd(), "scripts/prerender.mjs"), "utf8");
    expect(prerender).toContain("writePracticePage");
    expect(prerender).toContain("CODE_REPORTS");
    expect(prerender).toContain("jsonLdForPracticePost");
    const reports = readFileSync(resolve(process.cwd(), "src/lib/codeReports.mjs"), "utf8");
    expect(reports).toContain("architectSalaryJsonLd");
    expect(reports).toContain("ARCHITECT_SALARY_REPORT");
  });
});
