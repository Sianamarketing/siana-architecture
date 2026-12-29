import { Link, useParams } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import { CategoryCards, CategoryFirmList, GuideShell, GuideSources } from "@/components/site/SpringfieldGuide";
import {
  SPRINGFIELD_PLACE,
  categoryById,
  categoryFirms,
  categoryIsIndexable,
  categorySourceLinks,
  categorySourcesNote,
} from "@/data/architectPlaces";

const SITE = "https://sianaarchitecture.com";

export default function SpringfieldCategory() {
  const { category: categoryId } = useParams();
  const category = categoryById(categoryId);
  if (!category) return <NotFound />;

  const rows = categoryFirms(category);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Directory", item: `${SITE}/d/` },
          { "@type": "ListItem", position: 2, name: "Architects", item: `${SITE}/d/architects` },
          { "@type": "ListItem", position: 3, name: "Springfield, Missouri", item: `${SITE}${SPRINGFIELD_PLACE.path}` },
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
      crumbs={[
        { label: "Directory", to: "/d/" },
        { label: "Architects", to: "/d/architects" },
        { label: "Springfield, Missouri", to: SPRINGFIELD_PLACE.path },
        { label: category.crumb },
      ]}
      jsonLd={jsonLd}
      robots={categoryIsIndexable(category) ? undefined : "noindex, follow"}
    >
      <p className="mt-6">
        <Link to={SPRINGFIELD_PLACE.path} className="font-body text-ink text-[15px] underline underline-offset-4">Back to Springfield, Missouri</Link>
      </p>
      <CategoryFirmList rows={rows} label={category.title} />
      <CategoryCards currentPath={category.path} className="mt-14" />
      <GuideSources note={categorySourcesNote(category)} links={categorySourceLinks(category)} />
    </GuideShell>
  );
}
