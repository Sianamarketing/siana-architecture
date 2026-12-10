import StateChoropleth from "@/components/site/reports/StateChoropleth";
import {
  SALARY_STEPS,
  analyzeSalary,
  colorForMedian,
  formatMoney,
  formatVs,
} from "@/lib/architectSalaryReport.mjs";

type SalaryRow = {
  fips: string;
  name: string;
  rank: number;
  median: number;
  p25: number;
  p75: number;
  vs: number;
  employment: number;
};

const stats = analyzeSalary();
const rows = stats.states as SalaryRow[];
const byFips = new Map(rows.map((row) => [row.fips, row]));

/**
 * Median architect salary, May 2025, for the Practice report.
 * Registered for the [map:architect-salary-by-state] shortcode.
 */
export default function ArchitectSalaryMap() {
  return (
    <StateChoropleth
      title="Median annual architect salary, May 2025"
      tableId="architect-salary-table"
      steps={SALARY_STEPS.map((step) => ({ label: step.label, color: step.color }))}
      fillFor={(fips) => colorForMedian(byFips.get(fips)?.median ?? 0)}
      labelFor={(fips) => {
        const row = byFips.get(fips);
        if (!row) return "State";
        return `${row.name}, rank ${row.rank}, median ${formatMoney(row.median)}`;
      }}
      detail={(fips) => {
        const row = byFips.get(fips);
        if (!row) return null;
        return {
          title: row.name,
          lines: [
            { label: "Rank", value: String(row.rank) },
            { label: "Median", value: formatMoney(row.median) },
            { label: "25th to 75th", value: `${formatMoney(row.p25)} to ${formatMoney(row.p75)}` },
            { label: "vs national median", value: formatVs(row.vs) },
            { label: "Employment", value: row.employment.toLocaleString("en-US") },
          ],
        };
      }}
    />
  );
}
