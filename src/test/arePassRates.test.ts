import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { prepareArticleHeadings, tocHeadings } from "@/lib/articleToc.mjs";
import { parseCsv, rankSchools } from "@/lib/arePassRatesData.mjs";
import { markdownArticleToHtml } from "@/lib/arePassRatesMarkdown.mjs";
import {
  ARE_PASS_RATES_REPORT,
  COVER_IMAGE_PATH,
  META_DESCRIPTION,
  META_TITLE,
  OG_IMAGE_URL,
  REPORT_CATEGORY,
  arePassRatesJsonLd,
  articleBody,
} from "@/lib/arePassRatesReport.mjs";
import schools from "@/data/reports/are-pass-rates-schools.json";
import source from "@/data/reports/are-pass-rates-source.json";

const root = process.cwd();
const markdown = readFileSync(resolve(root, "src/data/reports/are-pass-rates-by-school.md"), "utf8");
const csv = readFileSync(resolve(root, "src/data/reports/ncarb-school-pass-rates-2021-2025.csv"), "utf8");
const summary = JSON.parse(readFileSync(resolve(root, "src/data/reports/ncarb-school-summary.json"), "utf8"));

function decode(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function visibleText(html) {
  return decode(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+([.,;:)])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

describe("ARE pass rate figures", () => {
  const ranked = rankSchools(parseCsv(csv));

  it("ranks the same 146 schools the article table prints", () => {
    expect(ranked).toHaveLength(146);
    expect(schools).toEqual(ranked);
    const waterloo = ranked.find((row) => row.school === "University of Waterloo");
    const princeton = ranked.find((row) => row.school === "Princeton University");
    const sharjah = ranked.find((row) => row.school === "American University of Sharjah");
    const tied = ranked.find((row) => row.school === "Andrews University");
    expect(waterloo).toMatchObject({ rankLabel: "1", averageLabel: "91.7%", compositeLabel: "85.7%", extreme2025: 5, state: "Ontario" });
    expect(princeton).toMatchObject({ rankLabel: "2", averageLabel: "84.3%", compositeLabel: "79.6%", extreme2025: 0 });
    expect(sharjah).toMatchObject({ state: "No state listed", rankLabel: "138", averageLabel: "31.5%" });
    expect(tied).toMatchObject({ rankLabel: "=113", averageLabel: "48.0%" });
    expect(ranked.find((row) => row.school === "Fairmont State University")?.compositeLabel).toBe("n/a");
  });

  it("matches the school summary for every ranked average", () => {
    for (const row of ranked) {
      const entry = summary[row.school];
      expect(entry, row.school).toBeTruthy();
      expect(Math.round(entry.avg25 * 10) / 10).toBe(row.average2025);
      expect(entry.ext25).toBe(row.extreme2025);
      if (entry.avg5 == null) expect(row.composite).toBeNull();
      else expect(Math.round(entry.avg5 * 10) / 10).toBe(row.composite);
    }
  });
});

describe("ARE pass rates article", () => {
  const text = visibleText(articleBody);

  it("keeps the published wording, including every table cell", () => {
    expect(source.markdown.trim()).toBe(markdown.trim());
    expect(markdownArticleToHtml(markdown)).toBe(articleBody);
    const lines = markdown.split("\n").map((line) => line.trim()).filter(Boolean);
    for (const line of lines) {
      if (/^\|?\s*:?-{3,}/.test(line)) continue;
      const plain = line
        .replace(/^#{1,3}\s+/, "")
        .replace(/^\*\*(.+)\*\*$/, "$1")
        .replace(/^\s*[-*]\s+/, "")
        .replace(/^\s*\d+\.\s+/, "")
        .replace(/\*\*(.+?)\*\*/g, "$1")
        .replace(/\*(.+?)\*/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/^\||\|$/g, "")
        .split("|")
        .map((cell) => cell.trim())
        .filter(Boolean)
        .join(" ");
      expect(text, plain).toContain(plain);
    }
    expect(articleBody).not.toContain("\u2014");
    expect(articleBody).not.toContain("\u2013");
  });

  it("keeps a plain HTML table inside the interactive placeholder", () => {
    expect(articleBody).toContain('data-report="are-pass-rates-by-school"');
    expect(articleBody).toContain('class="report-embed-fallback"');
    expect(articleBody).toContain('id="are-pass-rates-full-list"');
    expect(articleBody).toContain("<td>Yale University</td>");
    expect(articleBody).toContain("0% or 100% cells in 2025");
    expect(articleBody).toContain('href="/practice/architect-salary-by-state"');
  });

  it("builds a contents list from the H2s", () => {
    const prepared = prepareArticleHeadings(articleBody);
    const contents = tocHeadings(prepared.headings);
    expect(contents.length).toBeGreaterThanOrEqual(3);
    expect(contents.map((heading) => heading.text)).toEqual(expect.arrayContaining([
      "Key findings",
      "Full List of the 146 Ranked Schools (Alphabetical)",
      "Methodology",
      "Frequently Asked Questions",
      "Sources",
    ]));
    expect(contents.map((heading) => heading.text)).not.toContain("What is the average ARE pass rate?");
    expect(prepared.html).toContain('id="key-findings"');
  });

  it("publishes the News meta title, description, and dataset JSON-LD", () => {
    expect(META_TITLE).toBe("ARE Pass Rates by School: 2026 Report (NCARB Data)");
    expect(META_DESCRIPTION).toBe("ARE pass rates for 146 architecture schools from NCARB's 2025 data, with five-year composites, division leaders and a full school-by-school table.");
    expect(REPORT_CATEGORY).toBe("News");
    expect(ARE_PASS_RATES_REPORT.title).toBe("ARE Pass Rates by School: 2026 Report");
    expect(ARE_PASS_RATES_REPORT.slug).toBe("are-pass-rates-by-school");
    expect(ARE_PASS_RATES_REPORT.hero_image_url).toBe(COVER_IMAGE_PATH);
    expect(ARE_PASS_RATES_REPORT.og_image_url).toBe(OG_IMAGE_URL);
    const jsonld = arePassRatesJsonLd("https://sianaarchitecture.com");
    expect(jsonld["@graph"][0]).toMatchObject({
      "@type": "Article",
      headline: META_TITLE,
      description: META_DESCRIPTION,
      datePublished: "2026-12-10",
      articleSection: "News",
      url: "https://sianaarchitecture.com/practice/are-pass-rates-by-school",
      image: OG_IMAGE_URL,
    });
    expect(jsonld["@graph"][1].image).toBeUndefined();
    expect(jsonld["@graph"][1]["@type"]).toBe("Dataset");
    const prerender = readFileSync(resolve(root, "scripts/prerender.mjs"), "utf8");
    expect(prerender).toContain("CODE_REPORTS");
    expect(prerender).toContain("absoluteUrl(p.og_image_url) || absoluteUrl(p.hero_image_url)");
    expect(readFileSync(resolve(root, "src/lib/codeReports.mjs"), "utf8")).toContain("arePassRatesJsonLd");
  });
});
