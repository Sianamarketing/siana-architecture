import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ArePassRatesTable from "@/components/site/reports/ArePassRatesTable";

describe("ARE school table", () => {
  it("searches and sorts the ranked schools", async () => {
    const user = userEvent.setup();
    render(<ArePassRatesTable />);
    expect(screen.getByText("146 schools")).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "University of Waterloo" })).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText("Search by school or state"), "princeton");
    expect(screen.getByText("1 of 146 schools")).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Princeton University" })).toBeInTheDocument();
    expect(screen.queryByRole("cell", { name: "University of Waterloo" })).not.toBeInTheDocument();

    await user.clear(screen.getByPlaceholderText("Search by school or state"));
    await user.click(screen.getByRole("button", { name: "2025 rank" }));
    const firstRank = screen.getAllByRole("row")[1];
    expect(firstRank).toHaveTextContent("University of Waterloo");
    expect(firstRank).toHaveTextContent("91.7%");
  });
});
