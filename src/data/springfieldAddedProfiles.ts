/**
 * Springfield and metro practices added for the category guides.
 * Facts come from each practice site and, where noted, the Missouri
 * licensee search on 29 December 2026. No project photographs.
 */
import type { ArchitectProfile, SelectedProject } from "@/data/architectProfiles";

const GUIDE = { label: "Springfield, Missouri", path: "/d/architects/springfield-missouri" };
const CHECKED = "29 December 2026";
const SEARCH = "https://mopro.mo.gov/license/s/license-search";

function project(entry: {
  name: string;
  city: string;
  status: string;
  use: string;
  summary: string;
  sourceUrl: string;
  sourceLabel: string;
}): SelectedProject {
  return {
    name: entry.name,
    city: entry.city,
    country: "United States",
    year: "",
    status: entry.status,
    use: entry.use,
    client: null,
    collaborators: null,
    projectPath: null,
    sourceUrl: entry.sourceUrl,
    sourceLabel: entry.sourceLabel,
    image: null,
    summary: entry.summary,
  };
}

function profile(entry: {
  slug: string;
  name: string;
  website: string;
  based: string;
  summary: string;
  overview: string;
  office: string;
  registration: { place: string; status: string; note: string }[];
  experience: string;
  projects: SelectedProject[];
  sources: { label: string; url: string }[];
  address?: ArchitectProfile["address"];
}): ArchitectProfile {
  return {
    slug: entry.slug,
    creditName: entry.name,
    name: entry.name,
    legalName: entry.name,
    founded: "Not stated",
    based: entry.based,
    website: entry.website,
    summary: entry.summary,
    overview: [entry.overview],
    approach: [],
    sectors: [],
    practiceModel: "Practice details beyond the office and the named projects are not expanded here.",
    peopleNote: "A staff count is not stated on the pages used for this profile.",
    services: [],
    seniorPartners: [],
    offices: [{ city: entry.based, country: "United States", role: entry.office }],
    registration: entry.registration,
    principals: [],
    mark: null,
    facts: [
      { label: "Office", value: entry.office },
      { label: "Registration", value: entry.registration[0]?.status ?? "Not verified" },
    ],
    experience: entry.experience,
    projects: entry.projects,
    awards: [],
    sources: [...entry.sources, { label: "Missouri licensee search", url: SEARCH }],
    checked: CHECKED,
    projectPresentation: "rows",
    sourcesNote: `Checked ${CHECKED}. The name is set in type. An official mark is not shown. Project photographs are not shown.`,
    guide: GUIDE,
    address: entry.address,
  };
}

const firmUnverified = {
  place: "Firm certificate of authority",
  status: "Not verified",
  note: "Separate from the individual architect record.",
};

export const SPRINGFIELD_ADDED_PROFILES: ArchitectProfile[] = [
  profile({
    slug: "dake-wells-architecture",
    name: "Dake Wells Architecture",
    website: "https://www.dake-wells.com/",
    based: "Springfield, Missouri",
    summary: "Springfield practice with a completed middle school and a completed house renovation in the city.",
    overview: "The contact page lists a Springfield office at 521 N Boonville Ave. The practice also lists a Kansas City office.",
    office: "521 N Boonville Ave, Springfield, Missouri",
    registration: [
      { place: "Named architect", status: "Missouri registered architect: Brandon Ames Dake, no. 1999137803", note: "Licensee search, 29 December 2026. Expires 12/31/2027. The detail page lists Dake Wells Architecture, 134 Park Central Square Ste 300." },
      firmUnverified,
    ],
    experience: "Jarrett Middle School in Springfield, and Glenwood Residence.",
    projects: [
      project({ name: "Jarrett Middle School", city: "Springfield, Missouri", status: "Completed", use: "School", summary: "New middle school for Springfield R-12, 132,148 square feet.", sourceUrl: "https://www.dake-wells.com/project/jarrett-middle-school/", sourceLabel: "Dake Wells Architecture, Jarrett Middle School" }),
      project({ name: "Glenwood Residence", city: "Springfield, Missouri", status: "Built", use: "House renovation", summary: "Interior renovation of a 1960s ranch house in Springfield.", sourceUrl: "https://www.dake-wells.com/project/glenwood-residence/", sourceLabel: "Dake Wells Architecture, Glenwood Residence" }),
    ],
    sources: [
      { label: "Dake Wells Architecture, contact", url: "https://www.dake-wells.com/contact/" },
      { label: "Jarrett Middle School", url: "https://www.dake-wells.com/project/jarrett-middle-school/" },
      { label: "Glenwood Residence", url: "https://www.dake-wells.com/project/glenwood-residence/" },
    ],
    address: { street: "521 N Boonville Ave", locality: "Springfield", region: "MO", postalCode: "65806", country: "US" },
  }),
  profile({
    slug: "marshall-waters-woody",
    name: "Marshall-Waters-Woody",
    website: "https://mwwarch.com/",
    based: "Springfield, Missouri",
    summary: "Springfield practice that designed All Saints Anglican Church and School in the city.",
    overview: "The contact page lists 1736 E. Sunshine, Suite 711, Springfield. Bill Woody is named as president.",
    office: "1736 E. Sunshine, Suite 711, Springfield, Missouri",
    registration: [
      { place: "Named architect", status: "Not verified", note: "The Active Licensee search on 29 December 2026 returned no record for William Woody or Bill Woody." },
      firmUnverified,
    ],
    experience: "All Saints Anglican Church and School in Springfield.",
    projects: [
      project({ name: "All Saints Anglican Church and School", city: "Springfield, Missouri", status: "Completed", use: "Church and school", summary: "Church built in 2012, with a school wing added in 2013.", sourceUrl: "https://mwwarch.com/project-category/religious/", sourceLabel: "Marshall-Waters-Woody, religious portfolio" }),
    ],
    sources: [
      { label: "Marshall-Waters-Woody, contact", url: "https://mwwarch.com/contact/" },
      { label: "Marshall-Waters-Woody, about", url: "https://mwwarch.com/about/" },
      { label: "Religious portfolio", url: "https://mwwarch.com/project-category/religious/" },
    ],
    address: { street: "1736 E. Sunshine, Suite 711", locality: "Springfield", region: "MO", postalCode: "65804", country: "US" },
  }),
  profile({
    slug: "sapp-design",
    name: "Sapp Design Architects",
    website: "https://sdaarchitects.com/",
    based: "Springfield, Missouri",
    summary: "Springfield practice with a Central High School renovation and a Jordan Valley health training center.",
    overview: "The contact page lists the Springfield headquarters at 3750 S. Fremont.",
    office: "3750 S. Fremont, Springfield, Missouri",
    registration: [
      { place: "Named architect", status: "Not verified", note: "A search for Michael Sapp on 29 December 2026 returned Michael F. Sapp, no. 004986, with an Edwardsville, Illinois address. That record was not treated as the Springfield principal." },
      firmUnverified,
    ],
    experience: "Central High School renovation, and the Jordan Valley training center.",
    projects: [
      project({ name: "Central High School", city: "Springfield, Missouri", status: "Completed 2001", use: "School", summary: "Renovation and additions for Springfield Public Schools.", sourceUrl: "https://sdaarchitects.com/portfolio/central-high-school/", sourceLabel: "Sapp Design, Central High School" }),
      project({ name: "Jordan Valley Community Health Training Center", city: "Springfield, Missouri", status: "2024", use: "Healthcare training", summary: "Renovation of the Benton building into a medical and dental assistant training facility.", sourceUrl: "https://sdaarchitects.com/portfolio/9271/", sourceLabel: "Sapp Design, Jordan Valley Community Health Training Center" }),
    ],
    sources: [
      { label: "Sapp Design, contact", url: "https://sdaarchitects.com/contact/" },
      { label: "Central High School", url: "https://sdaarchitects.com/portfolio/central-high-school/" },
      { label: "Jordan Valley Community Health Training Center", url: "https://sdaarchitects.com/portfolio/9271/" },
      { label: "Sapp Design, 2024 project recap", url: "https://sdaarchitects.com/end-of-the-year-project-recap-of-2024/" },
    ],
    address: { street: "3750 S. Fremont", locality: "Springfield", region: "MO", postalCode: "65804", country: "US" },
  }),
  profile({
    slug: "ireland-architects",
    name: "Ireland Architects",
    website: "https://www.irelandarchitects.com/",
    based: "Springfield, Missouri",
    summary: "Springfield practice with a burn unit project at St. John's, now Mercy.",
    overview: "The contact page lists 1908 E. Sunshine, Springfield. Stephanie Ireland is named principal architect.",
    office: "1908 E. Sunshine, Springfield, Missouri",
    registration: [
      { place: "Named architect", status: "Missouri registered architect: Stephanie Dawn Ireland, no. 007038", note: "Licensee search, 29 December 2026. Springfield. Expires 12/31/2028." },
      firmUnverified,
    ],
    experience: "Burn unit at St. John's, now Mercy, in Springfield.",
    projects: [
      project({ name: "Burn Unit", city: "Springfield, Missouri", status: "Completed", use: "Hospital unit", summary: "Separation of inpatient and outpatient burn services at St. John's, now Mercy.", sourceUrl: "https://www.irelandarchitects.com/portfolio/burn-unit", sourceLabel: "Ireland Architects, Burn Unit" }),
    ],
    sources: [
      { label: "Ireland Architects, contact", url: "https://www.irelandarchitects.com/contact-us" },
      { label: "Stephanie Ireland", url: "https://www.irelandarchitects.com/team/stephanie-ireland" },
      { label: "Burn Unit", url: "https://www.irelandarchitects.com/portfolio/burn-unit" },
    ],
    address: { street: "1908 E. Sunshine", locality: "Springfield", region: "MO", postalCode: "65804", country: "US" },
  }),
  profile({
    slug: "russell-architects",
    name: "Russell Architects",
    website: "https://russellarchitectspc.com/",
    based: "Springfield, Missouri",
    summary: "Springfield practice with a house addition, a church, and a long-term care campus in Ozark.",
    overview: "The contact page lists 1249 East Walnut Street, Springfield. The firm calls the founder Randy Russell.",
    office: "1249 East Walnut Street, Springfield, Missouri",
    registration: [
      { place: "Named architect", status: "Missouri registered architect: John Randal Russell, no. 006224", note: "Licensee search, 29 December 2026. The record address is 1249 East Walnut St, Springfield. Expires 12/31/2027. The practice calls him Randy Russell." },
      firmUnverified,
    ],
    experience: "Hyde Residence, East Sunshine Church of Christ, and the Baptist Home of Ozark.",
    projects: [
      project({ name: "Hyde Residence", city: "Springfield, Missouri", status: "Completed", use: "House addition", summary: "Bedroom, bathroom, and carport addition to a late-nineteenth century house.", sourceUrl: "https://russellarchitectspc.com/hyde-residence/", sourceLabel: "Russell Architects, Hyde Residence" }),
      project({ name: "East Sunshine Church of Christ", city: "Springfield, Missouri", status: "Completed", use: "Church", summary: "Relocation with an administrative and education building, then a 1,200-seat sanctuary.", sourceUrl: "https://russellarchitectspc.com/east-sunshine-church-of-christ/", sourceLabel: "Russell Architects, East Sunshine Church of Christ" }),
      project({ name: "The Baptist Home of Ozark", city: "Ozark, Missouri", status: "Completed", use: "Long-term care", summary: "Master plan and a first-phase 60-bed residential care facility.", sourceUrl: "https://russellarchitectspc.com/the-baptist-home-of-ozark/", sourceLabel: "Russell Architects, The Baptist Home of Ozark" }),
    ],
    sources: [
      { label: "Russell Architects, contact", url: "https://russellarchitectspc.com/contact/" },
      { label: "Hyde Residence", url: "https://russellarchitectspc.com/hyde-residence/" },
      { label: "East Sunshine Church of Christ", url: "https://russellarchitectspc.com/east-sunshine-church-of-christ/" },
      { label: "The Baptist Home of Ozark", url: "https://russellarchitectspc.com/the-baptist-home-of-ozark/" },
    ],
    address: { street: "1249 East Walnut Street", locality: "Springfield", region: "MO", postalCode: "65802", country: "US" },
  }),
  profile({
    slug: "slone-architects",
    name: "Slone Architects",
    website: "http://www.slonearchitects.com/",
    based: "Springfield, Missouri",
    summary: "Springfield practice with office projects in the city, including a law office.",
    overview: "The contact page lists 1200 E. Woodhurst Drive, Suite J-100, Springfield. The about page says the firm is NCARB and NCIDQ certified.",
    office: "1200 E. Woodhurst Drive, Suite J-100, Springfield, Missouri",
    registration: [
      { place: "Named architect", status: "Missouri registered architect: Ronald J. Slone, no. 003393", note: "Licensee search, 29 December 2026. The record address matches the office. Expires 12/31/2027. The detail page notes previous disciplinary actions." },
      { place: "Interior design credential", status: "Firm site says NCIDQ certified", note: "A named certificate holder was not found on the pages checked." },
      firmUnverified,
    ],
    experience: "Law Office of Dee Wampler and Joseph Passanise in Springfield.",
    projects: [
      project({ name: "Law Office of Dee Wampler and Joseph Passanise", city: "Springfield, Missouri", status: "Completed", use: "Office", summary: "Office project listed on the practice portfolio.", sourceUrl: "http://www.slonearchitects.com/office", sourceLabel: "Slone Architects, office portfolio" }),
    ],
    sources: [
      { label: "Slone Architects, contact", url: "http://www.slonearchitects.com/contact-slone-architects" },
      { label: "Slone Architects, about", url: "http://www.slonearchitects.com/about" },
      { label: "Office portfolio", url: "http://www.slonearchitects.com/office" },
    ],
    address: { street: "1200 E. Woodhurst Drive, Suite J-100", locality: "Springfield", region: "MO", postalCode: "65804", country: "US" },
  }),
  profile({
    slug: "burkholder-architecture",
    name: "Burkholder Architecture",
    website: "https://www.burkholderarchitecture.com/",
    based: "Springfield, Missouri",
    summary: "Springfield studio with a completed house in Republic.",
    overview: "The practice site names Springfield, Missouri 65802, and does not publish a street address.",
    office: "Springfield, Missouri 65802",
    registration: [
      { place: "Named architect", status: "Missouri registered architect: Nathan Scott Burkholder, no. 2018041156", note: "Licensee search, 29 December 2026. Springfield. Expires 12/31/2028." },
      firmUnverified,
    ],
    experience: "Lineage, a house in Republic.",
    projects: [
      project({ name: "Lineage", city: "Republic, Missouri", status: "Built", use: "House", summary: "Multi-generational house in Republic, built by BP Builders.", sourceUrl: "https://www.burkholderarchitecture.com/residential-portfolio/lineage", sourceLabel: "Burkholder Architecture, Lineage" }),
    ],
    sources: [
      { label: "Burkholder Architecture", url: "https://www.burkholderarchitecture.com/" },
      { label: "Lineage", url: "https://www.burkholderarchitecture.com/residential-portfolio/lineage" },
    ],
  }),
  profile({
    slug: "ozmo",
    name: "OZMO",
    website: "https://ozmo.llc/",
    based: "Nixa, Missouri",
    summary: "Nixa practice with a completed house for the Louderback family.",
    overview: "The about page lists 1801 West Riverdale Drive, Nixa. Nixa is in the Springfield metro.",
    office: "1801 West Riverdale Drive, Nixa, Missouri",
    registration: [
      { place: "Named architect", status: "Missouri registered architect: Rufus Leon Louderback, no. 2003010225", note: "Licensee search, 29 December 2026. The record address matches the Nixa office. Expires 12/31/2027." },
      firmUnverified,
    ],
    experience: "Louderback Residence 3 in Nixa.",
    projects: [
      project({ name: "Louderback Residence 3", city: "Nixa, Missouri", status: "Completed", use: "House", summary: "Private residence of 2,820 square feet, plus garage and porch.", sourceUrl: "https://ozmo.llc/louderback-residence", sourceLabel: "OZMO, Louderback Residence 3" }),
    ],
    sources: [
      { label: "OZMO, about", url: "https://ozmo.llc/about" },
      { label: "Louderback Residence 3", url: "https://ozmo.llc/louderback-residence" },
    ],
    address: { street: "1801 West Riverdale Drive", locality: "Nixa", region: "MO", postalCode: "65714", country: "US" },
  }),
  profile({
    slug: "buf-studio",
    name: "BUF Studio",
    website: "https://bufstudio.co/",
    based: "Springfield, Missouri",
    summary: "Practice with a Springfield office, apartments, a clinic renovation, and a workplace interior.",
    overview: "Project pages list 315 Park Central E, Springfield, and a Bentonville office.",
    office: "315 Park Central E, Springfield, Missouri",
    registration: [
      { place: "Named architect", status: "Not verified", note: "Joel Alan Thomas, no. 2018002079, appeared on the licensee search on 29 December 2026, with a Springfield address and an expiration of 12/31/2026. The practice pages checked do not name him as principal, so the firm registration is not verified." },
      firmUnverified,
    ],
    experience: "Heritage apartments, Mercy Frisco clinic, and Grooms Office Environments.",
    projects: [
      project({ name: "Heritage", city: "Springfield, Missouri", status: "2024", use: "Apartments", summary: "95 apartment units with ground-floor commercial space.", sourceUrl: "https://bufstudio.co/project/heritage/", sourceLabel: "BUF Studio, Heritage" }),
      project({ name: "Mercy Frisco", city: "Springfield, Missouri", status: "2024", use: "Clinic", summary: "Renovation of a former office into a multispecialty medical clinic.", sourceUrl: "https://bufstudio.co/project/mercy-frisco/", sourceLabel: "BUF Studio, Mercy Frisco" }),
      project({ name: "Grooms Office Environments", city: "Springfield, Missouri", status: "2025", use: "Workplace and showroom", summary: "16,500-square-foot workplace and showroom.", sourceUrl: "https://bufstudio.co/project/grooms-office-environments/", sourceLabel: "BUF Studio, Grooms Office Environments" }),
    ],
    sources: [
      { label: "BUF Studio, Heritage", url: "https://bufstudio.co/project/heritage/" },
      { label: "BUF Studio, Mercy Frisco", url: "https://bufstudio.co/project/mercy-frisco/" },
      { label: "BUF Studio, Grooms Office Environments", url: "https://bufstudio.co/project/grooms-office-environments/" },
    ],
    address: { street: "315 Park Central E", locality: "Springfield", region: "MO", postalCode: "65806", country: "US" },
  }),
  profile({
    slug: "ball-architects",
    name: "Ball Architects",
    website: "http://www.ballarch.com/",
    based: "Springfield, Missouri",
    summary: "Springfield practice with Hickory Hills school on its education list.",
    overview: "The contact page lists 650 N. Boonville Ave, Suite 200, Springfield.",
    office: "650 N. Boonville Ave, Suite 200, Springfield, Missouri",
    registration: [
      { place: "Named architect", status: "Missouri registered architect: Jack Christopher Ball, no. 007720", note: "Licensee search, 29 December 2026. The record lists Jack Ball and Associates Architects at the same office. Expires 12/31/2028." },
      firmUnverified,
    ],
    experience: "Hickory Hills school.",
    projects: [
      project({ name: "Hickory Hills", city: "Springfield, Missouri", status: "Completed", use: "School", summary: "School project listed on the practice education page.", sourceUrl: "http://www.ballarch.com/education-1", sourceLabel: "Ball Architects, education" }),
    ],
    sources: [
      { label: "Ball Architects, contact", url: "http://www.ballarch.com/new-page" },
      { label: "Ball Architects, education", url: "http://www.ballarch.com/education-1" },
      { label: "Hickory Hills", url: "http://www.ballarch.com/hickory-hills" },
    ],
    address: { street: "650 N. Boonville Ave, Suite 200", locality: "Springfield", region: "MO", postalCode: "65806", country: "US" },
  }),
  profile({
    slug: "andrea-nesbitt-designs",
    name: "Andrea Nesbitt Designs",
    website: "https://anesbittdesigns.com/",
    based: "Springfield, Missouri",
    summary: "Springfield interior design practice with the Neale and Newman office and the Keep Supply headquarters.",
    overview: "The practice site lists 1727 South Chapel Drive, Springfield.",
    office: "1727 South Chapel Drive, Springfield, Missouri",
    registration: [
      { place: "Interior design credentials", status: "None found", note: "NCIDQ, ASID, and IIDA were not stated on the practice pages checked." },
    ],
    experience: "Neale and Newman office, and Keep Supply headquarters.",
    projects: [
      project({ name: "Neale and Newman", city: "Springfield, Missouri", status: "Completed", use: "Office interior", summary: "Interior for the law firm office at Farmers Park.", sourceUrl: "https://anesbittdesigns.com/", sourceLabel: "Andrea Nesbitt Designs" }),
      project({ name: "Keep Supply", city: "Springfield, Missouri", status: "Opened 2026", use: "Workplace interior", summary: "Interior design for the renovated headquarters at 117 Park Central Square.", sourceUrl: "https://sbj.net/stories/keep-supply-cuts-ribbon-for-new-downtown-hq,105084", sourceLabel: "Springfield Business Journal, Keep Supply" }),
    ],
    sources: [
      { label: "Andrea Nesbitt Designs", url: "https://anesbittdesigns.com/" },
      { label: "Springfield Business Journal, Neale and Newman", url: "https://sbj.net/stories/2022-office-nv-neale-newman-llp,82547" },
      { label: "Springfield Business Journal, Keep Supply", url: "https://sbj.net/stories/keep-supply-cuts-ribbon-for-new-downtown-hq,105084" },
    ],
    address: { street: "1727 South Chapel Drive", locality: "Springfield", region: "MO", postalCode: "65809", country: "US" },
  }),
  profile({
    slug: "ellecor-design",
    name: "Ellecor Design",
    website: "https://ellecordesign.com/",
    based: "Springfield, Missouri",
    summary: "Springfield interior design studio with a completed kitchen remodel.",
    overview: "The contact page lists 1951 E McDaniel St, Springfield.",
    office: "1951 E McDaniel St, Springfield, Missouri",
    registration: [
      { place: "Interior design credentials", status: "None found", note: "NCIDQ, ASID, and IIDA were not stated on the practice pages checked." },
    ],
    experience: "Kitchen remodel with emerald cabinets and a quartzite backsplash.",
    projects: [
      project({ name: "Kitchen remodel", city: "Springfield, Missouri", status: "Completed", use: "Residential interior", summary: "Kitchen and pantry renovation described on the practice site.", sourceUrl: "https://ellecordesign.com/before-and-after-kitchen-remodel/", sourceLabel: "Ellecor Design, kitchen remodel" }),
    ],
    sources: [
      { label: "Ellecor Design, contact", url: "https://ellecordesign.com/contact/" },
      { label: "Kitchen remodel", url: "https://ellecordesign.com/before-and-after-kitchen-remodel/" },
    ],
    address: { street: "1951 E McDaniel St", locality: "Springfield", region: "MO", postalCode: "65802", country: "US" },
  }),
  profile({
    slug: "lindsay-lattner-interiors",
    name: "Lindsay Lattner Interiors",
    website: "https://www.lindsaylattnerinteriors.com/",
    based: "Springfield, Missouri",
    summary: "Springfield residential interior studio with a completed new-construction house.",
    overview: "The practice site lists 1860 W Arbor St, Suite 104, Springfield.",
    office: "1860 W Arbor St, Suite 104, Springfield, Missouri",
    registration: [
      { place: "Interior design credentials", status: "None found", note: "NCIDQ, ASID, and IIDA were not stated on the practice pages checked." },
    ],
    experience: "Transitional Nantucket, a new-construction house interior.",
    projects: [
      project({ name: "Transitional Nantucket", city: "Southwest Missouri", status: "Completed", use: "House interior", summary: "New-construction house interior completed over three years. The project page does not name the town.", sourceUrl: "https://www.lindsaylattnerinteriors.com/portfolio/transitional-nantucket", sourceLabel: "Lindsay Lattner Interiors, Transitional Nantucket" }),
    ],
    sources: [
      { label: "Lindsay Lattner Interiors", url: "https://www.lindsaylattnerinteriors.com/" },
      { label: "Transitional Nantucket", url: "https://www.lindsaylattnerinteriors.com/portfolio/transitional-nantucket" },
    ],
    address: { street: "1860 W Arbor St, Suite 104", locality: "Springfield", region: "MO", postalCode: "65807", country: "US" },
  }),
  profile({
    slug: "ella-belle-designs",
    name: "Ella Belle Designs",
    website: "https://www.ellabelledesigns.us/",
    based: "Springfield, Missouri",
    summary: "Springfield interior studio. The practice site describes a completed playroom conversion.",
    overview: "The practice site says the studio serves Springfield. It does not publish a street address.",
    office: "Springfield, Missouri",
    registration: [
      { place: "Interior design credentials", status: "None found", note: "NCIDQ, ASID, and IIDA were not stated on the practice pages checked." },
    ],
    experience: "Office converted to a playroom.",
    projects: [
      project({ name: "Playroom conversion", city: "Springfield, Missouri", status: "Completed", use: "Residential interior", summary: "Client account of an office converted to a playroom, published on the practice site.", sourceUrl: "https://www.ellabelledesigns.us/", sourceLabel: "Ella Belle Designs" }),
    ],
    sources: [{ label: "Ella Belle Designs", url: "https://www.ellabelledesigns.us/" }],
  }),
];
