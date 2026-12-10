import { useMemo, useState } from "react";
import schools from "@/data/reports/are-pass-rates-schools.json";

type SchoolRow = {
  school: string;
  state: string;
  average2025: number;
  averageLabel: string;
  rank: number;
  rankLabel: string;
  composite: number | null;
  compositeLabel: string;
};

type SortKey = "school" | "state" | "average2025" | "rank" | "composite";

const ROWS = schools as SchoolRow[];

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "school", label: "School" },
  { key: "state", label: "State" },
  { key: "average2025", label: "2025 average" },
  { key: "rank", label: "2025 rank" },
  { key: "composite", label: "Five-year composite" },
];

function compare(key: SortKey, a: SchoolRow, b: SchoolRow) {
  if (key === "school" || key === "state") return a[key].localeCompare(b[key]);
  if (key === "composite") {
    if (a.composite == null && b.composite == null) return a.school.localeCompare(b.school);
    if (a.composite == null) return 1;
    if (b.composite == null) return -1;
    return a.composite - b.composite || a.school.localeCompare(b.school);
  }
  return a[key] - b[key] || a.school.localeCompare(b.school);
}

/**
 * Searchable school table for the ARE report.
 * Registered for data-report="are-pass-rates-by-school".
 * The same figures stay in the HTML table inside this placeholder.
 */
export default function ArePassRatesTable() {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("school");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = needle
      ? ROWS.filter((row) => (
        row.school.toLowerCase().includes(needle) || row.state.toLowerCase().includes(needle)
      ))
      : ROWS;
    const direction = sortDir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => compare(sortKey, a, b) * direction);
  }, [query, sortKey, sortDir]);

  const toggle = (key: SortKey) => {
    if (key === sortKey) setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir(key === "school" || key === "state" ? "asc" : key === "rank" ? "asc" : "desc");
    }
  };

  return (
    <div className="report-school-table">
      <div className="report-school-tools">
        <label className="report-school-search-label">
          <span className="sr-only">Search schools</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by school or state"
            className="report-school-search"
            autoComplete="off"
          />
        </label>
        <label className="report-school-sort sm:hidden">
          <span className="sr-only">Sort schools</span>
          <select
            value={sortKey}
            onChange={(event) => toggle(event.target.value as SortKey)}
            className="report-school-search"
          >
            {COLUMNS.map((column) => (
              <option key={column.key} value={column.key}>{column.label}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="report-school-reverse sm:hidden"
          onClick={() => setSortDir((dir) => (dir === "asc" ? "desc" : "asc"))}
        >
          {sortDir === "asc" ? "Ascending" : "Descending"}
        </button>
      </div>
      <p className="report-school-count">
        {shown.length === ROWS.length
          ? `${ROWS.length} schools`
          : `${shown.length} of ${ROWS.length} schools`}
      </p>
      {shown.length === 0 ? (
        <p className="report-school-count">No schools match that search.</p>
      ) : (
        <div className="report-school-scroll">
          <table>
            <caption className="sr-only">
              ARE pass rates by school, 2025 average, 2025 rank, and five-year composite
            </caption>
            <thead>
              <tr>
                {COLUMNS.map((column) => {
                  const active = sortKey === column.key;
                  return (
                    <th key={column.key} aria-sort={active ? (sortDir === "asc" ? "ascending" : "descending") : "none"}>
                      <button type="button" onClick={() => toggle(column.key)}>
                        {column.label}
                        {active ? <span aria-hidden="true">{sortDir === "asc" ? " ↑" : " ↓"}</span> : null}
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {shown.map((row) => (
                <tr key={row.school}>
                  <td>{row.school}</td>
                  <td>{row.state}</td>
                  <td>{row.averageLabel}</td>
                  <td>{row.rankLabel}</td>
                  <td>{row.compositeLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
