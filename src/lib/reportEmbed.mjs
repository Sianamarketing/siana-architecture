/**
 * Data-report blocks inside a Practice entry.
 *
 * An editor can leave either marker in the body. Both become the same
 * placeholder, and the page mounts the matching chart into it:
 *
 *   [map:architect-salary-by-state]
 *   <div data-report="architect-salary-by-state"></div>
 *
 * The slug selects a module in the report registry. Wage figures live in
 * src/data/reports, so a later report can reuse the shortcode.
 */

export const REPORT_EMBED_SELECTOR = "[data-report]";

const SHORTCODE = /\[map:([a-z0-9-]+)\]/g;

export function reportSlugFromShortcode(value) {
  if (!value) return null;
  const slug = String(value).trim().toLowerCase();
  return /^[a-z0-9-]+$/.test(slug) ? slug : null;
}

export function expandReportShortcodes(html) {
  if (!html) return html;
  return html.replace(SHORTCODE, (match, slug) => {
    const safe = reportSlugFromShortcode(slug);
    if (!safe) return match;
    return (
      `<div data-report="${safe}">` +
      `<p class="report-embed-fallback">Interactive map. The same figures are listed in the table.</p>` +
      `</div>`
    );
  });
}

export function readReportSlug(el) {
  return reportSlugFromShortcode(el.getAttribute("data-report"));
}
