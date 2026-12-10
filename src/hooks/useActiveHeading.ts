import { useEffect, useState } from "react";
import { pickActiveHeading } from "@/lib/articleToc.mjs";

/**
 * Just below the 76px site header. Headings use `scroll-mt-24` (96px), so a
 * heading that has settled under the header is already past this line.
 */
export const ARTICLE_HEADING_LINE = 112;

function prefersReducedMotion() {
  return typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Smooth-scroll to a heading and keep the URL in sync. */
export function scrollToArticleHeading(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el.tabIndex < 0) el.tabIndex = -1;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
  const next = `#${id}`;
  if (window.location.hash !== next) {
    window.history.pushState(null, "", `${window.location.pathname}${window.location.search}${next}`);
  }
}

/**
 * The section whose heading has crossed the line under the site header.
 * IntersectionObserver wakes the check when a heading enters or leaves that
 * band. A scroll listener covers a fast scroll that skips the band.
 */
export function useActiveHeading(ids: string[]) {
  const key = ids.join("\n");
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const list = key ? key.split("\n") : [];
    if (!list.length) {
      setActiveId("");
      return;
    }
    const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    setActiveId(list.includes(hash) ? hash : list[0]);

    const nodes = list
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const pick = () => {
      const current = pickActiveHeading(list, (id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top : null;
      }, ARTICLE_HEADING_LINE);
      setActiveId((prev) => (prev === current ? prev : current));
    };

    pick();
    const observer = new IntersectionObserver(pick, {
      rootMargin: `-${ARTICLE_HEADING_LINE}px 0px -40% 0px`,
      threshold: [0, 1],
    });
    nodes.forEach((node) => observer.observe(node));

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(pick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [key]);

  return [activeId, setActiveId] as const;
}
