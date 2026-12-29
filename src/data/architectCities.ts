/**
 * City architect guides. Each city is one JSON file in architect-cities/.
 * Add a city by dropping in another file that matches city-guide.schema.json.
 * A category is indexed only when it lists at least INDEXABLE_FIRM_COUNT firms.
 */
import springfield from "@/data/architect-cities/springfield-missouri.json";
import { profileBySlug, type ArchitectProfile } from "@/data/architectProfiles";

export const INDEXABLE_FIRM_COUNT = 3;

export type CityCategoryId =
  | "residential"
  | "commercial"
  | "interior-design"
  | "healthcare"
  | "education-civic";

export interface CityFirmRecord {
  slug: string;
  name: string;
  website: string;
  summary: string;
  office: string;
  locality?: string;
  postalCode?: string;
  registration: string;
  registrationStatus: "verified" | "unverified";
  licenseNumber: string | null;
  credentialsNote?: string;
  checked: string;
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

export const CITY_GUIDES: CityGuide[] = [withPaths(springfield as Omit<CityGuide, "path" | "label" | "categories"> & { categories: Omit<CityCategory, "path">[] })];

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
  return CITY_GUIDES.flatMap((city) => [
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

export function documentTitle(title: string, edition: string): string {
  return `${title} in ${edition} - Siana Architecture`;
}

export function registrationLine(firm: ArchitectProfile): string | null {
  const architect = firm.registration.find((item) => item.status.startsWith("Missouri registered architect: "));
  if (architect) return architect.status.replace("Missouri registered architect: ", "");
  const credential = firm.registration.find((item) => item.place === "Interior design credentials" || item.place === "Named architect");
  return credential ? credential.status : firm.registration[0]?.status ?? null;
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
