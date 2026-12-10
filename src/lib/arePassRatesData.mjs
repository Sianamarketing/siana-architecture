/**
 * School-level ARE 5.0 pass rates, 2021-2025.
 *
 * The tidy CSV is the cell-level source (one row per school, division, and
 * year). Averages, ranks, and the five-year composite are calculated here so
 * the article table and the interactive table share one result. Display
 * strings are fixed at one decimal place, and ties share a rank.
 */

export const DIVISIONS = [
  "Construction & Evaluation",
  "Practice Management",
  "Programming & Analysis",
  "Project Development & Documentation",
  "Project Management",
  "Project Planning & Design",
];

const STATE_LABELS = {
  "Non-US (no state listed)": "No state listed",
};

export function displayState(state) {
  return STATE_LABELS[state] || state;
}

export function round1(value) {
  return Math.round(value * 10) / 10;
}

export function formatPercent(value) {
  return `${round1(value).toFixed(1)}%`;
}

/** Quote-aware CSV. School names contain commas, so a split on commas is wrong. */
export function parseCsv(text) {
  const rows = [];
  let field = "";
  let row = [];
  let quoted = false;
  const source = String(text || "").replace(/^\uFEFF/, "");
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"') {
        if (source[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"') {
      quoted = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      field = "";
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
    } else if (ch !== "\r") {
      field += ch;
    }
  }
  if (field !== "" || row.length) {
    row.push(field);
    if (row.some((cell) => cell !== "")) rows.push(row);
  }
  const [header, ...body] = rows;
  if (!header) return [];
  return body.map((cells) => {
    const record = {};
    header.forEach((key, index) => {
      record[key] = cells[index] ?? "";
    });
    return record;
  });
}

function compositeOf(cells) {
  const values = [];
  const seen = Object.fromEntries(DIVISIONS.map((division) => [division, 0]));
  for (const division of DIVISIONS) {
    for (let year = 2021; year <= 2025; year++) {
      const value = cells.get(`${division}|${year}`);
      if (value == null) continue;
      values.push(value);
      seen[division] += 1;
    }
  }
  if (values.length < 24 || DIVISIONS.some((division) => seen[division] === 0)) return null;
  return round1(values.reduce((sum, value) => sum + value, 0) / values.length);
}

/**
 * Schools that reported all six divisions in 2025, ranked on the one-decimal
 * average. Schools with the same average share a rank (1, 2, 2, 4).
 */
export function rankSchools(records) {
  const schools = new Map();
  for (const record of records) {
    const name = record.university;
    if (!name) continue;
    if (!schools.has(name)) schools.set(name, { state: record.state, cells: new Map() });
    const rate = String(record.pass_rate ?? "").trim();
    schools.get(name).cells.set(`${record.division}|${record.year}`, rate === "" ? null : Number(rate));
  }

  const ranked = [];
  for (const [school, entry] of schools) {
    const rates = [];
    let extreme2025 = 0;
    let complete = true;
    for (const division of DIVISIONS) {
      const value = entry.cells.get(`${division}|2025`);
      if (value == null || Number.isNaN(value)) {
        complete = false;
        break;
      }
      rates.push(value);
      if (value === 0 || value === 100) extreme2025 += 1;
    }
    if (!complete) continue;
    const average2025 = round1(rates.reduce((sum, value) => sum + value, 0) / rates.length);
    const composite = compositeOf(entry.cells);
    ranked.push({
      school,
      state: displayState(entry.state),
      average2025,
      averageLabel: formatPercent(average2025),
      composite,
      compositeLabel: composite == null ? "n/a" : formatPercent(composite),
      extreme2025,
    });
  }

  const counts = new Map();
  for (const row of ranked) counts.set(row.average2025, (counts.get(row.average2025) || 0) + 1);
  const rankOf = new Map();
  let placed = 0;
  for (const average of [...counts.keys()].sort((a, b) => b - a)) {
    rankOf.set(average, placed + 1);
    placed += counts.get(average);
  }

  return ranked
    .map((row) => {
      const rank = rankOf.get(row.average2025);
      const tied = counts.get(row.average2025) > 1;
      return { ...row, rank, tied, rankLabel: tied ? `=${rank}` : String(rank) };
    })
    .sort((a, b) => a.school.localeCompare(b.school) || a.state.localeCompare(b.state));
}
