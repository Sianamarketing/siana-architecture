import { useMemo, useState } from "react";
import ForArchitectsShell, { ExternalLink } from "@/components/site/ForArchitectsShell";
import { useForArchitects } from "@/hooks/useForArchitects";
import { badgeLabel, formatChecked, type ArchitectTool } from "@/lib/forArchitects";

export default function ForArchitectsTools() {
  const { tools, checked } = useForArchitects();
  const [category, setCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(tools.map((tool) => tool.category).filter(Boolean)))],
    [tools],
  );
  const visible = category === "All" ? tools : tools.filter((tool) => tool.category === category);
  const checkedLabel = formatChecked(checked);

  return (
    <ForArchitectsShell
      title="Tools for architects - Siana Architecture"
      description="Software, plugins, and AI tools architects use, with a short take and a price read from the publisher."
      canonical="https://sianaarchitecture.com/for-architects/tools"
      crumb="Tools"
    >
      <p className="mt-8 max-w-2xl font-body text-ink-soft text-[15px] leading-relaxed">
        Prices are United States list prices where the publisher shows them, before tax, unless the note says otherwise.
        {checkedLabel ? ` They were read on ${checkedLabel}.` : ""} They change, and a local checkout can differ. Nothing here is a paid placement. A Featured or Sponsored label is shown only when an entry is marked that way.
      </p>

      <div className="mt-6 -mx-6 px-6 overflow-x-auto" role="group" aria-label="Filter by category">
        <div className="flex gap-2 min-w-max">
          {categories.map((item) => {
            const selected = item === category;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => setCategory(item)}
                className={`h-11 px-4 font-mono uppercase border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))] ${
                  selected ? "border-ink bg-paper text-ink" : "border-transparent text-ink-soft hover:text-ink"
                }`}
                style={{ fontSize: 12, letterSpacing: "0.12em" }}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-4 border-b border-ink/15">
        {visible.map((tool) => (
          <li key={tool.slug} id={tool.slug} className="border-t border-ink/15 py-7 scroll-mt-28">
            <ToolRow tool={tool} />
          </li>
        ))}
      </ul>
      {visible.length === 0 && (
        <p className="mt-8 font-body text-ink-soft">No tools in that category yet.</p>
      )}
    </ForArchitectsShell>
  );
}

function ToolRow({ tool }: { tool: ArchitectTool }) {
  const label = badgeLabel(tool.badge);
  const read = formatChecked(tool.checked);
  return (
    <article>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <p className="font-mono uppercase text-warm-gray" style={{ fontSize: 12, letterSpacing: "0.14em" }}>{tool.category}</p>
        {label && (
          <p className="font-mono uppercase text-accent-terra border border-accent-terra/40 px-2 py-0.5" style={{ fontSize: 11, letterSpacing: "0.14em" }}>
            {label}
          </p>
        )}
      </div>
      <h2 className="mt-2 text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.5rem, 2.4vw, 1.9rem)", lineHeight: 1.15 }}>
        {tool.name}
      </h2>
      {tool.summary && (
        <p className="mt-3 max-w-2xl font-body text-ink text-[16px] leading-relaxed">{tool.summary}</p>
      )}
      <p className="mt-4 max-w-2xl font-body text-ink-soft text-[15px] leading-relaxed">
        <span className="font-mono uppercase text-warm-gray mr-2" style={{ fontSize: 11, letterSpacing: "0.12em" }}>Price</span>
        {tool.pricing || "See pricing"}
      </p>
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        <ExternalLink href={tool.url} label={`Official site for ${tool.name}, external`}>
          Official site
        </ExternalLink>
        {tool.sourceUrl && tool.sourceUrl !== tool.url && (
          <ExternalLink href={tool.sourceUrl} label={`Price source for ${tool.name}, external`}>
            Price source
          </ExternalLink>
        )}
      </p>
      {read && (
        <p className="mt-3 font-mono uppercase text-warm-gray" style={{ fontSize: 11, letterSpacing: "0.12em" }}>
          Price read {read}
        </p>
      )}
    </article>
  );
}
