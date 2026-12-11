import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { COVER_ALT, DATASET_CSV_PATH, META_TITLE, OG_IMAGE_URL } from "@/lib/landscapeSalaryReport.mjs";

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

describe("landscape architect salary practice article", () => {
  it("renders the report, its contents, the state table, and the chart cover", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/practice/landscape-architect-salary-by-state"]}>
          <Routes>
            <Route path="/practice/:slug" element={<JournalArticle />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>,
    );
    expect(await screen.findByRole("heading", { level: 1, name: "Landscape Architect Salary by State: 2026 Report" })).toBeInTheDocument();
    expect(screen.getAllByText("News").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Key Findings" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Sources" }).length).toBeGreaterThan(0);
    expect(screen.queryByRole("link", { name: "What is the average landscape architect salary in the US?" })).not.toBeInTheDocument();
    const table = document.querySelector("[data-report='landscape-architect-salary-by-state'] table");
    expect(table?.textContent).toContain("Alabama");
    expect(table?.textContent).toContain("$101,220");
    expect(screen.getByRole("link", { name: "Download the full dataset (CSV)" })).toHaveAttribute("href", DATASET_CSV_PATH);
    const jsonld = document.querySelector('script[type="application/ld+json"]');
    expect(jsonld?.textContent).toContain(META_TITLE);
    expect(jsonld?.textContent).toContain("Dataset");
    expect(jsonld?.textContent).toContain(OG_IMAGE_URL);
    expect(jsonld?.textContent).toContain("https://www.sianaarchitecture.com/data/landscape-architect-salary-by-state.csv");
    const cover = screen.getByRole("img", { name: COVER_ALT });
    expect(cover).toHaveAttribute("src", "/practice/landscape-architect-salary-by-state/cover-1600x900.webp");
    expect(cover.className).toContain("object-contain");
    expect(cover.parentElement?.className).toContain("aspect-[16/9]");
    await waitFor(() => {
      expect(document.title).toBe(META_TITLE);
      expect(document.querySelector('meta[property="og:image"]')?.getAttribute("content")).toBe(OG_IMAGE_URL);
      expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute("content")).toBe(OG_IMAGE_URL);
    });
  });
});
