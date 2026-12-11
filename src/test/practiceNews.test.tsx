import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { COVER_ALT, COVER_IMAGE_PATH } from "@/lib/arePassRatesReport.mjs";
import { practiceCategoryRedirect } from "@/lib/practiceNews";

const posts = [
  { id: "1", slug: "are-pass-rates-by-school", title: "ARE Pass Rates by School: 2026 Report", excerpt: "Rates.", category: "News", author: "Siana Architecture", hero_image_url: COVER_IMAGE_PATH, published_at: "2026-12-10" },
  { id: "2", slug: "architect-salary-by-state", title: "Architect Salary by State: 2026 Report", excerpt: "Pay.", category: "News", author: "Siana Architecture", hero_image_url: null, published_at: "2026-12-09" },
  { id: "3", slug: "on-the-patience-of-stone", title: "On the Patience of Stone", excerpt: "Stone.", category: "Essay", author: "Siana", hero_image_url: null, published_at: "2026-04-28" },
  { id: "4", slug: "the-slow-return-of-the-courtyard", title: "The Slow Return of the Courtyard", excerpt: "Courtyard.", category: "Reportage", author: "Siana", hero_image_url: null, published_at: "2026-01-30" },
];

vi.mock("@/integrations/supabase/client", () => {
  const query = {
    select: () => query,
    eq: () => query,
    order: async () => ({ data: posts, error: null }),
  };
  return { supabase: { from: () => query } };
});

import Footer from "@/components/site/Footer";
import Resources from "@/pages/Resources";

function renderPractice(path: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/practice" element={<Resources />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

describe("practice category filter", () => {
  it("keeps reportage as an alias and drops the other category tabs", () => {
    expect(practiceCategoryRedirect("reportage")).toBe("news");
    expect(practiceCategoryRedirect("essay")).toBe("clear");
    expect(practiceCategoryRedirect("news")).toBeNull();
    expect(practiceCategoryRedirect(null)).toBeNull();
  });

  it("shows every published post under All, and only News under News", async () => {
    const user = userEvent.setup();
    renderPractice("/practice");
    expect(await screen.findByRole("heading", { name: "All" })).toBeInTheDocument();
    const tabs = screen.getByRole("navigation", { name: "Practice categories" }).querySelectorAll("button");
    expect([...tabs].map((tab) => tab.textContent)).toEqual(["All", "News"]);
    expect(screen.getByRole("link", { name: /ARE Pass Rates by School/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /(?<!Landscape )Architect Salary by State/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Landscape Architect Salary by State/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /On the Patience of Stone/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /The Slow Return of the Courtyard/ })).toBeInTheDocument();
    const cover = screen.getByRole("img", { name: COVER_ALT });
    expect(cover).toHaveAttribute("src", COVER_IMAGE_PATH);
    expect(cover.className).toContain("object-contain");
    expect(cover.parentElement?.className).toContain("aspect-[16/9]");
    expect(screen.getByRole("link", { name: /The Slow Return of the Courtyard/ }).querySelector("img")).toBeNull();
    expect(screen.getByRole("link", { name: /(?<!Landscape )Architect Salary by State/ }).querySelector("img")).toBeNull();

    await user.click(screen.getByRole("button", { name: "News" }));
    expect(await screen.findByRole("heading", { name: "News" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /ARE Pass Rates by School/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /(?<!Landscape )Architect Salary by State/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Landscape Architect Salary by State/ })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /On the Patience of Stone/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /The Slow Return of the Courtyard/ })).not.toBeInTheDocument();
  });

  it("opens the old reportage address on News", async () => {
    renderPractice("/practice?category=reportage");
    expect(await screen.findByRole("heading", { name: "News" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /On the Patience of Stone/ })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /(?<!Landscape )Architect Salary by State/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Landscape Architect Salary by State/ })).toBeInTheDocument();
  });

  it("points the footer News link at the news filter", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "News" })).toHaveAttribute("href", "/practice?category=news");
  });
});
