/**
 * Landscape architect salary by state, May 2025 (SOC 17-1012).
 *
 * The article text is the Markdown in src/data/reports. The public CSV is the
 * same state file readers can download from the article.
 */
import source from "../data/reports/landscape-architect-salary-source.json" with { type: "json" };
import { markdownArticleToHtml } from "./arePassRatesMarkdown.mjs";

export const REPORT_SLUG = "landscape-architect-salary-by-state";

/** Card and article header. Root-relative so preview deploys serve the file. */
export const COVER_IMAGE_PATH = "/practice/landscape-architect-salary-by-state/cover-1600x900.webp";

/** Open Graph, Twitter, and Article JSON-LD. Absolute, 1200x630. */
export const OG_IMAGE_URL = "https://www.sianaarchitecture.com/practice/landscape-architect-salary-by-state/og-1200x630.webp";

export const COVER_ALT =
  "Bar chart of the eight highest state median wages for landscape architects in May 2025, led by Alabama at $101,220";

export const META_TITLE = "Landscape Architect Salary by State: 2026 Report (BLS Data)";

export const META_DESCRIPTION =
  "Landscape architect salary by state from BLS May 2025 data: median and mean pay, 10th to 90th percentile ranges, year-over-year change, and top paying metros.";

export const REPORT_CATEGORY = "News";

/** Public download. Also the Dataset distribution URL. */
export const DATASET_CSV_PATH = "/data/landscape-architect-salary-by-state.csv";
export const DATASET_CSV_URL = "https://www.sianaarchitecture.com/data/landscape-architect-salary-by-state.csv";

const PRIMARY_HEADING = "The Landscape Architect Salary by State - May 2025";
const PRIMARY_ID = "landscape-architect-salary-by-state";

export function landscapeArticleToHtml(markdown) {
  const html = markdownArticleToHtml(markdown);
  const plainHeading = `<h3>${PRIMARY_HEADING}</h3>`;
  const start = html.indexOf(plainHeading);
  const tableStart = start === -1 ? -1 : html.indexOf("<table>", start);
  const tableEnd = tableStart === -1 ? -1 : html.indexOf("</table>", tableStart);
  if (start === -1 || tableEnd === -1) {
    throw new Error("Landscape salary article is missing its primary state table");
  }
  const table = html
    .slice(tableStart, tableEnd + "</table>".length)
    .replace("<table>", `<table aria-labelledby="${PRIMARY_ID}">`);
  const assembled = (
    html.slice(0, start) +
    `<h3 id="${PRIMARY_ID}">${PRIMARY_HEADING}</h3>` +
    `<div data-report="${REPORT_SLUG}"><div class="report-embed-fallback">${table}</div></div>` +
    html.slice(tableEnd + "</table>".length)
  );
  // Wide wage tables scroll inside the column instead of squeezing figures off the screen.
  return assembled.replaceAll("<table", '<table class="landscape-data-table"');
}

export const articleBody = landscapeArticleToHtml(source.markdown);

export const LANDSCAPE_SALARY_REPORT = {
  slug: REPORT_SLUG,
  title: "Landscape Architect Salary by State: 2026 Report",
  excerpt: "Compiles BLS OEWS May 2025 wage files for landscape architects across states, metro areas, and the prior year, with a CSV of every state.",
  category: REPORT_CATEGORY,
  author: "Siana Architecture",
  body: articleBody,
  meta_title: META_TITLE,
  meta_description: META_DESCRIPTION,
  published_at: "2026-12-11",
  kind: "resource",
  hero_image_url: COVER_IMAGE_PATH,
  og_image_url: OG_IMAGE_URL,
};

export function landscapeSalaryJsonLd(siteUrl, report = LANDSCAPE_SALARY_REPORT) {
  const pageUrl = `${siteUrl}/practice/${report.slug}`;
  const org = {
    "@type": "Organization",
    name: "Siana Architecture",
    url: siteUrl,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: report.meta_title || report.title,
        description: report.meta_description,
        datePublished: report.published_at,
        dateModified: report.published_at,
        author: org,
        publisher: org,
        mainEntityOfPage: pageUrl,
        articleSection: report.category,
        url: pageUrl,
        image: OG_IMAGE_URL,
      },
      {
        "@type": "Dataset",
        name: "Landscape architect salary by state, May 2025",
        description: "State-level OEWS wages and employment for landscape architects (SOC 17-1012) in May 2025, with the May 2024 median and the percent change, compiled by Siana Architecture.",
        creator: org,
        isBasedOn: "https://www.bls.gov/oes/special-requests/oesm25st.zip",
        temporalCoverage: "2024/2025",
        spatialCoverage: "United States",
        variableMeasured: [
          "Employment",
          "Median annual wage",
          "Mean annual wage",
          "10th percentile annual wage",
          "90th percentile annual wage",
          "Median change versus May 2024",
        ],
        distribution: {
          "@type": "DataDownload",
          encodingFormat: "text/csv",
          contentUrl: DATASET_CSV_URL,
        },
        url: pageUrl,
      },
    ],
  };
}

export function bodyHasLandscapeReport(html) {
  return typeof html === "string" && (
    html.includes(`[map:${REPORT_SLUG}]`) || html.includes(`data-report="${REPORT_SLUG}"`)
  );
}
