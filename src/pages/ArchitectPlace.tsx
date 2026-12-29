import { Navigate, useLocation, useParams } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import { CategoryCards, GuideShell, GuideSources, Shortlist } from "@/components/site/SpringfieldGuide";
import {
  cityGuideBySlug,
  cityHubIsIndexable,
  hashRedirect,
  hubSourceLinks,
  shortlistProfiles,
} from "@/data/architectCities";

const SITE = "https://sianaarchitecture.com";

export default function ArchitectPlace() {
  const { city: citySlug } = useParams();
  const city = cityGuideBySlug(citySlug);
  const { hash } = useLocation();
  if (!city) return <NotFound />;

  const redirect = hashRedirect(city, hash);
  if (redirect) return <Navigate to={redirect} replace />;

  const firms = shortlistProfiles(city);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Directory", item: `${SITE}/d/` },
          { "@type": "ListItem", position: 2, name: "Architects", item: `${SITE}/d/architects` },
          { "@type": "ListItem", position: 3, name: city.label, item: `${SITE}${city.path}` },
        ],
      },
      {
        "@type": "ItemList",
        name: city.title,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: firms.length,
        itemListElement: firms.map((firm, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Organization",
            name: firm.name,
            url: `${SITE}/d/architects/${firm.slug}`,
            sameAs: firm.website,
          },
        })),
      },
    ],
  };

  return (
    <GuideShell
      title={city.title}
      summary={city.summary}
      path={city.path}
      edition={city.edition}
      crumbs={[
        { label: "Directory", to: "/d/" },
        { label: "Architects", to: "/d/architects" },
        { label: city.label },
      ]}
      jsonLd={jsonLd}
      robots={cityHubIsIndexable(city) ? undefined : "noindex, follow"}
    >
      <Shortlist firms={firms} />
      <CategoryCards city={city} currentPath={city.path} />
      <GuideSources note={city.sourcesNote} links={hubSourceLinks(city)} />
    </GuideShell>
  );
}
