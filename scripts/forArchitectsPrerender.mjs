import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FILE = resolve(dirname(fileURLToPath(import.meta.url)), "../src/data/forArchitects.json");
const SERVICE_URL = "https://www.sianamarketing.com/";

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function loadForArchitectsDefaults() {
  return JSON.parse(readFileSync(FILE, "utf8"));
}

export function mergeForArchitectsContent(defaults, partial) {
  if (!partial || typeof partial !== "object") return defaults;
  return {
    ...defaults,
    checked: typeof partial.checked === "string" && partial.checked ? partial.checked : defaults.checked,
    tools: Array.isArray(partial.tools) ? partial.tools : defaults.tools,
    resources: Array.isArray(partial.resources) ? partial.resources : defaults.resources,
    guides: defaults.guides,
  };
}

function kindLabel(kind) {
  return { competition: "Competition", grant: "Grant", award: "Award", template: "Template" }[kind] || "Resource";
}

export function forArchitectsPages(data) {
  const tools = Array.isArray(data.tools) ? data.tools : [];
  const resources = Array.isArray(data.resources) ? data.resources : [];
  const guides = Array.isArray(data.guides) ? data.guides : [];
  const toolItems = tools.map((tool) => {
    const price = tool.pricing || "See pricing";
    const badge = tool.badge === "featured" ? " Featured." : tool.badge === "sponsored" ? " Sponsored." : "";
    return `<li id="${esc(tool.slug)}"><h3>${esc(tool.name)}</h3><p>${esc(tool.category)}.${badge} ${esc(tool.summary)}</p><p>${esc(price)}</p><p><a href="${esc(tool.url)}">Official site</a></p></li>`;
  }).join("");
  const resourceItems = resources.map((resource) =>
    `<li id="${esc(resource.slug)}"><h3>${esc(resource.name)}</h3><p>${esc(kindLabel(resource.kind))}. ${esc(resource.summary)}</p><p><a href="${esc(resource.url)}">Official site</a></p></li>`,
  ).join("");
  const guideItems = guides.map((guide) =>
    `<li><a href="/for-architects/skills/${esc(guide.slug)}">${esc(guide.title)}</a> ${esc(guide.description)}</li>`,
  ).join("");

  const pages = [
    {
      path: "/for-architects",
      title: "For Architects - Siana Architecture",
      description: "Tools, practical guides, and a short list of competitions, grants, and templates for architects.",
      content:
        `<h1>For architects</h1>` +
        `<p>Tools, practical guides, and a short list of competitions, grants, and templates for architects.</p>` +
        `<h2>Tools</h2><ul>${tools.slice(0, 3).map((tool) => `<li><a href="/for-architects/tools#${esc(tool.slug)}">${esc(tool.name)}</a></li>`).join("")}</ul>` +
        `<p><a href="/for-architects/tools">All tools</a></p>` +
        `<h2>Skills</h2><ul>${guideItems}</ul><p><a href="/for-architects/skills">All guides</a></p>` +
        `<h2>Resources</h2><ul>${resources.slice(0, 3).map((resource) => `<li><a href="/for-architects/resources#${esc(resource.slug)}">${esc(resource.name)}</a></li>`).join("")}</ul>` +
        `<p><a href="/for-architects/resources">All resources</a></p>` +
        `<h2>Get your work seen</h2><p>Siana's own service. Not an independent listing.</p><p><a href="/for-architects/get-your-work-seen">Read how it works</a></p>` +
        `<h2>Contact</h2><p>Studios can write to us about a project, a correction, or a partnership.</p>` +
        `<p><a href="/contact">Contact</a> <a href="/contact?reason=submit">Submit a project</a></p>`,
    },
    {
      path: "/for-architects/tools",
      title: "Tools for architects - Siana Architecture",
      description: "Software, plugins, and AI tools architects use, with a short take and a price read from the publisher.",
      content:
        `<nav><a href="/for-architects">For Architects</a> / Tools</nav>` +
        `<h1>Tools</h1>` +
        `<p>Prices were read from each publisher. Nothing on this list is a paid placement.</p>` +
        `<ul>${toolItems}</ul>`,
    },
    {
      path: "/for-architects/skills",
      title: "Skills for architects - Siana Architecture",
      description: "Short guides on writing a project description, preparing work for publication, and handling image rights.",
      content:
        `<nav><a href="/for-architects">For Architects</a> / Skills</nav>` +
        `<h1>Skills</h1><ul>${guideItems}</ul>`,
    },
    ...guides.map((guide) => ({
      path: `/for-architects/skills/${guide.slug}`,
      title: `${guide.title} - Siana Architecture`,
      description: guide.description,
      content:
        `<nav><a href="/for-architects">For Architects</a> / <a href="/for-architects/skills">Skills</a> / ${esc(guide.title)}</nav>` +
        `<h1>${esc(guide.title)}</h1>` +
        `<p>${esc(guide.description)}</p>` +
        guide.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join(""),
    })),
    {
      path: "/for-architects/resources",
      title: "Resources for architects - Siana Architecture",
      description: "A short list of recurring competitions, grants, awards, and a project template, each with its official link.",
      content:
        `<nav><a href="/for-architects">For Architects</a> / Resources</nav>` +
        `<h1>Resources</h1><ul>${resourceItems}</ul>`,
    },
    {
      path: "/for-architects/get-your-work-seen",
      title: "Get your work seen - Siana Architecture",
      description: "Siana's own service for architecture practices that want their work found. This is not an independent directory listing.",
      content:
        `<nav><a href="/for-architects">For Architects</a> / Get your work seen</nav>` +
        `<h1>Get your work seen</h1>` +
        `<p>Siana's own service. The directory used to list it as Marketing Agency. It is the studio's own offer, kept apart from the tools and the open calls.</p>` +
        `<p>Siana Marketing works with architecture, construction, and design practices on search.</p>` +
        `<p><a href="${SERVICE_URL}">Visit Siana Marketing</a></p>` +
        `<p>To write to Siana Architecture about a project, a correction, or this work, use the contact form.</p>` +
        `<p><a href="/contact">Contact</a> <a href="/contact?reason=submit">Submit a project</a></p>`,
    },
  ];
  return pages;
}
