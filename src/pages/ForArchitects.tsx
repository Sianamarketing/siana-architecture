import { Link } from "react-router-dom";
import ForArchitectsShell from "@/components/site/ForArchitectsShell";
import { useForArchitects } from "@/hooks/useForArchitects";
import { RESOURCE_KIND_LABELS, SIANA_SERVICE } from "@/lib/forArchitects";

export default function ForArchitects() {
  const { tools, guides, resources } = useForArchitects();
  const previewTools = tools.slice(0, 3);
  const previewGuides = guides.slice(0, 3);
  const previewResources = resources.slice(0, 3);

  return (
    <ForArchitectsShell
      title="For Architects - Siana Architecture"
      description="Tools, practical guides, and a short list of competitions, grants, and templates for architects."
      canonical="https://sianaarchitecture.com/for-architects"
    >
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
        <section aria-labelledby="for-architects-tools">
          <h2 id="for-architects-tools" className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.6rem, 2.4vw, 2rem)", lineHeight: 1.15 }}>
            Tools
          </h2>
          <p className="mt-3 font-body text-ink-soft text-[15px] leading-relaxed">
            Software, plugins, and AI tools architects already have open. Each note says what the tool is good for, where it falls short, and the price on the publisher's site.
          </p>
          <ul className="mt-5 space-y-3">
            {previewTools.map((tool) => (
              <li key={tool.slug}>
                <Link to={`/for-architects/tools#${tool.slug}`} className="font-body text-ink text-[16px] border-b border-transparent hover:border-ink">
                  {tool.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link to="/for-architects/tools" className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
              All tools
            </Link>
          </p>
        </section>

        <section aria-labelledby="for-architects-skills">
          <h2 id="for-architects-skills" className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.6rem, 2.4vw, 2rem)", lineHeight: 1.15 }}>
            Skills
          </h2>
          <p className="mt-3 font-body text-ink-soft text-[15px] leading-relaxed">
            Short guides for the work around a project: the description, the package an editor needs, and the permission a photograph requires.
          </p>
          <ul className="mt-5 space-y-3">
            {previewGuides.map((guide) => (
              <li key={guide.slug}>
                <Link to={`/for-architects/skills/${guide.slug}`} className="font-body text-ink text-[16px] border-b border-transparent hover:border-ink">
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link to="/for-architects/skills" className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
              All guides
            </Link>
          </p>
        </section>

        <section aria-labelledby="for-architects-resources">
          <h2 id="for-architects-resources" className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.6rem, 2.4vw, 2rem)", lineHeight: 1.15 }}>
            Resources
          </h2>
          <p className="mt-3 font-body text-ink-soft text-[15px] leading-relaxed">
            A few recurring competitions, grants, and one template. Each one links to the organisation that runs it.
          </p>
          <ul className="mt-5 space-y-3">
            {previewResources.map((resource) => (
              <li key={resource.slug}>
                <Link to={`/for-architects/resources#${resource.slug}`} className="font-body text-ink text-[16px] border-b border-transparent hover:border-ink">
                  {resource.name}
                </Link>
                <span className="mt-1 block font-mono uppercase text-warm-gray" style={{ fontSize: 11, letterSpacing: "0.12em" }}>
                  {RESOURCE_KIND_LABELS[resource.kind]}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link to="/for-architects/resources" className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
              All resources
            </Link>
          </p>
        </section>
      </div>

      <aside className="mt-16 border border-ink/15 bg-paper px-5 py-6 sm:px-7" aria-labelledby="siana-service">
        <p className="font-mono uppercase text-accent-terra" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
          {SIANA_SERVICE.label}
        </p>
        <h2 id="siana-service" className="mt-3 text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.6rem, 2.4vw, 2rem)", lineHeight: 1.15 }}>
          {SIANA_SERVICE.title}
        </h2>
        <p className="mt-3 max-w-2xl font-body text-ink-soft text-[15px] leading-relaxed">
          This is Siana's own service for practices that want their work found. It sits apart from the tools and the open calls on this page.
        </p>
        <p className="mt-5">
          <Link to={SIANA_SERVICE.href} className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
            Read how it works
          </Link>
        </p>
      </aside>

      <aside className="mt-10 max-w-2xl" aria-labelledby="for-architects-contact">
        <h2 id="for-architects-contact" className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.6rem, 2.4vw, 2rem)", lineHeight: 1.15 }}>
          Contact
        </h2>
        <p className="mt-3 font-body text-ink-soft text-[15px] leading-relaxed">
          Studios can write to us about a project, a correction, or a partnership. Use the form, or send a project with photographs and drawings.
        </p>
        <p className="mt-5 flex flex-wrap gap-6">
          <Link to="/contact" className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
            Contact
          </Link>
          <Link to="/contact?reason=submit" className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
            Submit a project
          </Link>
        </p>
      </aside>
    </ForArchitectsShell>
  );
}
