import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { prepareArticleHeadings, tocHeadings } from "@/lib/articleToc.mjs";
import { CODE_REPORTS, jsonLdForPracticePost } from "@/lib/codeReports.mjs";
import { isArePassRatesCover, practiceImageAlt } from "@/lib/practiceCover";
import { localReportPost, localReportPosts } from "@/lib/localReports";
import {
  DRAFT_METRIC_SLUGS,
  METRIC_REPORTS,
  coverImagePath,
  datasetCsvPath,
  datasetCsvUrl,
  metricArticleToHtml,
  metricJsonLd,
  ogImageUrl,
} from "@/lib/weeklyMetricReports.mjs";

const root = process.cwd();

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
    .replace(/\s+/g, " ")
    .trim();
}

const migration = readFileSync(
  resolve(root, "supabase/migrations/20261211201000_stage_metric_days_2_7.sql"),
  "utf8",
);

describe("draft weekly metric pieces", () => {
  it("keeps the six scheduled drafts out of the published fallback list", () => {
    expect(DRAFT_METRIC_SLUGS).toEqual([
      "how-long-does-it-take-to-become-an-architect",
      "number-of-architecture-firms-by-state",
      "interior-designer-salary-by-state",
      "women-in-architecture-statistics",
      "nonresidential-construction-spending",
      "architectural-drafter-salary-by-state",
    ]);
    const publishedSlugs = CODE_REPORTS.map((report) => report.slug);
    expect(publishedSlugs).toEqual([
      "architect-salary-by-state",
      "are-pass-rates-by-school",
      "landscape-architect-salary-by-state",
      "building-permits-by-state",
    ]);
    for (const slug of DRAFT_METRIC_SLUGS) {
      expect(publishedSlugs).not.toContain(slug);
      expect(localReportPost(slug)).toBeNull();
    }
    expect(localReportPosts().map((post) => post.slug)).not.toEqual(
      expect.arrayContaining(DRAFT_METRIC_SLUGS),
    );

    const seo = readFileSync(resolve(root, "scripts/generate-seo.mjs"), "utf8");
    const prerender = readFileSync(resolve(root, "scripts/prerender.mjs"), "utf8");
    expect(seo).toContain("posts?status=eq.published");
    expect(prerender).toContain("posts?status=eq.published");
    for (const slug of DRAFT_METRIC_SLUGS) {
      expect(seo).not.toContain(slug);
      expect(prerender).not.toContain(slug);
    }

    const published = [
      { slug: "landscape-architect-salary-by-state", kind: "resource", title: "Landscape", published_at: "2026-12-11" },
      { slug: "are-pass-rates-by-school", kind: "resource", title: "ARE", published_at: "2026-12-10" },
    ];
    const merged = [
      ...published,
      ...CODE_REPORTS
        .filter((report) => !published.some((post) => post.slug === report.slug))
        .map((report) => ({ slug: report.slug })),
    ];
    for (const slug of DRAFT_METRIC_SLUGS) expect(merged.map((post) => post.slug)).not.toContain(slug);
    expect(merged.map((post) => post.slug)).toContain("landscape-architect-salary-by-state");
    expect(merged.map((post) => post.slug)).toContain("are-pass-rates-by-school");
    expect(merged.map((post) => post.slug)).toContain("architect-salary-by-state");
  });

  it("registers chart covers and dataset JSON-LD for each draft", () => {
    expect(migration.match(/insert into public\.posts/gi)).toHaveLength(6);
    expect(migration).not.toMatch(/update public\.posts/i);
    expect((migration.match(/'draft'/g) || []).length).toBeGreaterThanOrEqual(6);
    expect(migration).toContain("when public.posts.status = 'published' then public.posts.status");

    for (const report of METRIC_REPORTS) {
      const markdown = readFileSync(resolve(root, `src/data/reports/${report.slug}.md`), "utf8");
      const html = metricArticleToHtml(markdown, report);
      const text = visibleText(html);
      expect(markdown.startsWith("---")).toBe(false);
      expect(markdown).not.toMatch(/^# /);
      expect(html).not.toContain("\u2014");
      expect(html).not.toContain("\u2013");
      expect(markdown).not.toContain("\u2014");
      expect(markdown).not.toContain("\u2013");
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
      expect(migration).toContain(coverImagePath(report.slug));
      expect(migration).toContain(ogImageUrl(report.slug));
      expect(migration).toContain(report.coverAlt);
      expect(readFileSync(resolve(root, `public/data/${report.slug}.csv`), "utf8").length).toBeGreaterThan(20);

      expect(isArePassRatesCover(report.slug)).toBe(true);
      expect(practiceImageAlt(report.slug, report.title)).toBe(report.coverAlt);

      const jsonld = metricJsonLd("https://www.sianaarchitecture.com", report);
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

      const lines = markdown.split("\n").map((line) => line.trim()).filter(Boolean);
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
  });

  it("keeps the wider and narrower comparisons pointed the right way", () => {
    const interior = readFileSync(
      resolve(root, "src/data/reports/interior-designer-salary-by-state.md"),
      "utf8",
    );
    expect(interior).toContain("DC's median ($98,450) is 46.5% above the national figure");
    expect(interior).not.toContain("47% above");
    expect(interior).toContain("West Virginia (52%), Mississippi (54%), and Rhode Island (55%) show the widest gaps.");
    const ratios = [...interior.matchAll(/\| ([A-Za-z ]+) \| \$[\d,]+ \| \$[\d,]+ \| (\d+)% \|/g)]
      .map((match) => ({ state: match[1], ratio: Number(match[2]) }))
      .sort((a, b) => a.ratio - b.ratio);
    expect(ratios.slice(0, 3).map((row) => row.state)).toEqual([
      "West Virginia",
      "Mississippi",
      "Rhode Island",
    ]);

    const drafterSpread = 99710 - 46260;
    const architectSpread = 161420 - 62300;
    expect(drafterSpread).toBeLessThan(architectSpread);
    const drafter = readFileSync(
      resolve(root, "src/data/reports/architectural-drafter-salary-by-state.md"),
      "utf8",
    );
    expect(drafter).toContain(
      "The national 10th to 90th percentile range is $46,260 to $99,710, a narrower spread than for architects ($62,300 to $161,420).",
    );
    expect(drafter).not.toMatch(/wider/);
  });
});
