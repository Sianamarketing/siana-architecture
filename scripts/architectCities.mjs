import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIR = resolve(ROOT, "src/data/architect-cities");
export const INDEXABLE_FIRM_COUNT = 3;

export function loadCityGuides() {
  return readdirSync(DIR)
    .filter((name) => name.endsWith(".json") && name !== "city-guide.schema.json")
    .map((name) => JSON.parse(readFileSync(resolve(DIR, name), "utf8")))
    .map((city) => ({
      ...city,
      path: `/d/architects/${city.slug}`,
      label: `${city.city}, ${city.region}`,
      categories: city.categories.map((category) => ({
        ...category,
        path: `/d/architects/${city.slug}/${category.id}`,
        indexable: category.firms.length >= INDEXABLE_FIRM_COUNT,
      })),
      listed: city.listed !== false && city.categories.some((category) => category.firms.length >= INDEXABLE_FIRM_COUNT),
      hubIndexable: city.categories.some((category) => category.firms.length >= INDEXABLE_FIRM_COUNT),
    }));
}

export function listedCityGuides() {
  return loadCityGuides().filter((city) => city.listed);
}

export function cityFirm(city, slug) {
  return city.firms.find((firm) => firm.slug === slug);
}
