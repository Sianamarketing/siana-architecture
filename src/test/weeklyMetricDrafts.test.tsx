import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { DRAFT_METRIC_SLUGS } from "@/lib/weeklyMetricReports.mjs";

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

describe("draft metric pieces stay off the article route", () => {
  it("does not render a draft from the local report fallback", async () => {
    for (const slug of DRAFT_METRIC_SLUGS) {
      const view = render(
        <HelmetProvider>
          <MemoryRouter initialEntries={[`/practice/${slug}`]}>
            <Routes>
              <Route path="/practice/:slug" element={<JournalArticle />} />
            </Routes>
          </MemoryRouter>
        </HelmetProvider>,
      );
      expect(await screen.findByRole("heading", { level: 1, name: "Article not found" })).toBeInTheDocument();
      expect(screen.queryByRole("link", { name: "Download the full dataset (CSV)" })).not.toBeInTheDocument();
      view.unmount();
    }
  });
});
