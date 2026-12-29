import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import Directory from "@/pages/Directory";
import DirectoryCategory from "@/pages/DirectoryCategory";
import ArchitectProfile from "@/pages/ArchitectProfile";
import ArchitectPlace from "@/pages/ArchitectPlace";
import SpringfieldCategory from "@/pages/SpringfieldCategory";
import ArchitectSlug from "@/pages/ArchitectSlug";

function DirectoryLegacyRedirect() {
  const [params] = useSearchParams();
  const category = params.get("category");
  const known = ["architects", "interior-designers", "product-manufacturers", "designers"];
  const q = params.get("q");
  const search = q ? `?q=${encodeURIComponent(q)}` : "";
  if (category === "tools") return <Navigate to="/for-architects/tools" replace />;
  if (category === "marketing-agency") return <Navigate to="/for-architects/get-your-work-seen" replace />;
  const to = category && known.includes(category) ? `/d/${category}${search}` : `/d/${search}`;
  return <Navigate to={to} replace />;
}
vi.mock("@/hooks/useHomeContent", async () => {
  const { HOME_DEFAULTS } = await import("@/lib/homeContent");
  return { useHomeContent: () => HOME_DEFAULTS };
});

const projects = [
  { id: "1", slug: "unite-d-habitation-berlin", name: "Unité d'Habitation Berlin", architect: "Le Corbusier", updated_at: "2026-01-01", city: { name: "Berlin", slug: "berlin" } },
  { id: "2", slug: "maeusebunker", name: "Mäusebunker", architect: "Gerd Hänska, Magdalena Hänska, with Kurt Schmersow", updated_at: "2026-02-01", city: { name: "Berlin", slug: "berlin" } },
];

vi.mock("@/integrations/supabase/client", () => {
  const result = (data: unknown) => {
    const promise = Promise.resolve({ data, error: null });
    const chain = {
      select: () => chain,
      eq: () => chain,
      order: () => chain,
      limit: () => chain,
      then: promise.then.bind(promise),
    };
    return chain;
  };
  return {
    supabase: {
      from: (table: string) => {
        if (table === "projects") return result(projects);
        if (table === "posts") return result([{ id: "s", slug: "on-the-patience-of-stone", title: "On the Patience of Stone", excerpt: "Stone.", category: "Essay", hero_image_url: null, body: "word ".repeat(220) }]);
        return result([]);
      },
    },
  };
});

function renderAt(path: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/d" element={<Directory />} />
          <Route path="/d/" element={<Directory />} />
          <Route path="/d/architects/:city/:category" element={<SpringfieldCategory />} />
          <Route path="/d/architects/:city" element={<ArchitectSlug />} />
          <Route path="/d/:slug" element={<DirectoryCategory />} />
          <Route path="/directory" element={<DirectoryLegacyRedirect />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

const CATEGORIES = ["Architects", "Interior Designers", "Product manufacturers", "Designers"];

describe("directory page", () => {
  it("filters from the search form and keeps the query in the page", async () => {
    renderAt("/d/");
    expect(await screen.findByRole("heading", { name: "Find the people behind the buildings." })).toBeInTheDocument();
    expect(screen.queryByText("Le Corbusier")).not.toBeInTheDocument();
    expect(screen.queryByText("Architect credits")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "All" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Previous" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Browse by category" })).toHaveClass("sr-only");
    expect(screen.getByRole("heading", { name: "Where the research is" })).toBeInTheDocument();
    for (const name of CATEGORIES) {
      const links = screen.getAllByRole("link", { name });
      expect(links.some((link) => link.getAttribute("href")?.startsWith("/d/"))).toBe(true);
    }
    expect(screen.getAllByRole("link", { name: "Architects" }).some((link) => link.getAttribute("href") === "/d/architects")).toBe(true);
    fireEvent.change(screen.getByLabelText("Search architect credits, buildings, or cities"), { target: { value: "Mäusebunker" } });
    fireEvent.submit(screen.getByRole("search"));
    expect(screen.queryByText("Le Corbusier")).not.toBeInTheDocument();
    expect(screen.getByText("Gerd Hänska, Magdalena Hänska, with Kurt Schmersow")).toBeInTheDocument();
    expect(screen.getByLabelText("Search architect credits, buildings, or cities")).toHaveValue("Mäusebunker");
  });

  it("reads a category and query from the address and can clear the search", async () => {
    renderAt("/d/architects?q=Corbusier");
    expect(await screen.findByRole("heading", { name: "Architects" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to Directory" })).toHaveAttribute("href", "/d/");
    expect(await screen.findByText("Le Corbusier")).toBeInTheDocument();
    expect(screen.queryByText(/best for/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("columnheader", { name: "Score" })).not.toBeInTheDocument();
    expect(screen.queryByText("Gerd Hänska, Magdalena Hänska, with Kurt Schmersow")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(await screen.findByText("Gerd Hänska, Magdalena Hänska, with Kurt Schmersow")).toBeInTheDocument();
  });

  it("shows an empty category without inventing listings", async () => {
    renderAt("/d/interior-designers");
    expect(await screen.findByRole("heading", { name: "Interior Designers" })).toBeInTheDocument();
    expect(screen.getByText("No listings yet.")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Credits on published buildings" })).not.toBeInTheDocument();
    expect(screen.queryByText("Le Corbusier")).not.toBeInTheDocument();
  });

  it("sends an old category address to the new page and keeps the query", async () => {
    renderAt("/directory?category=architects&q=Corbusier");
    expect(await screen.findByRole("heading", { name: "Architects" })).toBeInTheDocument();
    expect(await screen.findByText("Le Corbusier")).toBeInTheDocument();
  });

  it("opens the Herzog & de Meuron profile without a score or a price", async () => {
    renderAt("/d/architects/herzog-de-meuron");
    expect(await screen.findByRole("heading", { name: "Herzog & de Meuron" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Practice website, external" })).toHaveAttribute("href", "https://www.herzogdemeuron.com/");
    expect(screen.getByRole("link", { name: "CaixaForum Madrid" })).toHaveAttribute("href", "/projects/caixaforum-madrid");
    expect(screen.getByText("2006-2016")).toBeInTheDocument();
    expect(screen.getByText(/Ai Weiwei/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Services" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "H&dM wordmark" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Jacques Herzog in 2025/ })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Pierre de Meuron seated/ })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Portfolio/ }).length).toBeGreaterThan(0);
    expect(screen.queryByText(/Ranked /)).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /pricing/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/out of 10/i)).not.toBeInTheDocument();
    expect(screen.getAllByText("Not verified").length).toBeGreaterThan(0);
    expect(screen.queryByText(/Five licensed exteriors/)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Sources" }).closest("details")).toBeInTheDocument();
  });

  it("lists Baron Design first among Springfield offices", async () => {
    const landing = renderAt("/d/architects");
    const placeLinks = await screen.findAllByRole("link", { name: /Springfield, Missouri/ });
    expect(placeLinks.some((link) => link.getAttribute("href") === "/d/architects/springfield-missouri")).toBe(true);
    expect(screen.getByRole("link", { name: /Miami, Florida/ })).toHaveAttribute("href", "/d/architects/miami-florida");
    expect(screen.getByRole("link", { name: /Chicago, Illinois/ })).toHaveAttribute("href", "/d/architects/chicago-illinois");
    expect(screen.getByRole("link", { name: /Los Angeles, California/ })).toHaveAttribute("href", "/d/architects/los-angeles-california");
    expect(screen.queryByRole("link", { name: /Sedona, Arizona/ })).not.toBeInTheDocument();
    landing.unmount();
    renderAt("/d/architects/springfield-missouri");
    expect(await screen.findByRole("heading", { name: "Best architects in Springfield, Missouri" })).toBeInTheDocument();
    const shortlist = screen.getByRole("heading", { name: "Shortlist" }).closest("section");
    expect(shortlist).toBeTruthy();
    const names = within(shortlist as HTMLElement).getAllByRole("link").map((link) => link.textContent?.replace(/\s+/g, " ").trim());
    expect(names[0]).toBe("Baron Design & Associates, LLC");
    expect(names).toContain("Arkifex Studios");
    expect(names).toHaveLength(9);
    expect(screen.queryByRole("columnheader", { name: "Project experience" })).not.toBeInTheDocument();
    expect(screen.queryByText(/page states/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/custom-house/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/unlicensed/i)).not.toBeInTheDocument();
    expect(within(shortlist as HTMLElement).getByRole("link", { name: "Baron Design & Associates, LLC" })).toHaveAttribute("href", "/d/architects/baron-design-associates");
    expect(screen.getByRole("heading", { name: "Categories" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Residential/ })).toHaveAttribute("href", "/d/architects/springfield-missouri/residential");
    expect(screen.getByRole("link", { name: /Commercial/ })).toHaveAttribute("href", "/d/architects/springfield-missouri/commercial");
    expect(screen.getByRole("link", { name: /Interior design/ })).toHaveAttribute("href", "/d/architects/springfield-missouri/interior-design");
    expect(screen.getByRole("link", { name: /Healthcare/ })).toHaveAttribute("href", "/d/architects/springfield-missouri/healthcare");
    expect(screen.getByRole("link", { name: /Education and civic/ })).toHaveAttribute("href", "/d/architects/springfield-missouri/education-civic");
    expect(screen.getByText("10 firms")).toBeInTheDocument();
    expect(screen.getByText("14 firms")).toBeInTheDocument();
    expect(screen.getByText("12 firms")).toBeInTheDocument();
    expect(screen.getByText("13 firms")).toBeInTheDocument();
    expect(screen.getByText("11 firms")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Homes and residential buildings" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Commercial and public-facing projects" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Practice types and specialist briefs" })).not.toBeInTheDocument();
    expect(screen.queryByRole("columnheader", { name: "Score" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Largest firms" })).not.toBeInTheDocument();
    expect(screen.queryByText(/placed first/i)).not.toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/\u2014/);
  });

  it("opens a Springfield category page with a breadcrumb and sibling links", async () => {
    renderAt("/d/architects/springfield-missouri/residential");
    expect(await screen.findByRole("heading", { name: "Best residential architects in Springfield, Missouri" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Springfield, Missouri" })).toHaveAttribute("href", "/d/architects/springfield-missouri");
    expect(screen.getByRole("link", { name: "Back to Springfield, Missouri" })).toHaveAttribute("href", "/d/architects/springfield-missouri");
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(screen.getByText("How this list was checked")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(10);
    expect(screen.getByRole("heading", { name: "Arkifex Studios" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Baron Design & Associates, LLC" })).toBeInTheDocument();
    expect(screen.getByText(/Baron Design & Associates, LLC completed The Preston/)).toBeInTheDocument();
    expect(screen.queryByText("Burkholder Architecture")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Commercial/ })).toHaveAttribute("href", "/d/architects/springfield-missouri/commercial");
    expect(screen.queryByRole("link", { name: /^Residential/ })).not.toBeInTheDocument();
    await waitFor(() => {
      expect(document.title).toContain("Best residential architects in Springfield, Missouri");
    });
    expect(document.querySelector('meta[name="robots"][content="noindex, follow"]')).toBeNull();
  });

  it("indexes the Springfield interior design category once it has ten firms", async () => {
    renderAt("/d/architects/springfield-missouri/interior-design");
    expect(await screen.findByRole("heading", { name: "Best interior designers in Springfield, Missouri" })).toBeInTheDocument();
    expect(screen.getAllByText(/Moxy Springfield Downtown/).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Andrea Nesbitt Designs").length).toBeGreaterThan(0);
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(10);
    await waitFor(() => {
      expect(document.querySelector('meta[name="robots"][content="noindex, follow"]')).toBeNull();
    });
  });

  it("sends an old Springfield section hash to the category page", async () => {
    renderAt("/d/architects/springfield-missouri#healthcare");
    expect(await screen.findByRole("heading", { name: "Best healthcare architects in Springfield, Missouri" })).toBeInTheDocument();
  });

  it("opens a Springfield profile with registration still not verified", async () => {
    renderAt("/d/architects/baron-design-associates");
    expect(await screen.findByRole("heading", { name: "Baron Design & Associates, LLC" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Springfield, Missouri" })).toHaveAttribute("href", "/d/architects/springfield-missouri");
    expect(screen.getAllByText("Rita Baron").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "The Preston" })[0]).toHaveAttribute("href", "https://baron-design.com/portfolio/the-preston-springfield-mo");
    expect(screen.getByText("Missouri registered architect: Janet Rothberg White, no. 003658")).toBeInTheDocument();
    expect(screen.getByText("Architect in charge")).toBeInTheDocument();
    expect(screen.getByText("Rita Baron, principal")).toBeInTheDocument();
    expect(screen.getByText("Firm certificate of authority")).toBeInTheDocument();
    expect(screen.getAllByText("Not verified").length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toMatch(/page states/i);
    expect(document.body.textContent).not.toMatch(/custom-house/);
    expect(document.body.textContent).toMatch(/2003003845-D/);
    expect(document.querySelector('a[href="https://mopro.mo.gov/license/s/license-search"]')).toBeTruthy();
    expect(screen.queryByText(/unlicensed/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Ten projects/)).not.toBeInTheDocument();
    expect(document.body.textContent).toMatch(/not a Creative Commons image/i);
    expect(screen.getByRole("heading", { name: "Sources" }).closest("details")).toBeInTheDocument();
    expect(document.querySelector('img[src="/directory-marks/baron-design-associates.png"]')).toBeTruthy();
  });

  it("names N·FORM in type when the mark file is absent", async () => {
    renderAt("/d/architects/nform-architecture");
    expect(await screen.findByRole("heading", { name: "N·FORM Architecture" })).toBeInTheDocument();
    expect(screen.getAllByText("Sac River Residence").length).toBeGreaterThan(0);
    expect(document.querySelector("img")).toBeNull();
    expect(document.body.textContent).toMatch(/An official mark is not shown/);
  });

  it("opens San Francisco healthcare as editorial cards", async () => {
    renderAt("/d/architects/san-francisco-california/healthcare");
    expect(await screen.findByRole("heading", { name: "Best healthcare architects in San Francisco, California" })).toBeInTheDocument();
    expect(screen.getByText("How this list was checked")).toBeInTheDocument();
    expect(screen.getAllByText("Boutique").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Local").length).toBeGreaterThan(0);
    expect(screen.getAllByText("National").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Fong & Chan Architects" })[0]).toHaveAttribute("href", "/d/architects/fong-chan-architects");
    expect(screen.getAllByRole("link", { name: "Studio BANAA" })[0]).toHaveAttribute("href", "/d/architects/studio-banaa");
    expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(10);
    expect(screen.getByRole("img", { name: "Homepage of Fong & Chan Architects" })).toBeInTheDocument();
    expect(screen.getByText(/Homepage of Fong & Chan Architects, screenshot Dec 2026/)).toBeInTheDocument();
    expect(screen.getAllByText("Homepage screenshot not shown").length).toBeGreaterThan(0);
    expect(screen.queryByRole("img", { name: /Zuckerberg San Francisco General Hospital/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/\u2014/);
    expect(document.body.textContent).not.toMatch(/\b(the practice|the firm|the studio)\b/i);
    await waitFor(() => {
      expect(document.title).toContain("Best healthcare architects in San Francisco, California");
    });
    expect(document.querySelector('meta[name="robots"][content="noindex, follow"]')).toBeNull();
  });

  it("opens a San Francisco healthcare profile with about, style, services, and projects", async () => {
    renderAt("/d/architects/stantec");
    expect(await screen.findByRole("heading", { name: "Stantec" })).toBeInTheDocument();
    const headings = screen.getAllByRole("heading").map((heading) => heading.textContent);
    expect(headings.indexOf("About")).toBeGreaterThan(headings.indexOf("Stantec"));
    expect(headings.indexOf("Style")).toBeGreaterThan(headings.indexOf("About"));
    expect(headings.indexOf("Services")).toBeGreaterThan(headings.indexOf("Style"));
    expect(headings.indexOf("Projects")).toBeGreaterThan(headings.indexOf("Services"));
    expect(screen.getByRole("img", { name: /UCSF Bayfront Medical Building/ })).toBeInTheDocument();
    expect(screen.getAllByText(/CC BY 4.0/).length).toBeGreaterThan(0);
    expect(screen.getByText("Architect registration: Not verified.")).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/\u2014/);
  });

  it("opens San Francisco residential as editorial cards", async () => {
    renderAt("/d/architects/san-francisco-california/residential");
    expect(await screen.findByRole("heading", { name: "Best residential architects in San Francisco, California" })).toBeInTheDocument();
    expect(screen.getByText("How this list was checked")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(10);
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/\u2014/);
    expect(document.body.textContent).not.toMatch(/\b(the practice|the firm|the studio)\b/i);
  });

  it("opens Boston, Washington, and Seattle category pages as editorial cards", async () => {
    for (const [path, heading] of [
      ["/d/architects/boston-massachusetts/healthcare", "Best healthcare architects in Boston, Massachusetts"],
      ["/d/architects/washington-dc/residential", "Best residential architects in Washington, DC"],
      ["/d/architects/seattle-washington/education-civic", "Best education and civic architects in Seattle, Washington"],
    ] as const) {
      const view = renderAt(path);
      expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
      expect(screen.getByText("How this list was checked")).toBeInTheDocument();
      expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(10);
      expect(screen.queryByRole("table")).not.toBeInTheDocument();
      view.unmount();
    }
  });

  it("opens Brooklyn, Philadelphia, Pittsburgh, and Minneapolis category pages as editorial cards", async () => {
    for (const [path, heading, minProfiles] of [
      ["/d/architects/brooklyn-new-york/healthcare", "Best healthcare architects in Brooklyn, New York", 8],
      ["/d/architects/philadelphia-pennsylvania/residential", "Best residential architects in Philadelphia, Pennsylvania", 10],
      ["/d/architects/pittsburgh-pennsylvania/commercial", "Best commercial architects in Pittsburgh, Pennsylvania", 10],
      ["/d/architects/minneapolis-minnesota/education-civic", "Best education and civic architects in Minneapolis, Minnesota", 10],
    ] as const) {
      const view = renderAt(path);
      expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
      expect(screen.getByText("How this list was checked")).toBeInTheDocument();
      expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(minProfiles);
      expect(screen.queryByRole("table")).not.toBeInTheDocument();
      expect(document.body.textContent).not.toMatch(/\u2014/);
      expect(document.body.textContent).not.toMatch(/\b(the practice|the firm|the studio)\b/i);
      view.unmount();
    }
  });

  it("opens Austin, Dallas, Houston, and San Diego category pages as editorial cards", async () => {
    for (const [path, heading, minProfiles] of [
      ["/d/architects/austin-texas/healthcare", "Best healthcare architects in Austin, Texas", 10],
      ["/d/architects/dallas-texas/residential", "Best residential architects in Dallas, Texas", 10],
      ["/d/architects/houston-texas/commercial", "Best commercial architects in Houston, Texas", 10],
      ["/d/architects/san-diego-california/education-civic", "Best education and civic architects in San Diego, California", 10],
    ] as const) {
      const view = renderAt(path);
      expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
      expect(screen.getByText("How this list was checked")).toBeInTheDocument();
      expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(minProfiles);
      expect(screen.queryByRole("table")).not.toBeInTheDocument();
      expect(document.body.textContent).not.toMatch(/\u2014/);
      expect(document.body.textContent).not.toMatch(/\b(the practice|the firm|the studio)\b/i);
      view.unmount();
    }
  });

  it("opens Portland, Phoenix, Tucson, and Palm Beach category pages as editorial cards", async () => {
    for (const [path, heading, minProfiles] of [
      ["/d/architects/portland-oregon/healthcare", "Best healthcare architects in Portland, Oregon", 10],
      ["/d/architects/phoenix-arizona/residential", "Best residential architects in Phoenix, Arizona", 10],
      ["/d/architects/tucson-arizona/commercial", "Best commercial architects in Tucson, Arizona", 10],
      ["/d/architects/palm-beach-florida/education-civic", "Best education and civic architects in Palm Beach, Florida", 10],
    ] as const) {
      const view = renderAt(path);
      expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
      expect(screen.getByText("How this list was checked")).toBeInTheDocument();
      expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(minProfiles);
      expect(screen.queryByRole("table")).not.toBeInTheDocument();
      expect(document.body.textContent).not.toMatch(/\u2014/);
      expect(document.body.textContent).not.toMatch(/\b(the practice|the firm|the studio)\b/i);
      view.unmount();
    }
  });

  it("opens New Orleans, Charleston, Savannah, and Springfield category pages as editorial cards", async () => {
    for (const [path, heading, minProfiles] of [
      ["/d/architects/new-orleans-louisiana/healthcare", "Best healthcare architects in New Orleans, Louisiana", 10],
      ["/d/architects/charleston-south-carolina/residential", "Best residential architects in Charleston, South Carolina", 10],
      ["/d/architects/savannah-georgia/healthcare", "Best healthcare architects in Savannah, Georgia", 6],
      ["/d/architects/springfield-missouri/education-civic", "Best education and civic architects in Springfield, Missouri", 10],
    ] as const) {
      const view = renderAt(path);
      expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
      expect(screen.getByText("How this list was checked")).toBeInTheDocument();
      expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(minProfiles);
      expect(screen.queryByRole("table")).not.toBeInTheDocument();
      expect(document.body.textContent).not.toMatch(/\u2014/);
      expect(document.body.textContent).not.toMatch(/\b(the practice|the firm|the studio)\b/i);
      view.unmount();
    }
  });

  it("opens New York healthcare as editorial cards", async () => {
    renderAt("/d/architects/new-york-new-york/healthcare");
    expect(await screen.findByRole("heading", { name: "Best healthcare architects in New York, New York" })).toBeInTheDocument();
    expect(screen.getByText("How this list was checked")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "View profile" }).length).toBeGreaterThanOrEqual(10);
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/\u2014/);
    expect(document.body.textContent).not.toMatch(/\b(the practice|the firm|the studio)\b/i);
  });

  it("treats an unknown category as not found", async () => {
    renderAt("/d/not-a-category");
    expect(await screen.findByRole("heading", { name: "404" })).toBeInTheDocument();
  });
});
