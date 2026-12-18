/**
 * Building permits by state, Census Building Permits Survey 2025.
 * News metric piece published 2026-12-18.
 *
 * The article text is the Markdown in src/data/reports. The public CSV is the
 * same state file readers can download from the article.
 */
import source from "../data/reports/building-permits-by-state-source.json" with { type: "json" };
import { metricArticleToHtml, metricJsonLd } from "./weeklyMetricReports.mjs";

export const REPORT_SLUG = "building-permits-by-state";

/** Card and article header. Root-relative so preview deploys serve the file. */
export const COVER_IMAGE_PATH = "/practice/building-permits-by-state/cover-1600x900.webp";

/** Open Graph, Twitter, and Article JSON-LD. Absolute, 1200x630. */
export const OG_IMAGE_URL = "https://www.sianaarchitecture.com/practice/building-permits-by-state/og-1200x630.webp";

export const COVER_ALT =
  "Horizontal bar chart of the top 10 US states by residential building permits in 2025 led by Texas and Florida";

export const META_TITLE = "Building Permits by State: 2026 Report (Census Data)";

export const META_DESCRIPTION =
  "Building permits by state from the US Census Bureau 2025 survey: 1,431,616 residential units, state rankings, multifamily share, valuation, and one-year change.";

export const REPORT_CATEGORY = "News";

/** Public download. Also the Dataset distribution URL. */
export const DATASET_CSV_PATH = "/data/building-permits-by-state.csv";
export const DATASET_CSV_URL = "https://www.sianaarchitecture.com/data/building-permits-by-state.csv";

const PRIMARY_HEADING = "The Building Permits by State - 2025";

const REPORT_META = {
  slug: REPORT_SLUG,
  title: "Building Permits by State: 2026 Report",
  metaTitle: META_TITLE,
  metaDescription: META_DESCRIPTION,
  publishedAt: "2026-12-18",
  primaryHeading: PRIMARY_HEADING,
  datasetName: "Building Permits by State (2025 Annual)",
  datasetDescription:
    "State-level residential building permits, single-family and 5-plus-unit multifamily counts, valuation, and 2024-2025 percent change from the US Census Bureau Building Permits Survey.",
  isBasedOn: "https://www2.census.gov/econ/bps/State/st2025a.txt",
  temporalCoverage: "2022/2025",
  variableMeasured: [
    "Total units",
    "Single-family units",
    "5+ unit multifamily",
    "5+ unit share",
    "Average valuation per unit",
    "Change versus 2024",
  ],
};

export function buildingPermitsArticleToHtml(markdown) {
  return metricArticleToHtml(markdown, REPORT_META);
}

export const articleBody = buildingPermitsArticleToHtml(source.markdown);

export const BUILDING_PERMITS_REPORT = {
  slug: REPORT_SLUG,
  title: REPORT_META.title,
  excerpt:
    "Analyzes US Census Bureau Building Permits Survey 2022-2025 files to rank all 50 states, DC, and top metros by residential units, multifamily share, and valuation.",
  category: REPORT_CATEGORY,
  author: "Siana Architecture",
  body: articleBody,
  meta_title: META_TITLE,
  meta_description: META_DESCRIPTION,
  published_at: "2026-12-18",
  kind: "resource",
  hero_image_url: COVER_IMAGE_PATH,
  og_image_url: OG_IMAGE_URL,
};

export function buildingPermitsJsonLd(siteUrl) {
  return metricJsonLd(siteUrl, REPORT_META);
}

export function bodyHasBuildingPermitsReport(html) {
  return typeof html === "string" && html.includes(`data-report="${REPORT_SLUG}"`);
}
