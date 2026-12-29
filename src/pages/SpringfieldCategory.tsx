import { Link, useParams } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import { EditorialFirmCards, EditorialMethodology } from "@/components/site/EditorialGuide";
import { CategoryCards, CategoryFirmList, GuideShell, GuideSources } from "@/components/site/SpringfieldGuide";
import {
  categoryIsEditorial,
  categoryIsIndexable,
  categoryRows,
  categorySourceLinks,
  cityCategory,
  cityGuideBySlug,
} from "@/data/architectCities";

const SITE = "https://sianaarchitecture.com";

export default function SpringfieldCategory() {
  const { city: citySlug, category: categoryId } = useParams();
  const city = cityGuideBySlug(citySlug);
  const category = city ? cityCategory(city, categoryId) : undefined;
  if (!city || !category) return <NotFound />;

  const rows = categoryRows(city, category);
  const editorial = categoryIsEditorial(city, category);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Directory", item: `${SITE}/d/` },
          { "@type": "ListItem", position: 2, name: "Architects", item: `${SITE}/d/architects` },
          { "@type": "ListItem", position: 3, name: city.label, item: `${SITE}${city.path}` },
          { "@type": "ListItem", position: 4, name: category.crumb, item: `${SITE}${category.path}` },
        ],
      },
      {
        "@type": "ItemList",
        name: category.title,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: rows.length,
        itemListElement: rows.map(({ firm }, index) => ({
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
      title={category.title}
      summary={category.summary}
      path={category.path}
      edition={city.edition}
      crumbs={[
        { label: "Directory", to: "/d/" },
        { label: "Architects", to: "/d/architects" },
        { label: city.label, to: city.path },
        { label: category.crumb },
      ]}
      jsonLd={jsonLd}
      robots={categoryIsIndexable(category) ? undefined : "noindex, follow"}
      wide={editorial}
    >
      <p className="mt-6">
        <Link to={city.path} className="font-body text-ink text-[15px] underline underline-offset-4">Back to {city.label}</Link>
      </p>
      {editorial ? (
        <>
          <EditorialMethodology intro={category.intro} methodology={category.methodology} />
          <EditorialFirmCards city={city} category={category} />
        </>
      ) : (
        <CategoryFirmList rows={rows} label={category.title} />
      )}
      <CategoryCards city={city} currentPath={category.path} className="mt-14" />
      <GuideSources note={city.sourcesNote} links={categorySourceLinks(city, category)} />
    </GuideShell>
  );
}
