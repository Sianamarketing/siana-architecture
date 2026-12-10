import { CODE_REPORTS, jsonLdForBody } from "@/lib/codeReports.mjs";

const SITE_URL = "https://sianaarchitecture.com";

function toPost(report: (typeof CODE_REPORTS)[number]) {
  return {
    id: `local-${report.slug}`,
    slug: report.slug,
    title: report.title,
    excerpt: report.excerpt,
    body: report.body,
    category: report.category,
    author: report.author,
    hero_image_url: report.hero_image_url ?? null,
    published_at: report.published_at,
    meta_title: report.meta_title,
    meta_description: report.meta_description,
    og_image_url: report.og_image_url ?? null,
    city_tags: [] as string[],
    linked_project_ids: [] as string[],
    kind: report.kind,
  };
}

/** Code-backed Practice entries. A published database row with the same slug wins. */
export function localReportPost(slug: string | undefined) {
  const report = CODE_REPORTS.find((item) => item.slug === slug);
  return report ? toPost(report) : null;
}

export function localReportPosts() {
  return CODE_REPORTS.map(toPost);
}

export function reportJsonLd(body: string | null | undefined) {
  if (!body) return null;
  return jsonLdForBody(SITE_URL, body);
}
