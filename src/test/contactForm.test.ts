import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, beforeEach } from "vitest";
import { CONTACT_REASONS, reasonFromSearch } from "@/lib/contactForm";
import { handleContact, resetContactRateLimit, validateContact } from "../../api/contactHandler.js";

const root = resolve(process.cwd());

describe("contact form", () => {
  beforeEach(() => {
    resetContactRateLimit();
  });

  it("maps the submit query to the project reason", () => {
    expect(reasonFromSearch("submit")).toBe("submit");
    expect(reasonFromSearch("press")).toBe("press");
    expect(reasonFromSearch("unknown")).toBe("");
    expect(CONTACT_REASONS.map((reason) => reason.label)).toEqual([
      "Submit a project",
      "Correction to a page",
      "Press or partnership",
      "Other",
    ]);
  });

  it("requires project fields and image rights when the reason is a submission", () => {
    expect(validateContact({
      name: "Ada",
      email: "ada@example.com",
      reason: "submit",
      message: "Please consider this building.",
    }).error).toMatch(/project name/i);

    expect(validateContact({
      name: "Ada",
      email: "ada@example.com",
      reason: "submit",
      project_name: "River House",
      project_city: "Lisbon",
      message: "Please consider this building.",
    }).error).toMatch(/rights/i);

    const ok = validateContact({
      name: "Ada",
      email: "ada@example.com",
      reason: "submit",
      project_name: "River House",
      project_city: "Lisbon",
      message: "Please consider this building.",
      rights_confirmed: true,
    });
    expect(ok.ok).toBe(true);
    expect(ok.data?.rights_confirmed).toBe(true);
  });

  it("treats a filled honeypot as spam and still answers with success", async () => {
    const result = await handleContact({
      method: "POST",
      ip: "203.0.113.10",
      env: {},
      body: {
        name: "Bot",
        email: "bot@example.com",
        reason: "other",
        message: "Hello",
        company_website: "https://spam.example",
      },
    });
    expect(result.status).toBe(200);
    expect(result.body).toEqual({ ok: true });
  });

  it("returns a friendly error when the live endpoint has no mail or database credentials", async () => {
    const result = await handleContact({
      method: "POST",
      ip: "203.0.113.11",
      env: { VERCEL: "1" },
      body: {
        name: "Ada",
        email: "ada@example.com",
        reason: "other",
        message: "A question about a page.",
      },
    });
    expect(result.status).toBe(503);
    expect(result.body.ok).toBe(false);
    expect(result.body.error).toMatch(/try again/i);
  });

  it("accepts a valid local submission when the endpoint is mocked", async () => {
    const result = await handleContact({
      method: "POST",
      ip: "203.0.113.12",
      env: {},
      body: {
        name: "Ada",
        email: "ada@example.com",
        reason: "correction",
        message: "The year on this page is wrong.",
      },
    });
    expect(result.status).toBe(200);
    expect(result.body).toEqual({ ok: true });
  });

  it("keeps contact copy free of em dashes and lists the page in SEO files", () => {
    const page = readFileSync(resolve(root, "src/pages/Contact.tsx"), "utf8");
    const sitemap = readFileSync(resolve(root, "public/sitemap.xml"), "utf8");
    const seo = readFileSync(resolve(root, "scripts/generate-seo.mjs"), "utf8");
    const prerender = readFileSync(resolve(root, "scripts/prerender.mjs"), "utf8");
    const vercel = JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8"));
    expect(page).not.toMatch(/\u2014|&mdash;|&#8212;/);
    expect(sitemap).toContain("https://sianaarchitecture.com/contact");
    expect(seo).toContain('urlEntry("/contact"');
    expect(prerender).toContain('write("/contact"');
    expect(vercel.redirects).toEqual(expect.arrayContaining([
      { source: "/submit", destination: "/contact?reason=submit", permanent: true },
    ]));
  });
});
