import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Contact from "@/pages/Contact";
import ForArchitects from "@/pages/ForArchitects";
import Footer from "@/components/site/Footer";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }) }) },
}));

vi.mock("@/hooks/useHomeContent", async () => {
  const { HOME_DEFAULTS } = await import("@/lib/homeContent");
  return { useHomeContent: () => HOME_DEFAULTS };
});

vi.mock("@/hooks/useForArchitects", async () => {
  const { FOR_ARCHITECTS_DEFAULTS: defaults } = await import("@/lib/forArchitects");
  return { useForArchitects: () => defaults };
});

function renderAt(path: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/contact" element={<Contact />} />
          <Route path="/for-architects" element={<ForArchitects />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

describe("contact page", () => {
  it("shows the form and opens project fields for a submission", async () => {
    const user = userEvent.setup();
    renderAt("/contact?reason=submit");
    expect(screen.getByRole("heading", { name: "Write to us" })).toBeInTheDocument();
    expect(screen.getByLabelText("Project name")).toBeInTheDocument();
    expect(screen.getByLabelText("City")).toBeInTheDocument();
    expect(screen.getByText(/hold the rights to share these images/)).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("Reason"), "other");
    expect(screen.queryByLabelText("Project name")).not.toBeInTheDocument();
  });

  it("links to contact from the footer and For Architects", () => {
    render(
      <HelmetProvider>
        <MemoryRouter>
          <Footer />
        </MemoryRouter>
      </HelmetProvider>,
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: "Submit a project" })).toHaveAttribute("href", "/contact?reason=submit");

    renderAt("/for-architects");
    const contactLinks = screen.getAllByRole("link", { name: "Contact" });
    expect(contactLinks.some((link) => link.getAttribute("href") === "/contact")).toBe(true);
    expect(screen.getAllByRole("link", { name: "Submit a project" }).some((link) => link.getAttribute("href") === "/contact?reason=submit")).toBe(true);
  });
});
