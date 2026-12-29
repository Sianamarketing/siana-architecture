/**
 * City architect guides. Each city is one JSON file in architect-cities/.
 * Add a city by dropping in another file that matches city-guide.schema.json.
 * A category is indexed only when it lists at least INDEXABLE_FIRM_COUNT firms.
 */
import { profileBySlug, type ArchitectProfile } from "@/data/architectProfiles";

const CITY_MODULES = import.meta.glob("@/data/architect-cities/*.json", { eager: true }) as Record<string, Omit<CityGuide, "path" | "label" | "categories"> & { categories: Omit<CityCategory, "path">[]; listed?: boolean; regionCode?: string }>;

export const INDEXABLE_FIRM_COUNT = 3;

export type CityCategoryId =
  | "residential"
  | "commercial"
  | "interior-design"
  | "healthcare"
  | "education-civic";

export type PracticeTag = "Boutique" | "Local" | "National";

export interface EditorialImage {
  src: string;
  alt: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export interface EditorialProject {
  name: string;
  location: string;
  year: string;
  summary: string;
  sourceUrl: string;
  image?: EditorialImage | null;
}

export interface HomepageScreenshot {
  src: string;
  width: number;
  height: number;
  captured: string;
}

export interface FirmEditorial {
  practiceTag: PracticeTag;
  hook: string;
  about: string;
  style: string;
  services: string[];
  sourceUrl: string;
  homepageScreenshot?: HomepageScreenshot | null;
  projects: EditorialProject[];
  projectsByCategory?: Partial<Record<CityCategoryId, EditorialProject[]>>;
}

export function editorialProjects(editorial: FirmEditorial): EditorialProject[] {
  const grouped = editorial.projectsByCategory ? Object.values(editorial.projectsByCategory).flat() : [];
  const source = grouped.length ? grouped : editorial.projects;
  const seen = new Set<string>();
  return source.filter((project) => {
    const key = `${project.name}|${project.sourceUrl}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export interface CityFirmRecord {
  slug: string;
  name: string;
  website: string;
  summary: string;
  office: string;
  officeSourceUrl?: string;
  locality?: string;
  postalCode?: string;
  registration: string;
  registrationStatus: "verified" | "unverified";
  licenseNumber: string | null;
  credentialsNote?: string;
  checked: string;
  editorial?: FirmEditorial;
}

export interface CityCategoryFirm {
  slug: string;
  evidence: string;
  projectName: string;
  projectUrl: string;
}

export interface CityCategory {
  id: CityCategoryId;
  crumb: string;
  title: string;
  card: string;
  summary: string;
  intro?: string;
  methodology?: string;
  firms: CityCategoryFirm[];
  path: string;
}

export interface CityGuide {
  slug: string;
  city: string;
  region: string;
  edition: string;
  checked: string;
  title: string;
  summary: string;
  placeLine: string;
  sourcesNote: string;
  licenseSearchUrl: string;
  licenseSearchLabel: string;
  regionCode?: string;
  listed?: boolean;
  shortlist: string[];
  hashRedirects: Record<string, string>;
  firms: CityFirmRecord[];
  categories: CityCategory[];
  path: string;
  label: string;
}

export interface SourceLink {
  label: string;
  href: string;
}

function withPaths(raw: Omit<CityGuide, "path" | "label" | "categories"> & { categories: Omit<CityCategory, "path">[] }): CityGuide {
  const path = `/d/architects/${raw.slug}`;
  return {
    ...raw,
    path,
    label: `${raw.city}, ${raw.region}`,
    categories: raw.categories.map((category) => ({
      ...category,
      path: `${path}/${category.id}`,
    })),
  };
}

const CITY_ORDER = [
  "springfield-missouri",
  "miami-florida",
  "palm-beach-florida",
  "brooklyn-new-york",
  "new-york-new-york",
  "san-francisco-california",
  "boston-massachusetts",
  "dallas-texas",
  "houston-texas",
  "tucson-arizona",
  "phoenix-arizona",
  "los-angeles-california",
  "san-diego-california",
  "seattle-washington",
  "portland-oregon",
  "chicago-illinois",
  "minneapolis-minnesota",
  "pittsburgh-pennsylvania",
  "philadelphia-pennsylvania",
  "washington-dc",
  "austin-texas",
  "new-orleans-louisiana",
  "charleston-south-carolina",
  "savannah-georgia",
];

export const CITY_GUIDES: CityGuide[] = Object.entries(CITY_MODULES)
  .filter(([path]) => !path.endsWith("city-guide.schema.json"))
  .map(([, raw]) => withPaths(raw))
  .sort((a, b) => CITY_ORDER.indexOf(a.slug) - CITY_ORDER.indexOf(b.slug));

export function cityIsListed(city: CityGuide): boolean {
  if (city.listed === false) return false;
  return city.categories.some(categoryIsIndexable);
}

export function listedCityGuides(): CityGuide[] {
  return CITY_GUIDES.filter(cityIsListed);
}

export function cityHubIsIndexable(city: CityGuide): boolean {
  return city.categories.some(categoryIsIndexable);
}

export function cityGuideBySlug(slug: string | undefined): CityGuide | undefined {
  return CITY_GUIDES.find((city) => city.slug === slug);
}

export function cityCategory(city: CityGuide, categoryId: string | undefined): CityCategory | undefined {
  return city.categories.find((category) => category.id === categoryId);
}

export function categoryIsIndexable(category: CityCategory): boolean {
  return category.firms.length >= INDEXABLE_FIRM_COUNT;
}

export function indexableCityPaths(): string[] {
  return listedCityGuides().flatMap((city) => [
    city.path,
    ...city.categories.filter(categoryIsIndexable).map((category) => category.path),
  ]);
}

export function cityFirm(city: CityGuide, slug: string): CityFirmRecord | undefined {
  return city.firms.find((firm) => firm.slug === slug);
}

export function shortlistProfiles(city: CityGuide): ArchitectProfile[] {
  return city.shortlist.flatMap((slug) => {
    const profile = profileBySlug(slug);
    return profile ? [profile] : [];
  });
}

export function categoryRows(city: CityGuide, category: CityCategory): { firm: ArchitectProfile; evidence: string }[] {
  return category.firms.flatMap((row) => {
    const firm = profileBySlug(row.slug);
    return firm ? [{ firm, evidence: row.evidence }] : [];
  });
}

/** A category uses the editorial card layout only when every listed firm has editorial copy. */
export function categoryIsEditorial(city: CityGuide, category: CityCategory): boolean {
  return category.firms.length > 0 && category.firms.every((row) => Boolean(cityFirm(city, row.slug)?.editorial));
}

export function editorialHero(editorial: FirmEditorial): EditorialProject | undefined {
  return editorial.projects.find((project) => project.image) ?? editorial.projects[0];
}

export function documentTitle(title: string, edition: string): string {
  return `${title} in ${edition} - Siana Architecture`;
}

export function registrationLine(firm: ArchitectProfile): string | null {
  const architect = firm.registration.find((item) => item.status.startsWith("Missouri registered architect: "));
  if (architect) return architect.status.replace("Missouri registered architect: ", "");
  const credential = firm.registration.find((item) => item.place === "Interior design credentials" || item.place === "Named architect");
  if (credential) return credential.status;
  return firm.registration[0]?.status ?? null;
}

export function hashRedirect(city: CityGuide, hash: string): string | null {
  const categoryId = city.hashRedirects[hash.replace(/^#/, "")];
  return categoryId ? `${city.path}/${categoryId}` : null;
}

export function hubSourceLinks(city: CityGuide): SourceLink[] {
  return [
    { label: `${city.licenseSearchLabel}, external`, href: city.licenseSearchUrl },
    ...city.shortlist.flatMap((slug) => {
      const firm = cityFirm(city, slug);
      return firm ? [{ label: firm.name, href: `/d/architects/${firm.slug}` }] : [];
    }),
  ];
}

export function categorySourceLinks(city: CityGuide, category: CityCategory): SourceLink[] {
  const seen = new Set<string>();
  const projects = category.firms.flatMap((row) => {
    if (seen.has(row.projectUrl)) return [];
    seen.add(row.projectUrl);
    return [{ label: `${row.projectName}, external`, href: row.projectUrl }];
  });
  return [
    { label: `${city.licenseSearchLabel}, external`, href: city.licenseSearchUrl },
    ...category.firms.flatMap((row) => {
      const firm = cityFirm(city, row.slug);
      return firm ? [{ label: firm.name, href: `/d/architects/${firm.slug}` }] : [];
    }),
    ...projects,
  ];
}
