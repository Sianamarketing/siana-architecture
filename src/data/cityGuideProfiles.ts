/**
 * Profiles generated from city-guide JSON files.
 * Springfield keeps its hand-checked profiles. Other cities use the
 * office, registration note, and named projects stored on the city file.
 */
import type { ArchitectProfile, SelectedProject } from "@/data/architectProfiles";

interface EditorialImageJson {
  src: string;
  alt: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

interface EditorialProjectJson {
  name: string;
  location: string;
  year: string;
  summary: string;
  sourceUrl: string;
  image?: EditorialImageJson | null;
}

interface FirmEditorialJson {
  practiceTag: "Boutique" | "Local" | "National";
  hook: string;
  about: string;
  style: string;
  services: string[];
  sourceUrl: string;
  homepageScreenshot?: {
    src: string;
    width: number;
    height: number;
    captured: string;
  } | null;
  projects: EditorialProjectJson[];
  projectsByCategory?: Record<string, EditorialProjectJson[]>;
}

interface CityFirmJson {
  slug: string;
  name: string;
  website: string;
  summary: string;
  office: string;
  officeSourceUrl?: string;
  locality?: string;
  postalCode?: string;
  registration: string;
  checked: string;
  editorial?: FirmEditorialJson;
}

interface CityJson {
  slug: string;
  city: string;
  region: string;
  regionCode?: string;
  licenseSearchUrl: string;
  licenseSearchLabel: string;
  firms: CityFirmJson[];
  categories: { firms: { slug: string; evidence: string; projectName: string; projectUrl: string }[] }[];
}

const CITY_MODULES = import.meta.glob("@/data/architect-cities/*.json", { eager: true }) as Record<string, CityJson>;

function projectFromRow(city: CityJson, row: { projectName: string; projectUrl: string; evidence: string }): SelectedProject {
  return {
    name: row.projectName,
    city: `${city.city}, ${city.region}`,
    country: "United States",
    year: "",
    status: "Completed",
    use: "Recorded project",
    client: null,
    collaborators: null,
    projectPath: null,
    sourceUrl: row.projectUrl,
    sourceLabel: row.projectName,
    image: null,
    summary: row.evidence,
  };
}

function imageFromEditorial(image: EditorialImageJson | null | undefined): SelectedProject["image"] {
  if (!image) return null;
  return {
    src: image.src,
    alt: image.alt,
    author: image.author,
    license: image.license,
    licenseUrl: image.licenseUrl,
    sourceUrl: image.sourceUrl,
    attribution: `${image.author}, ${image.license}`,
    permissionStatus: "commons-licensed",
  };
}

function profileFromCity(city: CityJson, firm: CityFirmJson): ArchitectProfile {
  const label = `${city.city}, ${city.region}`;
  const path = `/d/architects/${city.slug}`;
  if (firm.editorial) {
    const editorial = firm.editorial;
    const editorialProjects = editorial.projectsByCategory
      ? Object.values(editorial.projectsByCategory).flat()
      : editorial.projects;
    const seenProjects = new Set<string>();
    const uniqueEditorialProjects = editorialProjects.filter((project) => {
      const key = `${project.name}|${project.sourceUrl}`;
      if (seenProjects.has(key)) return false;
      seenProjects.add(key);
      return true;
    });
    const projects: SelectedProject[] = uniqueEditorialProjects.map((project) => ({
      name: project.name,
      city: project.location,
      country: "United States",
      year: project.year,
      status: "Completed",
      use: "Completed project",
      client: null,
      collaborators: null,
      projectPath: null,
      sourceUrl: project.sourceUrl,
      sourceLabel: project.name,
      image: imageFromEditorial(project.image),
      summary: project.summary,
    }));
    return {
      slug: firm.slug,
      creditName: firm.name,
      name: firm.name,
      legalName: firm.name,
      founded: "Not stated",
      based: label,
      website: firm.website,
      summary: editorial.hook,
      overview: [editorial.about],
      approach: [editorial.style],
      sectors: editorial.projectsByCategory ? Object.keys(editorial.projectsByCategory) : [],
      practiceModel: editorial.practiceTag,
      peopleNote: "A staff count is stated only when a source publishes one.",
      services: editorial.services,
      seniorPartners: [],
      offices: [{ city: label, country: "United States", role: firm.office }],
      registration: [
        { place: "Named architect", status: "Not verified", note: "License records were not rechecked for this guide." },
      ],
      principals: [],
      mark: null,
      facts: [
        { label: "Office", value: firm.office },
        { label: "Practice", value: editorial.practiceTag },
        { label: "Registration", value: "Not verified" },
      ],
      experience: editorial.hook,
      projects,
      awards: [],
      sources: [
        { label: firm.name, url: firm.website },
        { label: `${firm.name}, source`, url: editorial.sourceUrl },
        ...(firm.officeSourceUrl ? [{ label: `${firm.name}, office`, url: firm.officeSourceUrl }] : []),
        { label: city.licenseSearchLabel, url: city.licenseSearchUrl },
        ...uniqueEditorialProjects.map((project) => ({ label: project.name, url: project.sourceUrl })),
        ...uniqueEditorialProjects.flatMap((project) =>
          project.image ? [{ label: `${project.name}, photograph`, url: project.image.sourceUrl }] : [],
        ),
      ],
      checked: firm.checked,
      projectPresentation: "rows",
      sourcesNote: `Checked ${firm.checked}. Registration: Not verified. A project photograph is shown only with a checked free license.`,
      guide: { label, path },
      address: {
        street: firm.office,
        locality: firm.locality || city.city,
        region: city.regionCode || "",
        postalCode: firm.postalCode || "",
        country: "US",
      },
      editorial,
    };
  }
  const projects = city.categories.flatMap((category) =>
    category.firms.filter((row) => row.slug === firm.slug).map((row) => projectFromRow(city, row)),
  );
  const seen = new Set<string>();
  const uniqueProjects = projects.filter((project) => {
    const key = `${project.name}|${project.sourceUrl}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return {
    slug: firm.slug,
    creditName: firm.name,
    name: firm.name,
    legalName: firm.name,
    founded: "Not stated",
    based: label,
    website: firm.website,
    summary: firm.summary,
    overview: [firm.summary, `Office recorded at ${firm.office}.`],
    approach: [],
    sectors: [],
    practiceModel: "Practice details beyond the office and the named projects are not expanded here.",
    peopleNote: "A staff count is not stated on the pages used for this profile.",
    services: [],
    seniorPartners: [],
    offices: [{ city: label, country: "United States", role: firm.office }],
    registration: [
      { place: "Named architect", status: "Not verified", note: "License records were not rechecked for this guide." },
    ],
    principals: [],
    mark: null,
    facts: [
      { label: "Office", value: firm.office },
      { label: "Registration", value: "Not verified" },
    ],
    experience: uniqueProjects[0]?.summary || firm.summary,
    projects: uniqueProjects,
    awards: [],
    sources: [
      { label: firm.name, url: firm.website },
      { label: city.licenseSearchLabel, url: city.licenseSearchUrl },
      ...uniqueProjects.map((project) => ({ label: project.name, url: project.sourceUrl })),
    ],
    checked: firm.checked,
    projectPresentation: "rows",
    sourcesNote: `Checked ${firm.checked}. The name is set in type. An official mark is not shown. Registration: Not verified. Project photographs are not shown.`,
    guide: { label, path },
    address: {
      street: firm.office,
      locality: firm.locality || city.city,
      region: city.regionCode || "",
      postalCode: firm.postalCode || "",
      country: "US",
    },
  };
}

export const CITY_GUIDE_PROFILES: ArchitectProfile[] = Object.entries(CITY_MODULES)
  .filter(([path, city]) => !path.endsWith("city-guide.schema.json") && city.slug !== "springfield-missouri")
  .flatMap(([, city]) => city.firms.map((firm) => profileFromCity(city, firm)));
