import { Navigate, useLocation } from "react-router-dom";
import { CategoryCards, GuideShell, GuideSources, Shortlist } from "@/components/site/SpringfieldGuide";
import {
  HASH_REDIRECTS,
  HUB_SOURCES_NOTE,
  SPRINGFIELD_FIRMS,
  SPRINGFIELD_PLACE,
  hubSourceLinks,
} from "@/data/architectPlaces";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Directory", item: "https://sianaarchitecture.com/d/" },
        { "@type": "ListItem", position: 2, name: "Architects", item: "https://sianaarchitecture.com/d/architects" },
        { "@type": "ListItem", position: 3, name: "Springfield, Missouri", item: `https://sianaarchitecture.com${SPRINGFIELD_PLACE.path}` },
      ],
    },
    {
      "@type": "ItemList",
      name: SPRINGFIELD_PLACE.title,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: SPRINGFIELD_FIRMS.length,
      itemListElement: SPRINGFIELD_FIRMS.map((firm, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Organization",
          name: firm.name,
          url: `https://sianaarchitecture.com/d/architects/${firm.slug}`,
          sameAs: firm.website,
        },
      })),
    },
  ],
};

export default function ArchitectPlace() {
  const { hash } = useLocation();
  const redirect = HASH_REDIRECTS[hash.replace(/^#/, "")];
  if (redirect) return <Navigate to={redirect} replace />;

  return (
    <GuideShell
      title={SPRINGFIELD_PLACE.title}
      summary={SPRINGFIELD_PLACE.summary}
      path={SPRINGFIELD_PLACE.path}
      crumbs={[
        { label: "Directory", to: "/d/" },
        { label: "Architects", to: "/d/architects" },
        { label: "Springfield, Missouri" },
      ]}
      jsonLd={jsonLd}
    >
      <Shortlist firms={SPRINGFIELD_FIRMS} />
      <CategoryCards currentPath={SPRINGFIELD_PLACE.path} />
      <GuideSources note={HUB_SOURCES_NOTE} links={hubSourceLinks()} />
    </GuideShell>
  );
}
