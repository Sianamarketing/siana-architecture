import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ArticleTocDrawer, ArticleTocRail } from "@/components/site/ArticleToc";
import type { ArticleHeading } from "@/lib/articleToc";

vi.mock("@/integrations/supabase/client", () => {
  const query = {
    select: () => query,
    eq: () => query,
    in: () => query,
    neq: () => query,
    order: () => query,
    limit: () => query,
    maybeSingle: async () => ({ data: null, error: null }),
  };
  return { supabase: { from: () => query } };
});

import JournalArticle from "@/pages/JournalArticle";

const headings: ArticleHeading[] = [
  { id: "one", text: "First section", level: 2 },
  { id: "two", text: "Second section", level: 2 },
  { id: "three", text: "Third section", level: 2 },
];

describe("article contents", () => {
  it("exposes a labelled nav and marks the section in view", () => {
    render(
      <ArticleTocRail headings={headings} activeId="two" onSelect={() => {}} />,
    );
    const nav = screen.getByRole("navigation", { name: "Contents" });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Second section" })).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("link", { name: "First section" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "Third section" })).toHaveAttribute("href", "#three");
  });

  it("opens a compact contents block and follows a heading", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<ArticleTocDrawer headings={headings} activeId="one" onSelect={onSelect} />);
    const drawer = document.getElementById("article-contents") as HTMLDetailsElement;
    expect(drawer.open).toBe(false);
    await user.click(screen.getByText("Contents"));
    expect(drawer.open).toBe(true);
    await user.click(screen.getByRole("link", { name: "First section" }));
    expect(onSelect).toHaveBeenCalledWith("one");
  });
});

describe("practice article page", () => {
  it("builds a contents list for the salary report and keeps the map placeholder", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/practice/architect-salary-by-state"]}>
          <Routes>
            <Route path="/practice/:slug" element={<JournalArticle />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>,
    );
    expect(await screen.findByRole("heading", { level: 1, name: /Architect Salary by State/i })).toBeInTheDocument();
    const navs = screen.getAllByRole("navigation", { name: "Contents" });
    expect(navs.length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole("link", { name: "Sources" }).length).toBeGreaterThan(0);
    expect(document.querySelector("[data-report='architect-salary-by-state']")).toBeTruthy();
    expect(document.getElementById("architect-salary-by-state-2026")).toBeTruthy();
    expect(document.getElementById("architect-salary-table")).toBeTruthy();
    expect(screen.queryByRole("link", { name: "The architect salary by state, 2026" })).not.toBeInTheDocument();
    const labels = screen.getAllByRole("link", { name: "Architect salary by state, 2026" });
    expect(labels.length).toBeGreaterThan(0);
  });
});
