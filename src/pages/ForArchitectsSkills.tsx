import { Link } from "react-router-dom";
import ForArchitectsShell from "@/components/site/ForArchitectsShell";
import { useForArchitects } from "@/hooks/useForArchitects";

export default function ForArchitectsSkills() {
  const { guides } = useForArchitects();
  return (
    <ForArchitectsShell
      title="Skills for architects - Siana Architecture"
      description="Short guides on writing a project description, preparing work for publication, and handling image rights."
      canonical="https://sianaarchitecture.com/for-architects/skills"
      crumb="Skills"
    >
      <ul className="mt-10 border-b border-ink/15">
        {guides.map((guide) => (
          <li key={guide.slug} className="border-t border-ink/15 py-7">
            <h2 className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.5rem, 2.4vw, 1.9rem)", lineHeight: 1.2 }}>
              <Link to={`/for-architects/skills/${guide.slug}`} className="hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]">
                {guide.title}
              </Link>
            </h2>
            <p className="mt-3 max-w-2xl font-body text-ink-soft text-[16px] leading-relaxed">{guide.description}</p>
          </li>
        ))}
      </ul>
    </ForArchitectsShell>
  );
}
