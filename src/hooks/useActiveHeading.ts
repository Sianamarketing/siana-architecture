import { useEffect, useState } from "react";

/**
 * Matches the heading scroll-margin (`scroll-mt-28`, 7rem). A heading that
 * has settled under the 76px site header sits on this line, so it counts as
 * the section in view.
 */
export const ARTICLE_HEADING_OFFSET = 112;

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
      const line = ARTICLE_HEADING_OFFSET + 24;
      let current = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = id;
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    pick();
    const observer = new IntersectionObserver(pick, {
      rootMargin: `-${ARTICLE_HEADING_OFFSET}px 0px -50% 0px`,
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
