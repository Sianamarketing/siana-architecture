/**
 * The ARE report is stored as the final Markdown and turned into the same
 * HTML the salary report publishes. Wording stays as written. Standalone
 * table titles become h3 captions, and the long alphabetical table stays in
 * the HTML inside the interactive-table placeholder so a crawler still sees it.
 */

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function inline(raw) {
  let out = "";
  const text = String(raw || "");
  let i = 0;
  while (i < text.length) {
    if (text[i] === "[") {
      const match = text.slice(i).match(/^\[([^\]]+)\]\(([^)\s]+)\)/);
      if (match) {
        out += `<a href="${esc(match[2])}">${inline(match[1])}</a>`;
        i += match[0].length;
        continue;
      }
    }
    if (text.startsWith("**", i)) {
      const end = text.indexOf("**", i + 2);
      if (end !== -1) {
        out += `<strong>${inline(text.slice(i + 2, end))}</strong>`;
        i = end + 2;
        continue;
      }
    }
    if (text[i] === "*" && text[i + 1] !== "*") {
      const end = text.indexOf("*", i + 1);
      if (end !== -1) {
        out += `<em>${inline(text.slice(i + 1, end))}</em>`;
        i = end + 1;
        continue;
      }
    }
    if (text.startsWith("https://", i) || text.startsWith("http://", i)) {
      const match = text.slice(i).match(/^https?:\/\/[^\s<>"]+/);
      if (match) {
        let url = match[0].replace(/[.,;]+$/, "");
        // A bare URL inside parentheses should not swallow the closing paren.
        while (url.endsWith(")") && (url.match(/\)/g) || []).length > (url.match(/\(/g) || []).length) {
          url = url.slice(0, -1);
        }
        out += `<a href="${esc(url)}">${esc(url)}</a>`;
        i += url.length;
        continue;
      }
    }
    let j = i + 1;
    while (j < text.length && text[j] !== "[" && text[j] !== "*" && !text.startsWith("http://", j) && !text.startsWith("https://", j)) j += 1;
    out += esc(text.slice(i, j));
    i = j;
  }
  return out;
}

function splitBlocks(markdown) {
  return String(markdown || "")
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n{2,}/)
    .map((block) => block.split("\n").map((line) => line.replace(/\s+$/, "")))
    .filter((lines) => lines.some((line) => line.trim() !== ""));
}

function isTable(lines) {
  return lines.every((line) => line.trim().startsWith("|"));
}

function isUnordered(lines) {
  return lines.every((line) => /^\s*[-*]\s+/.test(line));
}

function isOrdered(lines) {
  return lines.every((line) => /^\s*\d+\.\s+/.test(line));
}

function tableHtml(lines) {
  const rows = lines.map((line) => (
    line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim())
  )).filter((cells) => !cells.every((cell) => /^:?-{3,}:?$/.test(cell)));
  if (!rows.length) return "";
  const [head, ...body] = rows;
  const th = head.map((cell) => `<th>${inline(cell)}</th>`).join("");
  const trs = body.map((cells) => `<tr>${cells.map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`).join("");
  return `<table><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table>`;
}

function renderBlock(lines) {
  const first = lines[0].trim();
  const heading = first.match(/^(#{1,3})\s+(.*)$/);
  if (heading && lines.length === 1) {
    const level = heading[1].length;
    return `<h${level}>${inline(heading[2])}</h${level}>`;
  }
  if (lines.length === 1 && /^\*\*[^*].*\*\*$/.test(first)) {
    return { kind: "caption", html: `<h3>${inline(first.slice(2, -2))}</h3>` };
  }
  if (isTable(lines)) return { kind: "table", html: tableHtml(lines) };
  if (isUnordered(lines)) {
    const items = lines.map((line) => `<li>${inline(line.replace(/^\s*[-*]\s+/, ""))}</li>`).join("");
    return `<ul>${items}</ul>`;
  }
  if (isOrdered(lines)) {
    const items = lines.map((line) => `<li>${inline(line.replace(/^\s*\d+\.\s+/, ""))}</li>`).join("");
    return `<ol>${items}</ol>`;
  }
  return `<p>${inline(lines.join(" "))}</p>`;
}

const FULL_LIST_TITLE = "ARE Pass Rates by School: Full List - 2025";

export function markdownArticleToHtml(markdown) {
  const blocks = splitBlocks(markdown);
  const parts = [];
  for (let i = 0; i < blocks.length; i++) {
    const rendered = renderBlock(blocks[i]);
    if (rendered && typeof rendered === "object" && rendered.kind === "caption") {
      const next = blocks[i + 1] && isTable(blocks[i + 1]) ? renderBlock(blocks[i + 1]) : null;
      if (next && next.kind === "table") {
        const title = blocks[i][0].trim().slice(2, -2);
        const isFullList = title === FULL_LIST_TITLE;
        const id = isFullList ? "are-pass-rates-full-list" : "";
        const heading = `<h3${id ? ` id="${id}"` : ""}>${inline(title)}</h3>`;
        const table = isFullList
          ? next.html.replace("<table>", '<table aria-labelledby="are-pass-rates-full-list">')
          : next.html;
        if (isFullList) {
          parts.push(
            `${heading}<div data-report="are-pass-rates-by-school"><div class="report-embed-fallback">${table}</div></div>`,
          );
        } else {
          parts.push(heading + table);
        }
        i += 1;
        continue;
      }
      parts.push(`<p><strong>${inline(blocks[i][0].trim().slice(2, -2))}</strong></p>`);
      continue;
    }
    parts.push(typeof rendered === "string" ? rendered : rendered.html);
  }
  return parts.join("\n");
}
