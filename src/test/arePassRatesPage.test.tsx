import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { COVER_ALT, META_TITLE, OG_IMAGE_URL } from "@/lib/arePassRatesReport.mjs";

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

describe("ARE practice article", () => {
  it("renders the report, its contents, and the crawlable school table", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/practice/are-pass-rates-by-school"]}>
          <Routes>
            <Route path="/practice/:slug" element={<JournalArticle />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>,
    );
    expect(await screen.findByRole("heading", { level: 1, name: "ARE Pass Rates by School: 2026 Report" })).toBeInTheDocument();
    expect(screen.getAllByText("News").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Key findings" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Sources" }).length).toBeGreaterThan(0);
    expect(screen.queryByRole("link", { name: "What is the average ARE pass rate?" })).not.toBeInTheDocument();
    const table = document.querySelector("[data-report='are-pass-rates-by-school'] table");
    expect(table?.textContent).toContain("University of Waterloo");
    expect(table?.textContent).toContain("91.7%");
    const jsonld = document.querySelector('script[type="application/ld+json"]');
    expect(jsonld?.textContent).toContain(META_TITLE);
    expect(jsonld?.textContent).toContain("Dataset");
    expect(jsonld?.textContent).toContain(OG_IMAGE_URL);
    const cover = screen.getByRole("img", { name: COVER_ALT });
    expect(cover).toHaveAttribute("src", "/practice/are-pass-rates-by-school/cover-1600x900.webp");
    expect(cover.className).toContain("object-contain");
    expect(cover.parentElement?.className).toContain("aspect-[16/9]");
    await waitFor(() => {
      expect(document.title).toBe(META_TITLE);
      expect(document.querySelector('meta[property="og:image"]')?.getAttribute("content")).toBe(OG_IMAGE_URL);
      expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute("content")).toBe(OG_IMAGE_URL);
    });
  });
});
