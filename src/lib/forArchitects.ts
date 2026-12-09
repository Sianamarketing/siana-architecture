import raw from "@/data/forArchitects.json";

export type ToolBadge = "" | "featured" | "sponsored";
export type ResourceKind = "competition" | "grant" | "award" | "template";

export interface ArchitectTool {
  slug: string;
  name: string;
  category: string;
  summary: string;
  pricing: string;
  url: string;
  sourceUrl: string;
  checked: string;
  badge: ToolBadge;
}

export interface ArchitectResource {
  slug: string;
  name: string;
  kind: ResourceKind;
  summary: string;
  url: string;
  sourceUrl: string;
}

export interface ArchitectGuide {
  slug: string;
  title: string;
  description: string;
  paragraphs: string[];
}

export interface ForArchitectsContent {
  checked: string;
  tools: ArchitectTool[];
  resources: ArchitectResource[];
  guides: ArchitectGuide[];
}

/** The old Marketing Agency directory entry pointed at an empty page on this site. */
export const SIANA_SERVICE = {
  title: "Get your work seen",
  label: "Siana's own service",
  href: "/for-architects/get-your-work-seen",
  externalUrl: "https://www.sianamarketing.com/",
} as const;

export const FOR_ARCHITECTS_SECTIONS = [
  { to: "/for-architects/tools", label: "Tools" },
  { to: "/for-architects/skills", label: "Skills" },
  { to: "/for-architects/resources", label: "Resources" },
] as const;

const RESOURCE_KINDS: ResourceKind[] = ["competition", "grant", "award", "template"];

export const RESOURCE_KIND_LABELS: Record<ResourceKind, string> = {
  competition: "Competition",
  grant: "Grant",
  award: "Award",
  template: "Template",
};

function text(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

function normalizeTool(value: unknown): ArchitectTool | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<ArchitectTool>;
  const name = text(row.name);
  const url = text(row.url);
  if (!name || !url) return null;
  const badge = row.badge === "featured" || row.badge === "sponsored" ? row.badge : "";
  const slug = text(row.slug) || slugify(name);
  return {
    slug,
    name,
    category: text(row.category, "Tool"),
    summary: text(row.summary),
    pricing: text(row.pricing, "See pricing"),
    url,
    sourceUrl: text(row.sourceUrl, url),
    checked: text(row.checked),
    badge,
  };
}

function normalizeResource(value: unknown): ArchitectResource | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<ArchitectResource>;
  const name = text(row.name);
  const url = text(row.url);
  if (!name || !url) return null;
  const kind = RESOURCE_KINDS.includes(row.kind as ResourceKind) ? (row.kind as ResourceKind) : "competition";
  return {
    slug: text(row.slug) || slugify(name),
    name,
    kind,
    summary: text(row.summary),
    url,
    sourceUrl: text(row.sourceUrl, url),
  };
}

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export const FOR_ARCHITECTS_DEFAULTS: ForArchitectsContent = {
  checked: text(raw.checked),
  tools: (raw.tools as unknown[]).map(normalizeTool).filter((row): row is ArchitectTool => Boolean(row)),
  resources: (raw.resources as unknown[]).map(normalizeResource).filter((row): row is ArchitectResource => Boolean(row)),
  guides: (raw.guides as ArchitectGuide[]).filter((guide) => guide?.slug && guide.title && Array.isArray(guide.paragraphs)),
};

/**
 * A saved site_pages row replaces tools and resources.
 * Guides stay in the data file: they are essays, not listings.
 * A missing key keeps the default list. An explicit empty array is respected.
 */
export function mergeForArchitects(partial?: Partial<ForArchitectsContent> | null): ForArchitectsContent {
  if (!partial) return FOR_ARCHITECTS_DEFAULTS;
  const tools = Array.isArray(partial.tools)
    ? partial.tools.map(normalizeTool).filter((row): row is ArchitectTool => Boolean(row))
    : FOR_ARCHITECTS_DEFAULTS.tools;
  const resources = Array.isArray(partial.resources)
    ? partial.resources.map(normalizeResource).filter((row): row is ArchitectResource => Boolean(row))
    : FOR_ARCHITECTS_DEFAULTS.resources;
  return {
    checked: text(partial.checked, FOR_ARCHITECTS_DEFAULTS.checked),
    tools,
    resources,
    guides: FOR_ARCHITECTS_DEFAULTS.guides,
  };
}

export function guideBySlug(slug: string | undefined, guides = FOR_ARCHITECTS_DEFAULTS.guides): ArchitectGuide | null {
  if (!slug) return null;
  return guides.find((guide) => guide.slug === slug) || null;
}

export function formatChecked(iso: string | null | undefined): string | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}

export function badgeLabel(badge: ToolBadge): string | null {
  if (badge === "featured") return "Featured";
  if (badge === "sponsored") return "Sponsored";
  return null;
}

export function blankTool(): ArchitectTool {
  return {
    slug: "",
    name: "",
    category: "",
    summary: "",
    pricing: "See pricing",
    url: "",
    sourceUrl: "",
    checked: new Date().toISOString().slice(0, 10),
    badge: "",
  };
}

export function blankResource(): ArchitectResource {
  return {
    slug: "",
    name: "",
    kind: "competition",
    summary: "",
    url: "",
    sourceUrl: "",
  };
}
