import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { prepareArticleHeadings, tocHeadings } from "@/lib/articleToc.mjs";
import { markdownArticleToHtml } from "@/lib/arePassRatesMarkdown.mjs";
import {
  COVER_IMAGE_PATH,
  DATASET_CSV_PATH,
  DATASET_CSV_URL,
  LANDSCAPE_SALARY_REPORT,
  META_DESCRIPTION,
  META_TITLE,
  OG_IMAGE_URL,
  REPORT_CATEGORY,
  articleBody,
  landscapeArticleToHtml,
  landscapeSalaryJsonLd,
} from "@/lib/landscapeSalaryReport.mjs";
import source from "@/data/reports/landscape-architect-salary-source.json";

const root = process.cwd();
const markdown = readFileSync(resolve(root, "src/data/reports/landscape-architect-salary-by-state.md"), "utf8");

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

describe("landscape architect salary article", () => {
  const text = visibleText(articleBody);

  it("keeps the published wording, including every table cell", () => {
    expect(source.markdown.trim()).toBe(markdown.trim());
    expect(landscapeArticleToHtml(markdown)).toBe(articleBody);
    expect(markdownArticleToHtml(markdown)).toContain("Alabama");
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
    expect(articleBody).not.toContain("{cfg");
    expect(markdown).not.toContain("\u2014");
    expect(markdown).not.toContain("\u2013");
  });

  it("puts the CSV download under the primary state table", () => {
    expect(articleBody).toContain('class="landscape-data-table"');
    expect(articleBody).toContain('data-report="landscape-architect-salary-by-state"');
    expect(articleBody).toContain('id="landscape-architect-salary-by-state"');
    expect(articleBody).toContain('class="report-embed-fallback"');
    expect(articleBody).toContain("<td>Alabama</td>");
    expect(articleBody).toContain("$101,220");
    const download = `<a href="${DATASET_CSV_PATH}">Download the full dataset (CSV)</a>`;
    expect(articleBody).toContain(download);
    const tableAt = articleBody.indexOf('data-report="landscape-architect-salary-by-state"');
    const downloadAt = articleBody.indexOf(download);
    expect(tableAt).toBeGreaterThan(-1);
    expect(downloadAt).toBeGreaterThan(tableAt);
    expect(articleBody).toContain('href="/practice/architect-salary-by-state"');
    expect(articleBody).toContain('href="/d/architects"');
    expect(articleBody).toContain('href="/about"');
  });

  it("builds a contents list from the H2s", () => {
    const prepared = prepareArticleHeadings(articleBody);
    const contents = tocHeadings(prepared.headings);
    expect(contents.map((heading) => heading.text)).toEqual([
      "Key Findings",
      "Landscape Architect Salary by State in 2025",
      "Highest and Lowest Paying States for Landscape Architects",
      "Where Landscape Architects Work",
      "Top Paying Metro Areas for Landscape Architects",
      "Landscape Architects Compared With Architects by State",
      "Frequently Asked Questions",
      "Requesting a Copy of This Report",
      "Methodology",
      "Sources",
    ]);
    expect(contents.map((heading) => heading.text)).not.toContain("What is the average landscape architect salary in the US?");
    expect(prepared.html).toContain('id="key-findings"');
  });

  it("publishes the News meta title, description, and dataset JSON-LD", () => {
    expect(META_TITLE).toBe("Landscape Architect Salary by State: 2026 Report (BLS Data)");
    expect(META_DESCRIPTION).toBe("Landscape architect salary by state from BLS May 2025 data: median and mean pay, 10th to 90th percentile ranges, year-over-year change, and top paying metros.");
    expect(REPORT_CATEGORY).toBe("News");
    expect(LANDSCAPE_SALARY_REPORT.title).toBe("Landscape Architect Salary by State: 2026 Report");
    expect(LANDSCAPE_SALARY_REPORT.slug).toBe("landscape-architect-salary-by-state");
    expect(LANDSCAPE_SALARY_REPORT.published_at).toBe("2026-12-11");
    expect(LANDSCAPE_SALARY_REPORT.hero_image_url).toBe(COVER_IMAGE_PATH);
    expect(LANDSCAPE_SALARY_REPORT.og_image_url).toBe(OG_IMAGE_URL);
    const jsonld = landscapeSalaryJsonLd("https://sianaarchitecture.com");
    expect(jsonld["@graph"][0]).toMatchObject({
      "@type": "Article",
      headline: META_TITLE,
      description: META_DESCRIPTION,
      datePublished: "2026-12-11",
      articleSection: "News",
      url: "https://sianaarchitecture.com/practice/landscape-architect-salary-by-state",
      image: OG_IMAGE_URL,
    });
    expect(jsonld["@graph"][1]).toMatchObject({
      "@type": "Dataset",
      distribution: {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: DATASET_CSV_URL,
      },
    });
    expect(jsonld["@graph"][1].image).toBeUndefined();
    const reports = readFileSync(resolve(root, "src/lib/codeReports.mjs"), "utf8");
    expect(reports).toContain("landscapeSalaryJsonLd");
    expect(reports).toContain("bodyHasLandscapeReport");
    expect(readFileSync(resolve(root, "public/data/landscape-architect-salary-by-state.csv"), "utf8")).toContain("Alabama,AL,230.0");
    const migration = readFileSync(
      resolve(root, "supabase/migrations/20261211193000_landscape_architect_salary_by_state.sql"),
      "utf8",
    );
    expect(migration).toContain(articleBody);
    expect(migration).toContain("status");
    expect(migration).toContain("'published'");
    expect(migration).toContain("'News'");
    expect(migration).toContain(COVER_IMAGE_PATH);
    expect(migration).toContain(OG_IMAGE_URL);
    expect(migration).not.toContain("\u2014");
    expect(migration).not.toContain("\u2013");
    expect(migration).not.toMatch(/update public\.posts/i);
  });
});
