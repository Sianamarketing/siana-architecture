/**
 * Springfield helpers kept for existing imports.
 * The city record itself lives in architect-cities/springfield-missouri.json.
 */
import {
  INDEXABLE_FIRM_COUNT,
  categoryIsIndexable,
  cityGuideBySlug,
  documentTitle as cityDocumentTitle,
  registrationLine,
  shortlistProfiles,
  type CityCategory,
  type SourceLink,
} from "@/data/architectCities";

const springfield = cityGuideBySlug("springfield-missouri")!;

export const SPRINGFIELD_PLACE = {
  slug: springfield.slug,
  path: springfield.path,
  city: springfield.city,
  region: springfield.region,
  title: springfield.title,
  edition: springfield.edition,
  summary: springfield.summary,
  checked: springfield.checked,
};

export const SPRINGFIELD_FIRMS = shortlistProfiles(springfield);
export { INDEXABLE_FIRM_COUNT, categoryIsIndexable, registrationLine };
export type { SourceLink };
export type SpringfieldCategory = CityCategory;
export const SPRINGFIELD_CATEGORIES = springfield.categories;

export const HASH_REDIRECTS: Record<string, string> = Object.fromEntries(
  Object.entries(springfield.hashRedirects).map(([hash, categoryId]) => [hash, `${springfield.path}/${categoryId}`]),
);

export function categoryById(id: string | undefined): CityCategory | undefined {
  return springfield.categories.find((category) => category.id === id);
}

export function documentTitle(title: string): string {
  return cityDocumentTitle(title, springfield.edition);
}

export const HUB_SOURCES_NOTE = springfield.sourcesNote;
