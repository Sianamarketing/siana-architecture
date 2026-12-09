import ForArchitectsShell, { ExternalLink } from "@/components/site/ForArchitectsShell";
import { useForArchitects } from "@/hooks/useForArchitects";
import { RESOURCE_KIND_LABELS } from "@/lib/forArchitects";

export default function ForArchitectsResources() {
  const { resources } = useForArchitects();
  return (
    <ForArchitectsShell
      title="Resources for architects - Siana Architecture"
      description="A short list of recurring competitions, grants, awards, and a project template, each with its official link."
      canonical="https://sianaarchitecture.com/for-architects/resources"
      crumb="Resources"
    >
      <p className="mt-8 max-w-2xl font-body text-ink-soft text-[15px] leading-relaxed">
        Deadlines and prize amounts are copied from the organisation's own page, and they belong to the cycle named in the note. Check that page before you apply.
      </p>
      <ul className="mt-6 border-b border-ink/15">
        {resources.map((resource) => (
          <li key={resource.slug} id={resource.slug} className="border-t border-ink/15 py-7 scroll-mt-28">
            <article>
              <p className="font-mono uppercase text-warm-gray" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
                {RESOURCE_KIND_LABELS[resource.kind]}
              </p>
              <h2 className="mt-2 text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.5rem, 2.4vw, 1.9rem)", lineHeight: 1.15 }}>
                {resource.name}
              </h2>
              {resource.summary && (
                <p className="mt-3 max-w-2xl font-body text-ink text-[16px] leading-relaxed">{resource.summary}</p>
              )}
              <p className="mt-4">
                <ExternalLink href={resource.url} label={`Official site for ${resource.name}, external`}>
                  Official site
                </ExternalLink>
              </p>
            </article>
          </li>
        ))}
      </ul>
    </ForArchitectsShell>
  );
}
