import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { prepareArticleHeadings, tocHeadings } from "@/lib/articleToc.mjs";
import { markdownArticleToHtml } from "@/lib/arePassRatesMarkdown.mjs";
import {
  BUILDING_PERMITS_REPORT,
  COVER_ALT,
  COVER_IMAGE_PATH,
  DATASET_CSV_PATH,
  DATASET_CSV_URL,
  META_DESCRIPTION,
  META_TITLE,
  OG_IMAGE_URL,
  REPORT_CATEGORY,
  articleBody,
  buildingPermitsArticleToHtml,
  buildingPermitsJsonLd,
} from "@/lib/buildingPermitsReport.mjs";
import { CODE_REPORTS, jsonLdForPracticePost } from "@/lib/codeReports.mjs";
import {
  DEC18_REPORTS,
  DRAFT_DEC18_SLUGS,
  dec18ArticleToHtml,
  dec18JsonLd,
} from "@/lib/dec18MetricReports.mjs";
import { localReportPost, localReportPosts } from "@/lib/localReports";
import { isArePassRatesCover, practiceImageAlt } from "@/lib/practiceCover";
import source from "@/data/reports/building-permits-by-state-source.json";
import { datasetCsvPath, datasetCsvUrl, ogImageUrl, coverImagePath } from "@/lib/weeklyMetricReports.mjs";

const root = process.cwd();
const markdown = readFileSync(resolve(root, "src/data/reports/building-permits-by-state.md"), "utf8");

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
    .replace(/\(\s+/g, "(")
    .replace(/\s+/g, " ")
    .trim();
}

function assertWording(reportMarkdown, html) {
  const text = visibleText(html);
  const lines = reportMarkdown.split("\n").map((line) => line.trim()).filter(Boolean);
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
}

describe("building permits by state", () => {
  const migration = readFileSync(
    resolve(root, "supabase/migrations/20261218081500_publish_building_permits_stage_dec18_metrics.sql"),
    "utf8",
  );

  it("keeps the published wording and the primary table download", () => {
    expect(source.markdown.trim()).toBe(markdown.trim());
    expect(buildingPermitsArticleToHtml(markdown)).toBe(articleBody);
    expect(markdownArticleToHtml(markdown)).toContain("Texas");
    assertWording(markdown, articleBody);
    expect(articleBody).not.toContain("\u2014");
    expect(articleBody).not.toContain("\u2013");
    expect(markdown).not.toContain("\u2014");
    expect(markdown).not.toContain("\u2013");
    expect(articleBody).toContain('class="metric-data-table"');
    expect(articleBody).toContain('data-report="building-permits-by-state"');
    expect(articleBody).toContain('id="building-permits-by-state"');
    expect(articleBody).toContain('class="report-embed-fallback"');
    expect(articleBody).toContain("<td>Texas</td>");
    expect(articleBody).toContain("210,217");
    const download = `<a href="${DATASET_CSV_PATH}">Download the full dataset (CSV)</a>`;
    const tableAt = articleBody.indexOf('data-report="building-permits-by-state"');
    expect(articleBody.indexOf(download)).toBeGreaterThan(tableAt);
    expect(articleBody).toContain('href="/practice/architect-salary-by-state"');
    expect(articleBody).toContain('href="/about"');
    expect(articleBody).not.toContain('href="https://www2.census.gov/econ/bps/State/st2025a.txt)"');
    expect(articleBody).toContain('href="https://www2.census.gov/econ/bps/State/st2025a.txt"');
    expect(articleBody).toContain(
      'href="https://www2.census.gov/econ/bps/CBSA%20(beginning%20Jan%202024)/cbsa2025a.txt"',
    );
  });

  it("builds a contents list from the H2s", () => {
    const prepared = prepareArticleHeadings(articleBody);
    const contents = tocHeadings(prepared.headings);
    expect(contents.map((heading) => heading.text)).toEqual([
      "Key Findings",
      "Building Permits by State in 2025",
      "Regional Residential Permitting Trends",
      "Top Metropolitan Areas for New Housing Permits",
      "Requesting a Copy of This Report",
      "Sources",
    ]);
    expect(contents.some((heading) => heading.text.endsWith("?"))).toBe(false);
    expect(prepared.html).toContain('id="key-findings"');
  });

  it("publishes the News meta, chart cover, and dataset JSON-LD", () => {
    expect(META_TITLE).toBe("Building Permits by State: 2026 Report (Census Data)");
    expect(META_DESCRIPTION).toContain("1,431,616");
    expect(REPORT_CATEGORY).toBe("News");
    expect(BUILDING_PERMITS_REPORT.slug).toBe("building-permits-by-state");
    expect(BUILDING_PERMITS_REPORT.published_at).toBe("2026-12-18");
    expect(BUILDING_PERMITS_REPORT.hero_image_url).toBe(COVER_IMAGE_PATH);
    expect(BUILDING_PERMITS_REPORT.og_image_url).toBe(OG_IMAGE_URL);
    expect(isArePassRatesCover(BUILDING_PERMITS_REPORT.slug)).toBe(true);
    expect(practiceImageAlt(BUILDING_PERMITS_REPORT.slug, BUILDING_PERMITS_REPORT.title)).toBe(COVER_ALT);
    expect(CODE_REPORTS.map((report) => report.slug)).toContain("building-permits-by-state");
    expect(localReportPost("building-permits-by-state")?.title).toBe(BUILDING_PERMITS_REPORT.title);

    const jsonld = buildingPermitsJsonLd("https://sianaarchitecture.com");
    expect(jsonld["@graph"][0]).toMatchObject({
      "@type": "Article",
      headline: META_TITLE,
      description: META_DESCRIPTION,
      datePublished: "2026-12-18",
      articleSection: "News",
      image: OG_IMAGE_URL,
    });
    expect(jsonld["@graph"][1]).toMatchObject({
      "@type": "Dataset",
      name: "Building Permits by State (2025 Annual)",
      distribution: {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: DATASET_CSV_URL,
      },
    });
    expect(DATASET_CSV_URL).toBe("https://www.sianaarchitecture.com/data/building-permits-by-state.csv");
    expect(readFileSync(resolve(root, "public/data/building-permits-by-state.csv"), "utf8")).toContain("Texas");
    expect(migration).toContain(articleBody);
    expect(migration).toContain("'published'");
    expect(migration).toContain("2026-12-18 08:15:00+00");
    expect(migration).toContain("'News'");
    expect(migration).toContain(COVER_IMAGE_PATH);
    expect(migration).toContain(OG_IMAGE_URL);
    expect(migration).toContain(COVER_ALT);
    expect(migration).not.toContain("\u2014");
    expect(migration).not.toContain("\u2013");
    expect(migration).not.toMatch(/update public\.posts/i);
  });
});

describe("Dec 19-24 metric drafts", () => {
  const migration = readFileSync(
    resolve(root, "supabase/migrations/20261218081500_publish_building_permits_stage_dec18_metrics.sql"),
    "utf8",
  );

  it("keeps the six drafts out of the published fallback list", () => {
    expect(DRAFT_DEC18_SLUGS).toEqual([
      "architecture-job-outlook",
      "residential-construction-spending",
      "leed-certified-buildings-by-state",
      "number-of-engineering-firms-by-state",
      "average-size-of-a-new-house-in-the-us",
      "number-of-interior-design-firms-by-state",
    ]);
    const publishedSlugs = CODE_REPORTS.map((report) => report.slug);
    for (const slug of DRAFT_DEC18_SLUGS) {
      expect(publishedSlugs).not.toContain(slug);
      expect(localReportPost(slug)).toBeNull();
    }
    const localSlugs = localReportPosts().map((post) => post.slug);
    for (const slug of DRAFT_DEC18_SLUGS) expect(localSlugs).not.toContain(slug);

    const seo = readFileSync(resolve(root, "scripts/generate-seo.mjs"), "utf8");
    const prerender = readFileSync(resolve(root, "scripts/prerender.mjs"), "utf8");
    expect(seo).toContain("posts?status=eq.published");
    expect(prerender).toContain("posts?status=eq.published");
    for (const slug of DRAFT_DEC18_SLUGS) {
      expect(seo).not.toContain(slug);
      expect(prerender).not.toContain(slug);
    }
  });

  it("registers chart covers and dataset JSON-LD for each draft", () => {
    expect(migration.match(/insert into public\.posts/gi)).toHaveLength(7);
    expect((migration.match(/'draft'/g) || []).length).toBeGreaterThanOrEqual(6);
    expect(migration).toContain("when public.posts.status = 'published' then public.posts.status");

    for (const report of DEC18_REPORTS) {
      const reportMarkdown = readFileSync(resolve(root, `src/data/reports/${report.slug}.md`), "utf8");
      const html = dec18ArticleToHtml(reportMarkdown, report);
      expect(reportMarkdown.startsWith("---")).toBe(false);
      expect(reportMarkdown).not.toMatch(/^# /);
      expect(html).not.toContain("\u2014");
      expect(html).not.toContain("\u2013");
      expect(reportMarkdown).not.toContain("\u2014");
      expect(reportMarkdown).not.toContain("\u2013");
      expect(html).not.toContain("{");
      expect(html).not.toContain("/contact");
      expect(html).not.toContain("/schools");
      expect(html).not.toContain('href="/map"');
      expect(html).toContain('class="metric-data-table"');
      expect(html).toContain(`data-report="${report.slug}"`);
      expect(html).toContain(`id="${report.slug}"`);
      const download = `<a href="${datasetCsvPath(report.slug)}">Download the full dataset (CSV)</a>`;
      expect(html.indexOf(download)).toBeGreaterThan(html.indexOf(`data-report="${report.slug}"`));
      expect(migration).toContain(html);
      expect(migration).toContain(`'${report.slug}'`);
      expect(migration).toContain("'draft'");
      expect(migration).toContain(coverImagePath(report.slug));
      expect(migration).toContain(ogImageUrl(report.slug));
      expect(migration).toContain(report.coverAlt);
      expect(migration).toContain(report.publishedAt);
      expect(readFileSync(resolve(root, `public/data/${report.slug}.csv`), "utf8").length).toBeGreaterThan(20);
      expect(isArePassRatesCover(report.slug)).toBe(true);
      expect(practiceImageAlt(report.slug, report.title)).toBe(report.coverAlt);

      const jsonld = dec18JsonLd("https://www.sianaarchitecture.com", report);
      expect(jsonld["@graph"][1]).toMatchObject({
        "@type": "Dataset",
        name: report.datasetName,
        distribution: {
          "@type": "DataDownload",
          encodingFormat: "text/csv",
          contentUrl: datasetCsvUrl(report.slug),
        },
      });
      expect(datasetCsvUrl(report.slug)).toBe(`https://www.sianaarchitecture.com/data/${report.slug}.csv`);

      const overlaid = jsonLdForPracticePost(
        "https://www.sianaarchitecture.com",
        {
          slug: report.slug,
          title: report.title,
          meta_title: report.metaTitle,
          category: "News",
          published_at: report.publishedAt,
          og_image_url: ogImageUrl(report.slug),
        },
        html,
        report.metaDescription,
      );
      expect(overlaid["@graph"][0].headline).toBe(report.metaTitle);
      expect(overlaid["@graph"][1].distribution.contentUrl).toBe(datasetCsvUrl(report.slug));

      const contents = tocHeadings(prepareArticleHeadings(html).headings);
      expect(contents.map((heading) => heading.text)).toContain("Key Findings");
      expect(contents.some((heading) => heading.text.endsWith("?"))).toBe(false);
      assertWording(reportMarkdown, html);
    }
  });
});
