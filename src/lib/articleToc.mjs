/**
 * Heading ids and the contents list for Practice articles.
 *
 * The same function runs in the browser and in scripts/prerender.mjs, so a
 * heading that has no id gets one stable slug in both places. Deep links in
 * the prerendered HTML match the links the page renders.
 */

export const ARTICLE_TOC_MIN = 3;

const HEADING_RE = /<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/gi;
const ID_RE = /\sid\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;

export function slugifyHeading(text) {
  const base = String(text || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return base || "section";
}

function decodeEntities(value) {
  return String(value || "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

function headingText(inner) {
  return decodeEntities(inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")).trim();
}

function readId(attrs) {
  const match = String(attrs || "").match(/\sid\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  if (!match) return "";
  return match[1] ?? match[2] ?? "";
}

function uniqueId(base, used) {
  const root = base || "section";
  if (!used.has(root)) return root;
  let n = 2;
  while (used.has(`${root}-${n}`)) n += 1;
  return `${root}-${n}`;
}

function withId(level, attrs, id) {
  const cleaned = String(attrs || "")
    .replace(/\s*id\s*=\s*(?:"[^"]*"|'[^']*')/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  return `<h${level}${cleaned ? ` ${cleaned}` : ""} id="${id}">`;
}

function idsOutsideHeadings(html) {
  const used = new Set();
  HEADING_RE.lastIndex = 0;
  const rest = html.replace(HEADING_RE, "");
  ID_RE.lastIndex = 0;
  let match;
  while ((match = ID_RE.exec(rest))) {
    const id = match[1] || match[2];
    if (id) used.add(id);
  }
  return used;
}

/**
 * Stamp missing h2/h3 ids. The returned list includes both levels so H3s keep
 * deep-link ids. The contents rail uses only the H2s (`tocHeadings`).
 * An existing id is kept. Empty headings are left out of the list.
 */
export function prepareArticleHeadings(html) {
  const source = String(html || "");
  if (!source) return { html: source, headings: [] };

  const used = idsOutsideHeadings(source);
  const headings = [];
  HEADING_RE.lastIndex = 0;
  const next = source.replace(HEADING_RE, (full, level, attrs = "", inner) => {
    const text = headingText(inner);
    const explicit = readId(attrs);
    if (!text) {
      if (explicit) used.add(explicit);
      return full;
    }
    let id = explicit;
    if (!id || used.has(id)) {
      id = uniqueId(slugifyHeading(text), used);
      used.add(id);
      headings.push({ id, text, level: Number(level) });
      return `${withId(level, attrs, id)}${inner}</h${level}>`;
    }
    used.add(id);
    headings.push({ id, text, level: Number(level) });
    return full;
  });

  return { html: next, headings };
}

/** Contents entries. H3s stay in the HTML for deep links and are not listed. */
export function tocHeadings(headings) {
  return (headings || []).filter((heading) => heading.level === 2);
}

/**
 * The section in view is the last heading whose top has passed the line just
 * below the sticky header. Before any heading reaches that line, the first
 * one is current.
 */
export function pickActiveHeading(ids, topFor, line) {
  let current = ids[0] || "";
  for (const id of ids) {
    const top = topFor(id);
    if (typeof top !== "number") continue;
    if (top <= line) current = id;
  }
  return current;
}
