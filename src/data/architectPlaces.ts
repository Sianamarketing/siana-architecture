/**
 * Springfield place guide. Firm records live on the practice profiles.
 * The sequence is an editorial selection.
 */
import { SPRINGFIELD_PROFILES, springfieldBySlug } from "@/data/springfieldProfiles";
import type { ArchitectProfile } from "@/data/architectProfiles";

export const SPRINGFIELD_PLACE = {
  slug: "springfield-missouri",
  path: "/d/architects/springfield-missouri",
  city: "Springfield",
  region: "Missouri",
  title: "Best architects in Springfield, Missouri",
  /** Fixed document-title edition. Not the calendar year, so it does not roll forward on its own. */
  edition: "2026",
  summary:
    "Nine practices with a Springfield office are listed here. Recorded work includes senior housing, hotels, clinics, houses, and a brewery restaurant. Open a category for the firms with evidence in that kind of project.",
  checked: "8 November 2026",
};

export const SPRINGFIELD_FIRMS: ArchitectProfile[] = SPRINGFIELD_PROFILES;

export const INDEXABLE_FIRM_COUNT = 3;

export type SpringfieldCategoryId =
  | "residential"
  | "commercial"
  | "interior-design"
  | "healthcare"
  | "education-civic";

export interface CategoryFirm {
  slug: string;
  evidence: string;
}

export interface SpringfieldCategory {
  id: SpringfieldCategoryId;
  path: string;
  crumb: string;
  title: string;
  card: string;
  summary: string;
  firms: CategoryFirm[];
}

export interface SourceLink {
  label: string;
  href: string;
}

const MISSOURI_SEARCH = "https://mopro.mo.gov/license/s/license-search";

export const SPRINGFIELD_CATEGORIES: SpringfieldCategory[] = [
  {
    id: "residential",
    path: "/d/architects/springfield-missouri/residential",
    crumb: "Residential",
    title: "Best residential architects in Springfield, Missouri",
    card: "Houses, apartments, and senior housing.",
    summary:
      "The Preston is senior independent living in Springfield. Township 28 is an apartment community in Galloway Village. Finley River House is a completed house in Nixa, and Sac River Residence sits between a former quarry lake and the river valley.",
    firms: [
      { slug: "baron-design-associates", evidence: "The Preston, senior independent living in Springfield." },
      { slug: "arkifex-studios", evidence: "Finley River House in Nixa, and a designed remodel of Casey House in Springfield." },
      { slug: "hdesigngroup", evidence: "Township 28, apartments in Galloway Village." },
      { slug: "nform-architecture", evidence: "Sac River Residence, a house in the Sac River valley." },
    ],
  },
  {
    id: "commercial",
    path: "/d/architects/springfield-missouri/commercial",
    crumb: "Commercial",
    title: "Best commercial architects in Springfield, Missouri",
    card: "Hotels, clinics, offices, restaurants, and remodels.",
    summary:
      "Baron Design completed hotels, a clinic, and offices in Springfield. Lost Signal Brewing occupies a former radio station. Care to Learn turned retail space on South Glenstone into offices. Other recorded work includes a downtown hotel, a fire station, and commercial projects outside the city.",
    firms: [
      { slug: "baron-design-associates", evidence: "Hilton Garden Inn, Towneplace Suites, Baron Cardiology, and 3810 East Sunshine." },
      { slug: "arkifex-studios", evidence: "Lost Signal Brewing, a brewery restaurant in a former radio station." },
      { slug: "bkd-design-collective", evidence: "St. Jude Mercy Clinic, interior design at Moxy Springfield Downtown, and Chateau on the Lake in Branson." },
      { slug: "hood-rich", evidence: "Centerstone Building A in Springfield, a Burrell administrative campus, and Embassy Suites public spaces in Montgomery." },
      { slug: "hdesigngroup", evidence: "Tru by Hilton, a downtown hotel in Springfield." },
      { slug: "esterly-schneider", evidence: "O'Reilly Auto Parts nationwide, Wire Road Brewery in Battlefield, and City of Springfield Fire Station #13." },
      { slug: "paragon-architecture", evidence: "Care to Learn, a remodel of retail space into offices on South Glenstone." },
      { slug: "brp-architects", evidence: "Caesars Republic Scottsdale, an 11-story hotel." },
    ],
  },
  {
    id: "interior-design",
    path: "/d/architects/springfield-missouri/interior-design",
    crumb: "Interior design",
    title: "Best interior design architects in Springfield, Missouri",
    card: "Practices with named interior design on recorded projects.",
    summary:
      "Baron Design names architecture and interior design on The Preston, the Hilton Garden Inn, Towneplace Suites, Baron Cardiology, and 3810 East Sunshine. Buxton Kubik Dodd Design Collective did the interior design at Moxy Springfield Downtown.",
    firms: [
      { slug: "baron-design-associates", evidence: "Architecture and interior design for The Preston, Towneplace Suites, Hilton Garden Inn, Baron Cardiology, and 3810 East Sunshine." },
      { slug: "bkd-design-collective", evidence: "Interior design at Moxy Springfield Downtown." },
    ],
  },
  {
    id: "healthcare",
    path: "/d/architects/springfield-missouri/healthcare",
    crumb: "Healthcare",
    title: "Best healthcare architects in Springfield, Missouri",
    card: "Clinics and healthcare buildings.",
    summary:
      "Baron Cardiology is a clinic in Springfield. St. Jude Mercy Clinic is also in Springfield. Centerstone Building A is a renovation and addition for integrated physical and behavioral healthcare in the city. Esterly, Schneider and Associates lists medical projects among its work.",
    firms: [
      { slug: "baron-design-associates", evidence: "Baron Cardiology, a two-story cardiology clinic in Springfield." },
      { slug: "bkd-design-collective", evidence: "St. Jude Mercy Clinic in Springfield." },
      { slug: "hood-rich", evidence: "Centerstone Building A, a renovation and addition for integrated physical and behavioral healthcare in Springfield." },
      { slug: "esterly-schneider", evidence: "The practice lists medical projects among its work. A named clinic is not in the selected projects." },
    ],
  },
  {
    id: "education-civic",
    path: "/d/architects/springfield-missouri/education-civic",
    crumb: "Education and civic",
    title: "Best education and civic architects in Springfield, Missouri",
    card: "Schools, universities, churches, and public buildings.",
    summary:
      "City of Springfield Fire Station #13 is a public building by Esterly, Schneider and Associates. N·FORM Architecture lists justice facilities, religious buildings, and higher education among its experience. A named school, church, or campus project is not in the selected records for N·FORM.",
    firms: [
      { slug: "esterly-schneider", evidence: "City of Springfield Fire Station #13. The practice also lists educational and governmental work." },
      { slug: "nform-architecture", evidence: "The practice lists justice facilities, religious buildings, and higher education among its experience. A named project in those uses is not in the selected projects." },
    ],
  },
];

export const HASH_REDIRECTS: Record<string, string> = {
  residential: "/d/architects/springfield-missouri/residential",
  houses: "/d/architects/springfield-missouri/residential",
  commercial: "/d/architects/springfield-missouri/commercial",
  hotels: "/d/architects/springfield-missouri/commercial",
  restaurants: "/d/architects/springfield-missouri/commercial",
  renovations: "/d/architects/springfield-missouri/commercial",
  healthcare: "/d/architects/springfield-missouri/healthcare",
};

export function categoryById(id: string | undefined): SpringfieldCategory | undefined {
  return SPRINGFIELD_CATEGORIES.find((category) => category.id === id);
}

export function categoryFirms(category: SpringfieldCategory): { firm: ArchitectProfile; evidence: string }[] {
  return category.firms.flatMap((row) => {
    const firm = springfieldBySlug(row.slug);
    return firm ? [{ firm, evidence: row.evidence }] : [];
  });
}

export function categoryIsIndexable(category: SpringfieldCategory): boolean {
  return category.firms.length >= INDEXABLE_FIRM_COUNT;
}

export function indexableCategories(): SpringfieldCategory[] {
  return SPRINGFIELD_CATEGORIES.filter(categoryIsIndexable);
}

export function documentTitle(title: string): string {
  return `${title} in ${SPRINGFIELD_PLACE.edition} - Siana Architecture`;
}

export function officeLine(firm: ArchitectProfile): string {
  return firm.offices[0]?.role ?? firm.based;
}

export function registrationLine(firm: ArchitectProfile): string | null {
  const architect = firm.registration.find((item) => item.status.startsWith("Missouri registered architect: "));
  return architect ? architect.status.replace("Missouri registered architect: ", "") : null;
}

function profileLinks(slugs: string[]): SourceLink[] {
  return slugs.flatMap((slug) => {
    const firm = springfieldBySlug(slug);
    return firm ? [{ label: firm.name, href: `/d/architects/${firm.slug}` }] : [];
  });
}

function projectLinks(pairs: [string, string][]): SourceLink[] {
  const seen = new Set<string>();
  return pairs.flatMap(([slug, name]) => {
    const project = springfieldBySlug(slug)?.projects.find((item) => item.name === name);
    if (!project || seen.has(project.sourceUrl)) return [];
    seen.add(project.sourceUrl);
    return [{ label: `${project.sourceLabel}, external`, href: project.sourceUrl }];
  });
}

export const HUB_SOURCES_NOTE =
  "Checked 8 November 2026 in the Active Licensee Only search at the Missouri licensee search. Detail pages do not label a record Active. Baron Design & Associates, LLC is Architectural Corporation no. 2003003845. The firm site gives 2003003845-D. Janet Rothberg White, no. 003658, is the architect in charge. Rita Baron: not verified. Firm certificates for the other practices: not verified. The list order is an editorial selection. Logos are the practices' own marks, shown small to identify them, and are not Creative Commons images. N·FORM Architecture is named in type. Project photographs are not shown.";

export function hubSourceLinks(): SourceLink[] {
  return [
    { label: "Missouri licensee search, external", href: MISSOURI_SEARCH },
    ...profileLinks(SPRINGFIELD_FIRMS.map((firm) => firm.slug)),
  ];
}

const CATEGORY_PROJECTS: Record<SpringfieldCategoryId, [string, string][]> = {
  residential: [
    ["baron-design-associates", "The Preston"],
    ["arkifex-studios", "Finley River House"],
    ["arkifex-studios", "Casey House Remodel and Restoration"],
    ["hdesigngroup", "Township 28"],
    ["nform-architecture", "Sac River Residence"],
  ],
  commercial: [
    ["baron-design-associates", "Hilton Garden Inn"],
    ["baron-design-associates", "Towneplace Suites"],
    ["baron-design-associates", "Baron Cardiology"],
    ["baron-design-associates", "3810 East Sunshine"],
    ["arkifex-studios", "Lost Signal Brewing"],
    ["bkd-design-collective", "St. Jude Mercy Clinic"],
    ["bkd-design-collective", "Moxy Springfield Downtown"],
    ["bkd-design-collective", "Chateau on the Lake Resort, Spa and Convention Center"],
    ["hood-rich", "Centerstone Building A Renovation + Addition"],
    ["hood-rich", "Burrell Behavioral Health administrative campus"],
    ["hood-rich", "Embassy Suites - Montgomery"],
    ["hdesigngroup", "Tru by Hilton"],
    ["esterly-schneider", "O'Reilly Auto Parts"],
    ["esterly-schneider", "Wire Road Brewery"],
    ["esterly-schneider", "City of Springfield Fire Station #13"],
    ["paragon-architecture", "Care to Learn | Infill & Remodel"],
    ["brp-architects", "Caesars Republic Scottsdale"],
  ],
  "interior-design": [
    ["baron-design-associates", "The Preston"],
    ["baron-design-associates", "Towneplace Suites"],
    ["baron-design-associates", "Baron Cardiology"],
    ["baron-design-associates", "3810 East Sunshine"],
    ["baron-design-associates", "Hilton Garden Inn"],
    ["bkd-design-collective", "Moxy Springfield Downtown"],
  ],
  healthcare: [
    ["baron-design-associates", "Baron Cardiology"],
    ["bkd-design-collective", "St. Jude Mercy Clinic"],
    ["hood-rich", "Centerstone Building A Renovation + Addition"],
  ],
  "education-civic": [
    ["esterly-schneider", "City of Springfield Fire Station #13"],
  ],
};

export function categorySourcesNote(category: SpringfieldCategory): string {
  return `Checked ${SPRINGFIELD_PLACE.checked} in the Active Licensee Only search at the Missouri licensee search. Detail pages do not label a record Active. The firms on this page are those with recorded evidence for ${category.crumb.toLowerCase()} work in the Springfield profiles. Firm certificates of authority, other than Baron Design, are not verified. Logos are each practice's own mark, shown small to identify the firm. N·FORM Architecture is named in type. Project photographs are not shown.`;
}

export function categorySourceLinks(category: SpringfieldCategory): SourceLink[] {
  return [
    { label: "Missouri licensee search, external", href: MISSOURI_SEARCH },
    ...profileLinks(category.firms.map((row) => row.slug)),
    ...projectLinks(CATEGORY_PROJECTS[category.id]),
  ];
}
