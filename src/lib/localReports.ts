import {
  ARCHITECT_SALARY_REPORT,
  architectSalaryJsonLd,
  bodyHasSalaryReport,
} from "@/lib/architectSalaryReport.mjs";

const SITE_URL = "https://sianaarchitecture.com";

/** Code-backed Practice entries. A published database row with the same slug wins. */
export function localReportPost(slug: string | undefined) {
  if (slug !== ARCHITECT_SALARY_REPORT.slug) return null;
  return {
    id: `local-${ARCHITECT_SALARY_REPORT.slug}`,
    slug: ARCHITECT_SALARY_REPORT.slug,
    title: ARCHITECT_SALARY_REPORT.title,
    excerpt: ARCHITECT_SALARY_REPORT.excerpt,
    body: ARCHITECT_SALARY_REPORT.body,
    category: ARCHITECT_SALARY_REPORT.category,
    author: ARCHITECT_SALARY_REPORT.author,
    hero_image_url: null as string | null,
    published_at: ARCHITECT_SALARY_REPORT.published_at,
    meta_title: ARCHITECT_SALARY_REPORT.meta_title,
    meta_description: ARCHITECT_SALARY_REPORT.meta_description,
    og_image_url: null as string | null,
    city_tags: [] as string[],
    linked_project_ids: [] as string[],
    kind: ARCHITECT_SALARY_REPORT.kind,
  };
}

export function reportJsonLd(body: string | null | undefined) {
  if (!bodyHasSalaryReport(body || "")) return null;
  return architectSalaryJsonLd(SITE_URL);
}
