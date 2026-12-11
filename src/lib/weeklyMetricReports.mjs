/**
 * Days 2-7 of the weekly metric series, scheduled 12-17 December 2026.
 *
 * These rows are inserted as drafts. They are intentionally absent from
 * CODE_REPORTS: that list is prerendered and added to the sitemap even when
 * the database row is missing. A draft stays off /practice, sitemap.xml,
 * llms.txt, and the prerendered routes. Flipping posts.status to 'published'
 * and redeploying is enough, because generate:seo and prerender read
 * published rows, and the body marker below attaches Dataset JSON-LD.
 *
 * The article text is the Markdown in src/data/reports. The public CSV is the
 * file readers download from the article.
 */
import { markdownArticleToHtml } from "./arePassRatesMarkdown.mjs";

const SITE = "https://www.sianaarchitecture.com";

const WAGE_VARIABLES = [
  "Employment",
  "Median annual wage",
  "Mean annual wage",
  "10th percentile annual wage",
  "90th percentile annual wage",
  "Median change versus May 2024",
];

export const METRIC_REPORTS = [
  {
    slug: "how-long-does-it-take-to-become-an-architect",
    title: "How Long Does It Take to Become an Architect: 2026 Report",
    metaTitle: "How Long Does It Take to Become an Architect? 2026 Report",
    metaDescription:
      "How long does it take to become an architect? NCARB 2025 data: 12.3 years on average, 4.3 years for the AXP, 2 years for the ARE, plus gaps by group.",
    excerpt:
      "Reads NCARB's 2025 and 2026 licensure reports to time each step to an architecture license, from degree to exam, by group and cohort.",
    publishedAt: "2026-12-12",
    coverAlt:
      "Bar chart of average years to architecture licensure in 2025: Hispanic or Latino 13.5, all new architects 12.3, women 11.7, Asian candidates 11.3",
    primaryHeading: "The Time to Become an Architect by Licensure Step - 2025",
    datasetName: "Time to become an architect, 2025",
    datasetDescription:
      "Licensure-step timings from NCARB by the Numbers 2026 (2025 data) and the 2025 edition, compiled by Siana Architecture.",
    isBasedOn: "https://www.ncarb.org/nbtn2026/state-of-licensure",
    temporalCoverage: "2012/2025",
    variableMeasured: ["Licensure step", "Time", "Measure"],
  },
  {
    slug: "number-of-architecture-firms-by-state",
    title: "Number of Architecture Firms by State: 2026 Report",
    metaTitle: "Number of Architecture Firms by State: 2026 Report",
    metaDescription:
      "Number of architecture firms by state from BLS QCEW 2025 data: 29,991 US establishments, state counts, pay, five-year growth, and firm size.",
    excerpt:
      "Combines BLS QCEW establishment counts for 2020, 2024, and 2025 with Census size classes to map architecture offices in every state.",
    publishedAt: "2026-12-13",
    coverAlt:
      "Bar chart of the eight states with the most private architectural services establishments in 2025, led by California with 4,262",
    primaryHeading: "The Number of Architecture Firms by State - 2025",
    datasetName: "Number of architecture firms by state, 2025",
    datasetDescription:
      "Private architectural services establishments (NAICS 541310) by state for 2020, 2024, and 2025, with employment and average pay, compiled by Siana Architecture.",
    isBasedOn: "https://data.bls.gov/cew/data/api/2025/a/industry/541310.csv",
    temporalCoverage: "2020/2025",
    variableMeasured: [
      "Establishments",
      "Employment",
      "Employees per establishment",
      "Average annual pay",
      "Establishment change since 2020",
    ],
  },
  {
    slug: "interior-designer-salary-by-state",
    title: "Interior Designer Salary by State: 2026 Report",
    metaTitle: "Interior Designer Salary by State: 2026 Report (BLS Data)",
    metaDescription:
      "Interior designer salary by state from BLS May 2025 data: median and mean pay, pay ranges, change since May 2024, top metros, and job concentration.",
    excerpt:
      "Draws on BLS OEWS May 2025 and May 2024 wage files to compare interior designer pay and jobs across states and metro areas, with a CSV.",
    publishedAt: "2026-12-14",
    coverAlt:
      "Bar chart of the eight highest median wages for interior designers by state in May 2025, led by the District of Columbia at $98,450",
    primaryHeading: "The Interior Designer Salary by State - May 2025",
    datasetName: "Interior designer salary by state, May 2025",
    datasetDescription:
      "State-level OEWS wages and employment for interior designers (SOC 27-1025) in May 2025, with the May 2024 median and the percent change, compiled by Siana Architecture.",
    isBasedOn: "https://www.bls.gov/oes/special-requests/oesm25st.zip",
    temporalCoverage: "2024/2025",
    variableMeasured: WAGE_VARIABLES,
  },
  {
    slug: "women-in-architecture-statistics",
    title: "Women in Architecture Statistics: 2026 Report",
    metaTitle: "Women in Architecture Statistics: 2026 Report (NCARB, BLS)",
    metaDescription:
      "Women in architecture statistics for 2025: 28% of architects, 47% of licensure candidates, 29.8% of employed architects, and licensure timelines by gender.",
    excerpt:
      "Joins NCARB 2025 demographic data with BLS Current Population Survey counts to follow women from candidate to licensed architect.",
    publishedAt: "2026-12-15",
    coverAlt:
      "Bar chart of the share of women at each stage of the architecture profession in 2025, from 53% of new Record holders to 28% of licensed architects",
    primaryHeading: "The Share of Women at Each Stage of the Architecture Profession - 2025",
    datasetName: "Women in architecture statistics, 2025",
    datasetDescription:
      "Shares of women across licensure stages and related occupations in 2025, from NCARB by the Numbers and the BLS Current Population Survey, compiled by Siana Architecture.",
    isBasedOn: "https://www.ncarb.org/nbtn2026/demographics",
    temporalCoverage: "2021/2025",
    variableMeasured: ["Share of women", "Licensure stage", "Occupation"],
  },
  {
    slug: "nonresidential-construction-spending",
    title: "Nonresidential Construction Spending: 2026 Report",
    metaTitle: "Nonresidential Construction Spending: 2026 Report (Census Data)",
    metaDescription:
      "Nonresidential construction spending hit $1,338.0 billion (SAAR) in October 2026. Census data by category, private vs public, growth, and year-to-date totals.",
    excerpt:
      "Breaks down the Census Bureau's October 2026 construction spending release by building type, owner, and year-to-date totals.",
    publishedAt: "2026-12-16",
    coverAlt:
      "Bar chart of US nonresidential construction spending by category in October 2026, with office highlighted at $171 billion",
    primaryHeading: "The Nonresidential Construction Spending by Category - October 2026",
    datasetName: "Nonresidential construction spending, October 2026",
    datasetDescription:
      "US Census Bureau construction spending for nonresidential categories in October 2026, with private and public splits and year-to-date totals, compiled by Siana Architecture.",
    isBasedOn: "https://www.census.gov/construction/c30/pdf/release.pdf",
    temporalCoverage: "2025/2026",
    variableMeasured: [
      "Seasonally adjusted annual rate",
      "Private spending",
      "Public spending",
      "Year-over-year change",
      "Year-to-date spending",
    ],
  },
  {
    slug: "architectural-drafter-salary-by-state",
    title: "Architectural Drafter Salary by State: 2026 Report",
    metaTitle: "Architectural Drafter Salary by State: 2026 Report (BLS Data)",
    metaDescription:
      "Architectural drafter salary by state from BLS May 2025 data for architectural and civil drafters: median pay, ranges, one-year change, and top metros.",
    excerpt:
      "Uses BLS OEWS May 2025 and May 2024 files for architectural and civil drafters to rank state and metro pay, with every state in a CSV.",
    publishedAt: "2026-12-17",
    coverAlt:
      "Bar chart of the eight highest median wages for architectural and civil drafters by state in May 2025, led by the District of Columbia at $97,880",
    primaryHeading: "The Architectural Drafter Salary by State - May 2025",
    datasetName: "Architectural and civil drafter salary by state, May 2025",
    datasetDescription:
      "State-level OEWS wages and employment for architectural and civil drafters (SOC 17-3011) in May 2025, with the May 2024 median and the percent change, compiled by Siana Architecture.",
    isBasedOn: "https://www.bls.gov/oes/special-requests/oesm25st.zip",
    temporalCoverage: "2024/2025",
    variableMeasured: WAGE_VARIABLES,
  },
];

export const DRAFT_METRIC_SLUGS = METRIC_REPORTS.map((report) => report.slug);

export const CHART_COVER_ALT = Object.fromEntries(
  METRIC_REPORTS.map((report) => [report.slug, report.coverAlt]),
);

export function metricReportBySlug(slug) {
  return METRIC_REPORTS.find((report) => report.slug === slug) || null;
}

export function coverImagePath(slug) {
  return `/practice/${slug}/cover-1600x900.webp`;
}

export function ogImageUrl(slug) {
  return `${SITE}/practice/${slug}/og-1200x630.webp`;
}

export function datasetCsvPath(slug) {
  return `/data/${slug}.csv`;
}

export function datasetCsvUrl(slug) {
  return `${SITE}/data/${slug}.csv`;
}

export function metricArticleToHtml(markdown, report) {
  const html = markdownArticleToHtml(markdown);
  const plainHeading = `<h3>${report.primaryHeading}</h3>`;
  const start = html.indexOf(plainHeading);
  const tableStart = start === -1 ? -1 : html.indexOf("<table>", start);
  const tableEnd = tableStart === -1 ? -1 : html.indexOf("</table>", tableStart);
  if (start === -1 || tableEnd === -1) {
    throw new Error(`${report.slug} is missing its primary table`);
  }
  const table = html
    .slice(tableStart, tableEnd + "</table>".length)
    .replace("<table>", `<table aria-labelledby="${report.slug}">`);
  const assembled = (
    html.slice(0, start) +
    `<h3 id="${report.slug}">${report.primaryHeading}</h3>` +
    `<div data-report="${report.slug}"><div class="report-embed-fallback">${table}</div></div>` +
    html.slice(tableEnd + "</table>".length)
  );
  // Wide tables scroll inside the column instead of squeezing figures off the screen.
  return assembled.replaceAll("<table", '<table class="metric-data-table"');
}

export function metricJsonLd(siteUrl, report) {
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
        headline: report.metaTitle || report.title,
        description: report.metaDescription,
        datePublished: report.publishedAt,
        dateModified: report.publishedAt,
        author: org,
        publisher: org,
        mainEntityOfPage: pageUrl,
        articleSection: "News",
        url: pageUrl,
        image: ogImageUrl(report.slug),
      },
      {
        "@type": "Dataset",
        name: report.datasetName,
        description: report.datasetDescription,
        creator: org,
        isBasedOn: report.isBasedOn,
        temporalCoverage: report.temporalCoverage,
        spatialCoverage: "United States",
        variableMeasured: report.variableMeasured,
        distribution: {
          "@type": "DataDownload",
          encodingFormat: "text/csv",
          contentUrl: datasetCsvUrl(report.slug),
        },
        url: pageUrl,
      },
    ],
  };
}

export function bodyHasMetricReport(html) {
  if (typeof html !== "string") return false;
  return METRIC_REPORTS.some((report) => html.includes(`data-report="${report.slug}"`));
}

/** Dataset JSON-LD for a published body. Null when the HTML is not one of these pieces. */
export function metricJsonLdForBody(siteUrl, body) {
  if (typeof body !== "string") return null;
  const report = METRIC_REPORTS.find((item) => body.includes(`data-report="${item.slug}"`));
  return report ? metricJsonLd(siteUrl, report) : null;
}
