/**
 * Practice entries whose body is generated in the repo. A published database
 * row with the same slug is what readers see; these copies keep prerender,
 * JSON-LD, and the Practice list working if that row is missing.
 */
import {
  ARCHITECT_SALARY_REPORT,
  architectSalaryJsonLd,
  bodyHasSalaryReport,
} from "./architectSalaryReport.mjs";
import {
  ARE_PASS_RATES_REPORT,
  arePassRatesJsonLd,
  bodyHasAreReport,
} from "./arePassRatesReport.mjs";
import {
  LANDSCAPE_SALARY_REPORT,
  landscapeSalaryJsonLd,
  bodyHasLandscapeReport,
} from "./landscapeSalaryReport.mjs";
import { metricJsonLdForBody } from "./weeklyMetricReports.mjs";

/**
 * Published fallbacks only. The Dec 12-17 metric pieces stay out of this
 * list while their posts.status is 'draft', so they cannot leak into the
 * sitemap, llms.txt, the Practice index, or prerender.
 */
export const CODE_REPORTS = [ARCHITECT_SALARY_REPORT, ARE_PASS_RATES_REPORT, LANDSCAPE_SALARY_REPORT];

export function jsonLdForBody(siteUrl, body) {
  if (bodyHasLandscapeReport(body)) return landscapeSalaryJsonLd(siteUrl);
  if (bodyHasSalaryReport(body)) return architectSalaryJsonLd(siteUrl);
  if (bodyHasAreReport(body)) return arePassRatesJsonLd(siteUrl);
  return metricJsonLdForBody(siteUrl, body);
}

/** Prerender overlay: the published row's title, date, and section win. */
export function jsonLdForPracticePost(siteUrl, post, body, description) {
  const jsonld = jsonLdForBody(siteUrl, body || "");
  if (!jsonld) return null;
  const article = jsonld["@graph"][0];
  const dataset = jsonld["@graph"][1];
  const headline = post.meta_title || post.title;
  if (headline) article.headline = headline;
  if (description) article.description = description;
  if (post.published_at) {
    const day = String(post.published_at).slice(0, 10);
    article.datePublished = day;
    article.dateModified = day;
  }
  if (post.category) article.articleSection = post.category;
  if (post.slug) {
    const pageUrl = `${siteUrl}/practice/${post.slug}`;
    article.mainEntityOfPage = pageUrl;
    article.url = pageUrl;
    if (dataset) dataset.url = pageUrl;
  }
  if (post.og_image_url) {
    const raw = String(post.og_image_url);
    article.image = /^https?:\/\//i.test(raw)
      ? raw
      : `${siteUrl}${raw.startsWith("/") ? raw : `/${raw}`}`;
  }
  return jsonld;
}
