/**
 * ARE pass rates by school, 2026.
 *
 * The article text is the Markdown in src/data/reports. Figures in the long
 * table are the published text; the same rows are ranked from the NCARB CSV
 * for the interactive table. Both have to agree.
 */
import source from "../data/reports/are-pass-rates-source.json" with { type: "json" };
import { markdownArticleToHtml } from "./arePassRatesMarkdown.mjs";

export const REPORT_SLUG = "are-pass-rates-by-school";

/** Card and article header. Root-relative so preview deploys serve the file. */
export const COVER_IMAGE_PATH = "/practice/are-pass-rates-by-school/cover-1600x900.webp";

/** Open Graph, Twitter, and Article JSON-LD. Absolute, 1200x630. */
export const OG_IMAGE_URL = "https://www.sianaarchitecture.com/practice/are-pass-rates-by-school/og-1200x630.webp";

export const COVER_ALT =
  "Bar chart of the top 10 architecture schools by 2025 average ARE pass rate, led by Princeton University at 84.3%";

export const META_TITLE = "ARE Pass Rates by School: 2026 Report (NCARB Data)";

export const META_DESCRIPTION =
  "ARE pass rates for 146 architecture schools from NCARB's 2025 data, with five-year composites, division leaders and a full school-by-school table.";

export const REPORT_CATEGORY = "News";

export const articleBody = markdownArticleToHtml(source.markdown);

export const ARE_PASS_RATES_REPORT = {
  slug: REPORT_SLUG,
  title: "ARE Pass Rates by School: 2026 Report",
  excerpt: META_DESCRIPTION,
  category: REPORT_CATEGORY,
  author: "Siana Architecture",
  body: articleBody,
  meta_title: META_TITLE,
  meta_description: META_DESCRIPTION,
  published_at: "2026-12-10",
  kind: "resource",
  hero_image_url: COVER_IMAGE_PATH,
  og_image_url: OG_IMAGE_URL,
};

export function arePassRatesJsonLd(siteUrl, report = ARE_PASS_RATES_REPORT) {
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
        name: "ARE 5.0 pass rates by school, 2021-2025",
        description: "School-level ARE 5.0 division pass rates for 2021 to 2025 from NCARB's pass rates by school dashboard, with a 2025 six-division average and a five-year composite calculated by Siana Architecture.",
        creator: org,
        isBasedOn: "https://www.ncarb.org/pass-the-are/pass-rates/are5-pass-rates-school",
        temporalCoverage: "2021/2025",
        spatialCoverage: "Schools listed on NCARB's ARE 5.0 Pass Rates by School dashboard",
        variableMeasured: ["Division pass rate", "2025 average of six divisions", "2021-2025 composite"],
        url: pageUrl,
      },
    ],
  };
}

export function bodyHasAreReport(html) {
  return typeof html === "string" && (
    html.includes(`[map:${REPORT_SLUG}]`) || html.includes(`data-report="${REPORT_SLUG}"`)
  );
}
