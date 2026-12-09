/**
 * Architect salary by state, May 2025 (SOC 17-1011).
 *
 * Figures are the BLS OEWS annual estimates. Derived values (rank, gap versus
 * the national median, interquartile range, counts, and the article sentences
 * that quote them) are computed here so the map, the tables, and the tests
 * share one source.
 */
import data from "../data/reports/architect-salary-by-state.json" with { type: "json" };
import { expandReportShortcodes } from "./reportEmbed.mjs";

export const SALARY_DATA = data;

export const REPORT_SLUG = "architect-salary-by-state";

export const META_TITLE = "Architect Salary by State: 2026 Report";

export const META_DESCRIPTION =
  "May 2025 median architect pay by state, from BLS OEWS. National median $99,280, with percentiles and employment for all 50 states and D.C.";

export const REPORT_CATEGORY = "Practice Management";

/** Census Bureau South region, state and D.C. FIPS. */
const CENSUS_SOUTH = new Set([
  "01", "05", "10", "11", "12", "13", "21", "22", "24", "28", "37", "40", "45", "47", "48", "51", "54",
]);

export const SALARY_STEPS = [
  { max: 84999, label: "Under $85,000", color: "#f3efe8" },
  { max: 94999, label: "$85,000 to $94,999", color: "#e6d0c3" },
  { max: 99999, label: "$95,000 to $99,999", color: "#d7a58e" },
  { max: 109999, label: "$100,000 to $109,999", color: "#c65c3c" },
  { max: Number.POSITIVE_INFINITY, label: "$110,000 and above", color: "#bf3a18" },
];

export function colorForMedian(median) {
  return SALARY_STEPS.find((step) => median <= step.max).color;
}

export function formatMoney(amount) {
  const sign = amount < 0 ? "-" : "";
  const digits = Math.abs(Math.round(amount)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}$${digits}`;
}

export function formatVs(amount) {
  if (amount === 0) return "$0";
  const sign = amount > 0 ? "+" : "-";
  const digits = Math.abs(Math.round(amount)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}$${digits}`;
}

function withCommas(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

export function rankStates(rows = data.states, nationalMedian = data.national.median) {
  return [...rows]
    .map((row) => ({
      ...row,
      vs: row.median - nationalMedian,
      iqr: row.p75 - row.p25,
    }))
    .sort((a, b) => b.median - a.median || a.name.localeCompare(b.name))
    .map((row, index) => ({ ...row, rank: index + 1 }));
}

export function analyzeSalary(source = data) {
  const national = source.national;
  const states = rankStates(source.states, national.median);
  const highest = states[0];
  const lowest = states[states.length - 1];
  const spread = highest.median - lowest.median;
  const atMedian = states.filter((row) => row.median >= national.median);
  const at100k = states.filter((row) => row.median >= 100000);
  const bottom = [...states].slice(-5).reverse();
  const top = states.slice(0, 5);
  const bottomAverage = Math.round(bottom.reduce((sum, row) => sum + row.median, 0) / bottom.length);
  const wideBottom = bottom.filter((row) => row.iqr > 45000);
  const southAbove = atMedian.filter((row) => CENSUS_SOUTH.has(row.fips));
  const california = states.find((row) => row.fips === "06");
  const wyoming = states.find((row) => row.fips === "56");
  return {
    national,
    states,
    highest,
    lowest,
    spread,
    spreadPercent: (spread / lowest.median) * 100,
    atMedian,
    atMedianStates: atMedian.filter((row) => row.fips !== "11").length,
    at100kStates: at100k.filter((row) => row.fips !== "11").length,
    includesDcAtMedian: atMedian.some((row) => row.fips === "11"),
    includesDcAt100k: at100k.some((row) => row.fips === "11"),
    bottom,
    top,
    bottomAverage,
    wideBottom,
    southAbove,
    california,
    wyoming,
    employmentRatio: california.employment / wyoming.employment,
    belowMedianPercent: ((national.median - national.p10) / national.median) * 100,
    localGovernment: source.localGovernmentExcludingSchools,
  };
}

const WORDS = {
  17: "Seventeen",
  18: "Eighteen",
  20: "Twenty",
};

function stateList(rows) {
  const names = rows.map((row) => (
    `${row.fips === "11" ? "the District of Columbia" : row.name} (${formatMoney(row.median)})`
  ));
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

function tableRows(rows) {
  return rows.map((row) => (
    `<tr><td>${row.rank}</td><td>${esc(row.name)}</td><td>${formatMoney(row.median)}</td>` +
    `<td>${formatMoney(row.p25)}</td><td>${formatMoney(row.p75)}</td><td>${formatVs(row.vs)}</td></tr>`
  )).join("");
}

function tierRows(rows, tier) {
  return rows.map((row, index) => (
    `<tr><td>${index === 0 ? esc(tier) : ""}</td><td>${esc(row.name)}</td>` +
    `<td>${formatMoney(row.median)}</td><td>${withCommas(row.employment)}</td><td>${formatMoney(row.iqr)}</td></tr>`
  )).join("");
}

export function buildArticleSource(stats = analyzeSalary()) {
  const n = stats.national;
  const spreadPct = stats.spreadPercent.toFixed(1);
  const ratio = Math.round(stats.employmentRatio);
  const below = Math.round(stats.belowMedianPercent);
  const local = stats.localGovernment;
  const wideNames = stats.wideBottom.map((row) => row.name).join(" and ");
  const arkansas = stats.bottom.find((row) => row.fips === "05");

  return `
<p>Between August and November 2026, the Siana Architecture research team compiled the May 2025 U.S. Bureau of Labor Statistics Occupational Employment and Wage Statistics (OEWS) estimates for architects, except landscape and naval (SOC 17-1011), for all 50 states and the District of Columbia. This report is a benchmarking resource for practitioners, hiring firms, and researchers, and a data companion to the architect profiles and practices in <a href="/d/architects">our directory</a>.</p>

<h2>Architect salary by state, 2026</h2>
<p>The table ranks all 50 states and the District of Columbia by median annual salary, from highest to lowest. The national median is ${formatMoney(n.median)}. The national mean is ${formatMoney(n.mean)}. Each state's 25th and 75th percentiles bound the middle half of wages in that market. The last column is the dollar gap versus the national median.</p>

[map:${REPORT_SLUG}]

<h3 id="architect-salary-table">The architect salary by state, 2026</h3>
<table aria-labelledby="architect-salary-table">
<thead><tr><th>Rank</th><th>State</th><th>Median</th><th>25th percentile</th><th>75th percentile</th><th>vs national median</th></tr></thead>
<tbody>${tableRows(stats.states)}</tbody>
</table>
<p>Source: BLS OEWS, May 2025 (SOC 17-1011, Architects, Except Landscape and Naval). The national median is ${formatMoney(n.median)}. The national mean is ${formatMoney(n.mean)}. The national 10th percentile is ${formatMoney(n.p10)}, the 25th is ${formatMoney(n.p25)}, the 75th is ${formatMoney(n.p75)}, and the 90th is ${formatMoney(n.p90)}. Employment counts wage and salary jobs. It leaves out self-employed architects, and it is not a count of license holders.</p>
<ol>
<li>The highest-paying state, ${stats.highest.name}, has an estimated ${withCommas(stats.highest.employment)} architects, the smallest workforce in the top 10. In a pool that small, the median moves more when a few higher-paid jobs are included than a large-state median does. The 75th percentile, ${formatMoney(stats.highest.p75)}, sits close to the median of ${formatMoney(stats.highest.median)}. That is the published May 2025 estimate, not a rounding error.</li>
<li>${WORDS[stats.atMedianStates] || stats.atMedianStates} states and the District of Columbia report medians at or above the national benchmark of ${formatMoney(n.median)}. ${WORDS[stats.at100kStates] || stats.at100kStates} states and the District of Columbia are at or above $100,000. Using the Census Bureau South region, the jurisdictions at or above the national median are ${stateList(stats.southAbove)}.</li>
<li>The spread between ${stats.highest.name} and ${stats.lowest.name} is ${formatMoney(stats.spread)}, which is ${spreadPct} percent above ${stats.lowest.name}'s median. Local construction volume, project type, and prices all sit behind a gap that wide, and the table measures the wages, not those causes.</li>
</ol>

<h2>Highest-paying and lowest-paying states for architects, 2026</h2>
<p>The table compares the five highest median salaries with the five lowest, along with estimated employment and the interquartile range. The interquartile range is the 75th percentile minus the 25th. A wider range means more spread inside that market.</p>
<h3 id="architect-salary-tiers">The highest- and lowest-paying states for architects, 2026</h3>
<table aria-labelledby="architect-salary-tiers">
<thead><tr><th>Tier</th><th>State</th><th>Median</th><th>Architects employed</th><th>Interquartile range</th></tr></thead>
<tbody>${tierRows(stats.top, "Top 5")}${tierRows(stats.bottom, "Bottom 5")}</tbody>
</table>
<p>Source: BLS OEWS, May 2025. The interquartile range is the 75th percentile minus the 25th percentile.</p>
<ol>
<li>${stats.top.find((row) => row.fips === "24").name}'s interquartile range of ${formatMoney(stats.top.find((row) => row.fips === "24").iqr)} is the widest in the top five, from ${formatMoney(stats.states.find((row) => row.fips === "24").p25)} to ${formatMoney(stats.states.find((row) => row.fips === "24").p75)}. Local government architects, excluding schools and hospitals, have a national median of ${formatMoney(local.median)} (OEWS industry ${local.naics}, ${withCommas(local.employment)} jobs). That figure is a national industry estimate. It is not a wage for the District of Columbia area.</li>
<li>The five lowest-paying states average ${formatMoney(stats.bottomAverage)} in median pay. ${wideNames} are the two in that group with an interquartile range above $45,000. ${arkansas.name}'s range is ${formatMoney(arkansas.iqr)}, which is not above $45,000. A wide range means the upper quarter of wages sits well above the median. BLS does not publish these wages by years of experience, so the table does not show whether early-career staff pull the median down.</li>
<li>${stats.california.name} employs the most architects in the country, ${withCommas(stats.california.employment)}, which is ${ratio} times ${stats.wyoming.name}'s workforce of ${withCommas(stats.wyoming.employment)}. ${stats.california.name} still ranks fifth by median. Its 75th percentile is ${formatMoney(stats.california.p75)}. For a spatial view of individual markets, see the <a href="/cities">city guides</a>.</li>
</ol>

<h2>Architect salary by career stage, 2026</h2>
<p>Pay in architecture depends on career stage as well as on place. The table sets five levels next to the national BLS percentiles. BLS does not publish wages by years of experience. The percentile column is the official anchor. The ranges and titles are industry-guide bands, not BLS estimates.</p>
<h3 id="architect-salary-career">The architect salary by career stage, 2026</h3>
<table aria-labelledby="architect-salary-career">
<thead><tr><th>Career stage</th><th>Years of experience</th><th>Typical title</th><th>Annual salary range</th><th>National benchmark</th></tr></thead>
<tbody>
<tr><td>Pre-licensure designer</td><td>0 to 2 years</td><td>Architectural designer / intern</td><td>$50,000 to $68,000</td><td>${formatMoney(n.p10)} (10th percentile)</td></tr>
<tr><td>Early-career licensed</td><td>2 to 5 years</td><td>Architect I / associate</td><td>$65,000 to $84,000</td><td>${formatMoney(n.p25)} (25th percentile)</td></tr>
<tr><td>Mid-career project architect</td><td>5 to 10 years</td><td>Project architect</td><td>$84,000 to $110,000</td><td>${formatMoney(n.median)} (median)</td></tr>
<tr><td>Senior architect</td><td>10 to 15 years</td><td>Senior architect / associate principal</td><td>$110,000 to $140,000</td><td>${formatMoney(n.p75)} (75th percentile)</td></tr>
<tr><td>Principal / partner</td><td>15 years or more</td><td>Principal / managing partner</td><td>$140,000 to $250,000 or more</td><td>${formatMoney(n.p90)} (90th percentile)</td></tr>
</tbody>
</table>
<p>Sources: BLS OEWS May 2025 national percentiles (SOC 17-1011). Salary.com architect salary listing (December 2026). Wealthvieu architect salary guide (2026).</p>
<ol>
<li>Licensure is a real step in an architecture career. BLS does not publish a wage for getting licensed. Wealthvieu describes a 15 to 25 percent increase at licensure. That figure is the guide's claim, not an OEWS statistic, and other firm surveys have put the raise tied only to the license lower. In higher-paying states such as Massachusetts and Maryland, offers for newly licensed architects can sit toward the top of the early-career band in this table.</li>
<li>The national median of ${formatMoney(n.median)} sits in the mid-career band of this table, not at entry level. The 10th percentile, ${formatMoney(n.p10)}, is ${below} percent below that median. BLS does not report pay for the AXP pathway, so the percentile is a lower anchor for the wage distribution, not a measure of what pre-licensure designers earn.</li>
<li>Principal and partner pay can sit above the 90th percentile, and these tables do not cap it. Equity and profit-sharing are not in the BLS wage statistics, which record wages and salaries.</li>
</ol>

<h2>Requesting a copy of this report</h2>
<p>To request a PDF of this report, or to learn more about Siana Architecture, <a href="/about">reach out here</a>.</p>
<p>Last updated: December 2026.</p>

<h2>Sources</h2>
<ol>
<li>Siana Architecture. "Architect Salary by State: 2026 Report." December 2026. <a href="/practice/${REPORT_SLUG}">/practice/${REPORT_SLUG}</a></li>
<li>U.S. Bureau of Labor Statistics. "Occupational Employment and Wage Statistics: Architects, Except Landscape and Naval (SOC 17-1011)." May 2025. <a href="https://www.bls.gov/oes/current/oes171011.htm">bls.gov/oes</a>. State and national figures were checked against the BLS Public Data API for the May 2025 annual series. The OEWS profile for this occupation is at <a href="https://data.bls.gov/oesprofile/?occupation=171011&amp;year=2025">data.bls.gov/oesprofile</a>.</li>
<li>U.S. Bureau of Labor Statistics. "Occupational Outlook Handbook: Architects." Employment projections, 2025 to 2035. <a href="https://www.bls.gov/ooh/architecture-and-engineering/architects.htm">Occupational Outlook Handbook</a>. Page last modified November 30, 2026.</li>
<li>U.S. Bureau of Labor Statistics. OEWS national industry estimate, NAICS 999300, Local Government, excluding Schools and Hospitals, SOC 17-1011, May 2025. Median ${formatMoney(local.median)}. Series ${local.seriesMedian}.</li>
<li>NueCareer. "Architect Salary by State (2026)." <a href="https://nuecareer.com/careers/architect/salary-by-state">nuecareer.com</a></li>
<li>Salary.com. "Architect Salary." <a href="https://www.salary.com/research/salary/listing/architect-salary">salary.com</a></li>
<li>Salary Atlas. "Architect Salary." <a href="https://salary-atlas.com/architect-salary">salary-atlas.com</a></li>
<li>Wealthvieu. "How Much Do Architects Make in 2026?" <a href="https://wealthvieu.com/salaries/pay-by-job/how-much-do-architects-make/">wealthvieu.com</a></li>
</ol>
`.trim();
}

const stats = analyzeSalary();

export const articleSource = buildArticleSource(stats);

/** HTML ready for the post body and for prerender. Shortcode already expanded. */
export const articleBody = expandReportShortcodes(articleSource);

export const ARCHITECT_SALARY_REPORT = {
  slug: REPORT_SLUG,
  title: META_TITLE,
  excerpt: "Median annual pay for architects in every state and the District of Columbia, from the May 2025 Bureau of Labor Statistics survey.",
  category: REPORT_CATEGORY,
  author: "Siana Architecture",
  body: articleBody,
  meta_title: META_TITLE,
  meta_description: META_DESCRIPTION,
  published_at: "2026-12-09",
  kind: "resource",
  hero_image_url: null,
  og_image_url: null,
};

export function architectSalaryJsonLd(siteUrl, report = ARCHITECT_SALARY_REPORT) {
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
        headline: report.title,
        description: report.meta_description,
        datePublished: report.published_at,
        dateModified: report.published_at,
        author: org,
        publisher: org,
        mainEntityOfPage: pageUrl,
        articleSection: report.category,
        url: pageUrl,
      },
      {
        "@type": "Dataset",
        name: "Architect salary by state, May 2025",
        description: "Median, 25th percentile, 75th percentile, and employment for SOC 17-1011 in all 50 states and the District of Columbia, from BLS OEWS May 2025.",
        creator: org,
        license: "https://www.bls.gov/oes/",
        isBasedOn: data.sourceUrl,
        temporalCoverage: "2025-05",
        spatialCoverage: "United States",
        variableMeasured: ["Median annual wage", "25th percentile annual wage", "75th percentile annual wage", "Employment"],
        url: pageUrl,
      },
    ],
  };
}

export function bodyHasSalaryReport(html) {
  return typeof html === "string" && (html.includes(`[map:${REPORT_SLUG}]`) || html.includes(`data-report="${REPORT_SLUG}"`));
}
