import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ArticleHeading } from "@/lib/articleToc";

type Props = {
  headings: ArticleHeading[];
  activeId: string;
  onSelect: (id: string) => void;
};

function TocLinks({ headings, activeId, onSelect }: Props) {
  return (
    <ol className="border-l border-ink/15">
      {headings.map((heading) => {
        const current = heading.id === activeId;
        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              aria-current={current ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                onSelect(heading.id);
              }}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pr-2 leading-snug transition-colors",
                heading.level === 3
                  ? "pl-6 font-display text-[14px]"
                  : "pl-3 font-display text-[15.5px]",
                current
                  ? "border-terracotta text-ink"
                  : "border-transparent text-ink-soft hover:text-ink",
              )}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

function ContentsLabel() {
  return (
    <p
      aria-hidden="true"
      className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-terra"
    >
      Contents
    </p>
  );
}

/** Desktop rail. Stays under the site header and scrolls on its own when the list is long. */
export function ArticleTocRail({ headings, activeId, onSelect }: Props) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const link = nav.querySelector<HTMLElement>('[aria-current="location"]');
    if (!link) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    if (linkRect.top < navRect.top) nav.scrollTop -= navRect.top - linkRect.top;
    else if (linkRect.bottom > navRect.bottom) nav.scrollTop += linkRect.bottom - navRect.bottom;
  }, [activeId]);

  return (
    <nav
      ref={navRef}
      aria-label="Contents"
      className="sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto overscroll-contain pr-1"
    >
      <ContentsLabel />
      <TocLinks headings={headings} activeId={activeId} onSelect={onSelect} />
    </nav>
  );
}

/** Compact contents above the article on viewports that have no side column. */
export function ArticleTocDrawer({ headings, activeId, onSelect }: Props) {
  return (
    <details id="article-contents" className="group mb-8 border-y border-ink/15 xl:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
        <span>Contents</span>
        <ChevronDown className="h-4 w-4 text-ink-soft transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
      </summary>
      <nav aria-label="Contents" className="pb-4">
        <TocLinks headings={headings} activeId={activeId} onSelect={onSelect} />
      </nav>
    </details>
  );
}
