import { Link, useParams } from "react-router-dom";
import ForArchitectsShell from "@/components/site/ForArchitectsShell";
import NotFound from "@/pages/NotFound";
import { useForArchitects } from "@/hooks/useForArchitects";
import { guideBySlug } from "@/lib/forArchitects";

export default function ForArchitectsGuide() {
  const { slug = "" } = useParams();
  const { guides } = useForArchitects();
  const guide = guideBySlug(slug, guides);
  if (!guide) return <NotFound />;

  return (
    <ForArchitectsShell
      title={`${guide.title} - Siana Architecture`}
      description={guide.description}
      canonical={`https://sianaarchitecture.com/for-architects/skills/${guide.slug}`}
      crumb={guide.title}
      parent={{ to: "/for-architects/skills", label: "Skills" }}
      heading={guide.title}
    >
      <article className="mt-10 max-w-[680px]">
        <div className="space-y-6">
          {guide.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="font-body text-ink text-[17px] leading-[1.75]">
              {paragraph}
            </p>
          ))}
        </div>
        <p className="mt-10">
          <Link to="/for-architects/skills" className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
            All guides
          </Link>
        </p>
      </article>
    </ForArchitectsShell>
  );
}
