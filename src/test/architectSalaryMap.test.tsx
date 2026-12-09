import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ArchitectSalaryMap from "@/components/site/reports/ArchitectSalaryMap";

describe("ArchitectSalaryMap", () => {
  it("draws every state and the District of Columbia callout", () => {
    render(<ArchitectSalaryMap />);
    expect(screen.getAllByRole("button").length).toBeGreaterThanOrEqual(51);
    expect(screen.getAllByRole("button", { name: /District of Columbia, rank 11/i }).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole("list", { name: /salary legend/i })).toBeInTheDocument();
    expect(screen.getByText("$110,000 and above")).toBeInTheDocument();
  });

  it("shows rank, median, percentile range, national gap, and employment for a state", async () => {
    const user = userEvent.setup();
    render(<ArchitectSalaryMap />);
    await user.click(screen.getByRole("button", { name: /Wyoming, rank 1, median \$120,580/i }));
    expect(screen.getAllByText("Wyoming").length).toBeGreaterThan(0);
    expect(screen.getAllByText("$120,580").length).toBeGreaterThan(0);
    expect(screen.getAllByText("$78,910 to $123,500").length).toBeGreaterThan(0);
    expect(screen.getAllByText("+$21,300").length).toBeGreaterThan(0);
    expect(screen.getAllByText("130").length).toBeGreaterThan(0);
  });
});
