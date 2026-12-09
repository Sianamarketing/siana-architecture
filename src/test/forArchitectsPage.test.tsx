import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import ForArchitects from "@/pages/ForArchitects";
import ForArchitectsTools from "@/pages/ForArchitectsTools";
import ForArchitectsGuide from "@/pages/ForArchitectsGuide";
import ForArchitectsService from "@/pages/ForArchitectsService";
import { FOR_ARCHITECTS_DEFAULTS } from "@/lib/forArchitects";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }) }) },
}));

vi.mock("@/hooks/useHomeContent", async () => {
  const { HOME_DEFAULTS } = await import("@/lib/homeContent");
  return { useHomeContent: () => HOME_DEFAULTS };
});

vi.mock("@/hooks/useForArchitects", async () => {
  const { FOR_ARCHITECTS_DEFAULTS: defaults } = await import("@/lib/forArchitects");
  return {
    useForArchitects: () => ({
      ...defaults,
      tools: defaults.tools.map((tool, index) => (index === 0 ? { ...tool, badge: "sponsored" as const } : tool)),
    }),
  };
});

function LegacyRedirect() {
  const [params] = useSearchParams();
  const category = params.get("category");
  if (category === "tools") return <Navigate to="/for-architects/tools" replace />;
  if (category === "marketing-agency") return <Navigate to="/for-architects/get-your-work-seen" replace />;
  return <Navigate to="/d/" replace />;
}

function renderAt(path: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/for-architects" element={<ForArchitects />} />
          <Route path="/for-architects/tools" element={<ForArchitectsTools />} />
          <Route path="/for-architects/skills/:slug" element={<ForArchitectsGuide />} />
          <Route path="/for-architects/get-your-work-seen" element={<ForArchitectsService />} />
          <Route path="/d/tools" element={<Navigate to="/for-architects/tools" replace />} />
          <Route path="/d/marketing-agency" element={<Navigate to="/for-architects/get-your-work-seen" replace />} />
          <Route path="/directory" element={<LegacyRedirect />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

describe("for architects pages", () => {
  it("opens the shelf with three parts and labels the studio service", () => {
    renderAt("/for-architects");
    expect(screen.getByRole("heading", { name: "For architects" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tools" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Resources" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Get your work seen" })).toBeInTheDocument();
    expect(screen.getAllByText("Siana's own service").length).toBeGreaterThan(0);
    const footerTools = screen.getAllByRole("link", { name: "Tools" }).find((link) => link.getAttribute("href") === "/for-architects/tools");
    expect(footerTools).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Marketing Agency" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Product manufacturers" })?.getAttribute("href")).toBe("/d/product-manufacturers");
  });

  it("shows a verified price, a price source, and a sponsored label when one is set", () => {
    renderAt("/for-architects/tools");
    expect(screen.getByRole("heading", { name: "Autodesk Revit" })).toBeInTheDocument();
    expect(screen.getByText(/US\$3,005 a year/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Price source for Autodesk Revit, external" })).toHaveAttribute("href", FOR_ARCHITECTS_DEFAULTS.tools[0].sourceUrl);
    expect(screen.getByText("Sponsored")).toBeInTheDocument();
    expect(screen.getByText(/Nothing here is a paid placement/)).toBeInTheDocument();
  });

  it("keeps the old tools address and the marketing address working", async () => {
    const tools = renderAt("/d/tools");
    expect(await screen.findByRole("heading", { name: "Tools" })).toBeInTheDocument();
    tools.unmount();
    renderAt("/directory?category=marketing-agency");
    expect(await screen.findByRole("heading", { name: "Get your work seen" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Visit Siana Marketing, external" })).toHaveAttribute("href", "https://www.sianamarketing.com/");
  });

  it("prints the image rights guide in the page", () => {
    renderAt("/for-architects/skills/image-rights");
    expect(screen.getByRole("heading", { name: "How to brief a photographer and handle image rights" })).toBeInTheDocument();
    expect(screen.getByText(/Ask for written permission that names the use/)).toBeInTheDocument();
    expect(screen.getByText(/Public is not permission/)).toBeInTheDocument();
  });
});
