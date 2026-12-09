import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BrandMark from "@/components/site/BrandMark";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";

describe("BrandMark", () => {
  it("shows an SA monogram and keeps the accessible name", () => {
    render(
      <MemoryRouter>
        <BrandMark className="font-logo" />
      </MemoryRouter>,
    );

    const link = screen.getByRole("link", { name: "Siana Architecture" });
    expect(link).toHaveAttribute("href", "/");
    expect(link.querySelector("svg[aria-hidden='true']")).toBeInTheDocument();
    expect(link.textContent).toMatch(/Siana Architecture/);
    expect(link.textContent).not.toMatch(/siana(?! architecture)/i);
  });

  it("is the header and footer mark", () => {
    render(
      <MemoryRouter>
        <Navbar />
        <Footer />
      </MemoryRouter>,
    );

    const marks = screen.getAllByRole("link", { name: "Siana Architecture" });
    expect(marks.length).toBeGreaterThanOrEqual(2);
    for (const mark of marks) {
      expect(mark.querySelector("svg[aria-hidden='true']")).toBeInTheDocument();
    }
  });
});
