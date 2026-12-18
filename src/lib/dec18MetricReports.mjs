/**
 * Days 2-7 of the 18-24 December 2026 metric series.
 *
 * These rows are inserted as drafts. They are intentionally absent from
 * CODE_REPORTS: that list is prerendered and added to the sitemap even when
 * the database row is missing. A draft stays off /practice, sitemap.xml,
 * llms.txt, and the prerendered routes. Flipping posts.status to 'published'
 * and redeploying is enough, because generate:seo and prerender read
 * published rows, and the body marker below attaches Dataset JSON-LD.
 *
 * Day 1 (building-permits-by-state) is published and lives in
 * buildingPermitsReport.mjs, which is on CODE_REPORTS.
 *
 * The article text is the Markdown in src/data/reports. The public CSV is the
 * file readers download from the article.
 */
import { metricArticleToHtml, metricJsonLd } from "./weeklyMetricReports.mjs";

export const DEC18_REPORTS = [
  {
    slug: "architecture-job-outlook",
    title: "Architecture Job Outlook: 2026 Report",
    metaTitle: "Architecture Job Outlook: 2026 Report (BLS Data)",
    metaDescription:
      "Architecture job outlook from BLS 2025-2035 projections: 4.3% growth for architects, annual openings, replacement demand, and median pay across 13 AEC occupations.",
    excerpt:
      "Compiles BLS 2025-2035 Employment Projections across 13 architecture, engineering, planning, and construction occupations with annual openings, replacement share, and 2025 median pay.",
    publishedAt: "2026-12-19",
    coverAlt:
      "Horizontal bar chart comparing BLS 2025-2035 projected employment growth across 12 architecture and AEC occupations against the US average",
    primaryHeading: "The Architecture and AEC Job Outlook - 2025 to 2035",
    datasetName: "Architecture and AEC Employment Projections (2025-2035)",
    datasetDescription:
      "BLS 2025-2035 employment projections, annual openings, self-employment share, and 2025 median wages for 13 architecture and AEC occupations.",
    isBasedOn: "https://www.bls.gov/emp/tables/emp-by-detailed-occupation.htm",
    temporalCoverage: "2025/2035",
    variableMeasured: [
      "Employment 2025",
      "Employment 2035",
      "10-year change",
      "Annual openings",
      "2025 median wage",
    ],
  },
  {
    slug: "residential-construction-spending",
    title: "Residential Construction Spending: 2026 Report",
    metaTitle: "Residential Construction Spending: 2026 Report (Census Data)",
    metaDescription:
      "Residential construction spending from Census C30 data, 2012 to 2025: $936.1 billion in 2025, with single-family, multifamily, improvements, and public housing.",
    excerpt:
      "Tracks 14 years of US Census Bureau C30 Construction Spending data (2012-2025) across private single-family, multifamily, home improvements, and public residential outlays.",
    publishedAt: "2026-12-20",
    coverAlt:
      "Stacked bar chart of annual US private residential construction spending from 2012 through 2025 split by single-family, improvements, and multifamily",
    primaryHeading: "The US Residential Construction Spending - 2012 to 2025",
    datasetName: "US Residential Construction Spending (2012-2025)",
    datasetDescription:
      "Annual US residential construction value put in place (2012-2025) by private single-family, private multifamily, private improvements, and public residential segments.",
    isBasedOn: "https://www.census.gov/construction/c30/historical_data.html",
    temporalCoverage: "2012/2025",
    variableMeasured: [
      "Total residential spending",
      "Private residential spending",
      "Public residential spending",
      "Total US construction",
      "Residential share of total",
    ],
  },
  {
    slug: "leed-certified-buildings-by-state",
    title: "LEED Certified Buildings by State: 2026 Report",
    metaTitle: "LEED Certified Buildings by State: 2026 Report (USGBC Data)",
    metaDescription:
      "LEED certified buildings by state from USGBC 2025 rankings: gross square feet per capita, project counts, average building size, credentials, and residential leaders.",
    excerpt:
      "Compares USGBC Top 10 States for LEED 2025 and 2024 rankings by certified gross square feet per capita, project counts, average building size, credentials, and residential LEED leaders.",
    publishedAt: "2026-12-21",
    coverAlt:
      "Horizontal bar chart of the Top 10 US states for LEED certified buildings in 2025 ranked by gross square feet per capita",
    primaryHeading: "The Top 10 States for LEED Certified Buildings - 2025",
    datasetName: "Top 10 States for LEED Certified Buildings (2025)",
    datasetDescription:
      "USGBC 2025 and 2024 Top 10 States for LEED plus District of Columbia: per-capita gross square feet, total certified projects, total gross square feet, and average project footprint.",
    isBasedOn: "https://www.usgbc.org/top-10-leed-2025",
    temporalCoverage: "2024/2025",
    variableMeasured: [
      "Gross square feet per capita",
      "Certified projects",
      "Total gross square feet",
      "Average square feet per project",
      "2024 rank",
    ],
  },
  {
    slug: "number-of-engineering-firms-by-state",
    title: "Number of Engineering Firms by State: 2026 Report",
    metaTitle: "Number of Engineering Firms by State: 2026 Report (Census Data)",
    metaDescription:
      "Number of engineering firms by state from Census CBP 2023: 63,233 establishments, employment, average pay, firm size, and the largest metro areas.",
    excerpt:
      "Maps all 50 states, DC, and top metros using US Census Bureau County Business Patterns 2023 and 2022 data for Engineering Services (NAICS 541330), including headcount, pay, and firm size.",
    publishedAt: "2026-12-22",
    coverAlt:
      "Horizontal bar chart of the top 10 US states by engineering services employer establishments in 2023 led by California and Texas",
    primaryHeading: "The Number of Engineering Firms by State - 2023",
    datasetName: "Number of Engineering Firms by State (2023 CBP)",
    datasetDescription:
      "State-level NAICS 541330 Engineering Services establishments, employment, annual payroll, average pay, and 2022-2023 change from US Census County Business Patterns.",
    isBasedOn: "https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23st.zip",
    temporalCoverage: "2022/2023",
    variableMeasured: [
      "Engineering establishments",
      "Employment",
      "Average staff per office",
      "Average annual pay",
      "Change versus 2022",
      "Architecture establishments",
    ],
  },
  {
    slug: "average-size-of-a-new-house-in-the-us",
    title: "Average Size of a New House in the US: 2026 Report",
    metaTitle: "Average Size of a New House in the US: 2026 Report (Census Data)",
    metaDescription:
      "Average size of a new house in the US from Census data, 1973 to 2025: 2,378 square feet in 2025, with regional averages, multifamily size, and price per square foot.",
    excerpt:
      "Examines 53 years of US Census Bureau Characteristics of New Housing records (1973-2025) covering single-family and multifamily square footage, regions, stories, bedrooms, and price per square foot.",
    publishedAt: "2026-12-23",
    coverAlt:
      "Line chart tracking average and median floor area in square feet of new US single-family houses completed from 1973 through 2025",
    primaryHeading: "The Average and Median Size of a New US Single-Family House - 1973 to 2025",
    datasetName: "Average and Median Size of a New House in the US (1973-2025)",
    datasetDescription:
      "Annual US and regional average and median square feet of completed single-family houses from 1973 through 2025 from the US Census Bureau Characteristics of New Housing.",
    isBasedOn: "https://www.census.gov/construction/chars/xls/squarefeet_cust.xls",
    temporalCoverage: "1973/2025",
    variableMeasured: [
      "US average square feet",
      "US median square feet",
      "Northeast average",
      "Midwest average",
      "South average",
      "West average",
    ],
  },
  {
    slug: "number-of-interior-design-firms-by-state",
    title: "Number of Interior Design Firms by State: 2026 Report",
    metaTitle: "Number of Interior Design Firms by State: 2026 Report (Census Data)",
    metaDescription:
      "Number of interior design firms by state from Census CBP 2023: 16,797 establishments, studio size, annual payroll, and the largest metro markets.",
    excerpt:
      "Ranks all 50 states, DC, and top metros using US Census Bureau County Business Patterns 2023 and 2022 data for Interior Design Services (NAICS 541410), with studio sizes and annual payroll.",
    publishedAt: "2026-12-24",
    coverAlt:
      "Horizontal bar chart of the top 10 US states by interior design services employer establishments in 2023 led by California and Florida",
    primaryHeading: "The Number of Interior Design Firms by State - 2023",
    datasetName: "Number of Interior Design Firms by State (2023 CBP)",
    datasetDescription:
      "State-level NAICS 541410 Interior Design Services establishments, employment, annual payroll, average pay, and 2022-2023 change from US Census County Business Patterns.",
    isBasedOn: "https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23st.zip",
    temporalCoverage: "2022/2023",
    variableMeasured: [
      "Interior design establishments",
      "Employment",
      "Average staff per office",
      "Average annual pay",
      "Change versus 2022",
      "Architecture establishments",
    ],
  },
];

export const DRAFT_DEC18_SLUGS = DEC18_REPORTS.map((report) => report.slug);

export const CHART_COVER_ALT = Object.fromEntries(
  DEC18_REPORTS.map((report) => [report.slug, report.coverAlt]),
);

export function dec18ReportBySlug(slug) {
  return DEC18_REPORTS.find((report) => report.slug === slug) || null;
}

export function dec18ArticleToHtml(markdown, report) {
  return metricArticleToHtml(markdown, report);
}

export function dec18JsonLd(siteUrl, report) {
  return metricJsonLd(siteUrl, report);
}

export function bodyHasDec18Report(html) {
  if (typeof html !== "string") return false;
  return DEC18_REPORTS.some((report) => html.includes(`data-report="${report.slug}"`));
}

/** Dataset JSON-LD for a published body. Null when the HTML is not one of these drafts. */
export function dec18JsonLdForBody(siteUrl, body) {
  if (typeof body !== "string") return null;
  const report = DEC18_REPORTS.find((item) => body.includes(`data-report="${item.slug}"`));
  return report ? metricJsonLd(siteUrl, report) : null;
}
