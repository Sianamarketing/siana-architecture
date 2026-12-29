#!/usr/bin/env node
/**
 * Capture above-the-fold homepage screenshots for editorial firm cards.
 *
 * Usage:
 *   node scripts/capture-firm-homepages.mjs --city san-francisco-california --category healthcare
 *   node scripts/capture-firm-homepages.mjs --city san-francisco-california --category healthcare --write
 *   node scripts/capture-firm-homepages.mjs --city new-york-new-york --all --write
 *
 * Reads each firm's website from the city JSON, opens it in headless Chrome at
 * 1440x900, dismisses common cookie banners, and writes an optimized .webp into
 * public/directory/. Pass --write to store the screenshot path on each firm.
 * A failed or blocked site is left without a screenshot so the card can keep
 * the typographic fallback.
 */
import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile, unlink, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WIDTH = 1440;
const HEIGHT = 900;
const CAPTURED = "Dec 2026";

function arg(name, fallback = null) {
  const index = process.argv.indexOf(name);
  if (index === -1) return fallback;
  return process.argv[index + 1] ?? fallback;
}

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) throw new Error("No Chrome or Chromium binary found. Set CHROME_PATH.");
  return found;
}

function screenshotName(citySlug, firmSlug, categoryId) {
  return categoryId ? `${citySlug}-${categoryId}-${firmSlug}.webp` : `${citySlug}-${firmSlug}.webp`;
}

async function dismissOverlays(page) {
  const labels = [
    "accept all",
    "accept cookies",
    "accept",
    "agree",
    "allow all",
    "allow cookies",
    "got it",
    "i agree",
    "ok",
    "okay",
    "close",
    "dismiss",
    "continue",
    "reject all",
    "deny",
  ];
  await page.evaluate((wanted) => {
    const nodes = Array.from(document.querySelectorAll("button, a, [role='button'], input[type='button'], input[type='submit']"));
    for (const node of nodes) {
      const text = (node.innerText || node.value || node.getAttribute("aria-label") || "").trim().toLowerCase();
      if (!text) continue;
      if (wanted.some((label) => text === label || text.startsWith(`${label} `))) {
        node.click();
      }
    }
  }, labels);

  await page.evaluate(() => {
    const selectors = [
      "#onetrust-banner-sdk",
      "#onetrust-consent-sdk",
      ".onetrust-pc-dark-filter",
      "#CybotCookiebotDialog",
      "#cookie-banner",
      ".cookie-banner",
      ".cookie-consent",
      "[id*='cookie']",
      "[class*='cookie']",
      "[id*='consent']",
      "[class*='consent']",
      "[aria-label*='cookie' i]",
      "[aria-label*='consent' i]",
    ];
    for (const selector of selectors) {
      for (const node of document.querySelectorAll(selector)) {
        node.style.setProperty("display", "none", "important");
      }
    }
    document.documentElement.style.setProperty("overflow", "auto", "important");
    document.body.style.setProperty("overflow", "auto", "important");
  });
}

function looksBlocked(title, text) {
  const blob = `${title}\n${text}`.toLowerCase();
  return [
    "access denied",
    "attention required",
    "just a moment",
    "verify you are human",
    "checking your browser",
    "checking the site connection security",
    "this site can't be reached",
    "enable javascript and cookies",
    "request blocked",
    "403 forbidden",
    "captcha",
  ].some((phrase) => blob.includes(phrase));
}

async function isMostlyBlank(pngPath) {
  const probe = spawnSync(
    "ffmpeg",
    ["-v", "error", "-i", pngPath, "-vf", "signalstats,metadata=print:file=-", "-f", "null", "-"],
    { encoding: "utf8" },
  );
  const output = `${probe.stdout || ""}\n${probe.stderr || ""}`;
  const yavg = output.match(/lavfi\.signalstats\.YAVG=([0-9.]+)/);
  const ymin = output.match(/lavfi\.signalstats\.YMIN=([0-9.]+)/);
  const ymax = output.match(/lavfi\.signalstats\.YMAX=([0-9.]+)/);
  if (!yavg || !ymin || !ymax) return false;
  const spread = Number(ymax[1]) - Number(ymin[1]);
  return spread < 8;
}

async function toWebp(pngPath, webpPath) {
  const result = spawnSync(
    "ffmpeg",
    ["-y", "-i", pngPath, "-vf", `scale=${WIDTH}:${HEIGHT}:force_original_aspect_ratio=decrease,pad=${WIDTH}:${HEIGHT}:(ow-iw)/2:(oh-ih)/2`, "-c:v", "libwebp", "-quality", "78", webpPath],
    { encoding: "utf8" },
  );
  if (result.status !== 0) {
    throw new Error(result.stderr || "ffmpeg failed to write webp");
  }
}

async function captureOne(browser, firm, outDir, citySlug, categoryId) {
  const page = await browser.newPage();
  const fileName = screenshotName(citySlug, firm.slug, categoryId);
  const pngPath = path.join(outDir, `${firm.slug}.png`);
  const webpPath = path.join(outDir, fileName);
  try {
    await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });
    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    );
    const response = await page.goto(firm.website, { waitUntil: "networkidle2", timeout: 45000 });
    const status = response?.status() ?? 0;
    if (status >= 400) {
      return { slug: firm.slug, ok: false, reason: `HTTP ${status}` };
    }
    await new Promise((resolve) => setTimeout(resolve, 1800));
    await dismissOverlays(page);
    await new Promise((resolve) => setTimeout(resolve, 600));
    await dismissOverlays(page);
    const title = await page.title();
    const text = await page.evaluate(() => document.body?.innerText?.slice(0, 1200) || "");
    if (looksBlocked(title, text)) {
      return { slug: firm.slug, ok: false, reason: "blocked or challenge page" };
    }
    await page.screenshot({ path: pngPath, clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT } });
    if (await isMostlyBlank(pngPath)) {
      return { slug: firm.slug, ok: false, reason: "blank screenshot" };
    }
    await toWebp(pngPath, webpPath);
    const info = await stat(webpPath);
    if (info.size < 8000) {
      return { slug: firm.slug, ok: false, reason: "screenshot file too small" };
    }
    return {
      slug: firm.slug,
      ok: true,
      screenshot: {
        src: `/directory/${fileName}`,
        width: WIDTH,
        height: HEIGHT,
        captured: CAPTURED,
      },
    };
  } catch (error) {
    return { slug: firm.slug, ok: false, reason: error instanceof Error ? error.message : String(error) };
  } finally {
    await page.close().catch(() => {});
    await unlink(pngPath).catch(() => {});
  }
}

async function main() {
  const citySlug = arg("--city");
  const categoryId = arg("--category");
  const all = process.argv.includes("--all");
  const write = process.argv.includes("--write");
  if (!citySlug || (!categoryId && !all)) {
    console.error("Usage: node scripts/capture-firm-homepages.mjs --city <city-slug> [--category <category-id> | --all] [--write]");
    process.exit(1);
  }

  const cityPath = path.join(ROOT, "src/data/architect-cities", `${citySlug}.json`);
  const city = JSON.parse(await readFile(cityPath, "utf8"));
  const category = categoryId ? city.categories.find((item) => item.id === categoryId) : null;
  if (categoryId && !category) throw new Error(`Category ${categoryId} not found in ${citySlug}`);

  const listed = all
    ? city.firms.filter((firm) => firm.editorial)
    : category.firms.map((row) => city.firms.find((firm) => firm.slug === row.slug)).filter(Boolean);
  const firms = listed;
  const outDir = path.join(ROOT, "public/directory");
  await mkdir(outDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: chromePath(),
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", `--window-size=${WIDTH},${HEIGHT}`],
  });

  const results = [];
  try {
    for (const firm of firms) {
      process.stdout.write(`Capturing ${firm.slug} ${firm.website}\n`);
      const result = await captureOne(browser, firm, outDir, citySlug, all ? null : categoryId);
      results.push(result);
      process.stdout.write(result.ok ? `  saved ${result.screenshot.src}\n` : `  failed: ${result.reason}\n`);
    }
  } finally {
    await browser.close();
  }

  if (write) {
    const bySlug = new Map(results.filter((item) => item.ok).map((item) => [item.slug, item.screenshot]));
    for (const firm of city.firms) {
      if (!firm.editorial) continue;
      if (bySlug.has(firm.slug)) firm.editorial.homepageScreenshot = bySlug.get(firm.slug);
      else if (firms.some((item) => item.slug === firm.slug)) delete firm.editorial.homepageScreenshot;
    }
    await writeFile(cityPath, `${JSON.stringify(city, null, 2)}\n`);
  }

  const reportPath = path.join("/tmp", `${citySlug}-${all ? "all" : categoryId}-screenshots.json`);
  await writeFile(reportPath, `${JSON.stringify({ city: citySlug, category: categoryId, captured: CAPTURED, results }, null, 2)}\n`);
  const failed = results.filter((item) => !item.ok);
  console.log(`Saved ${results.length - failed.length} of ${results.length} screenshots.`);
  if (failed.length) {
    console.log("Failed:");
    for (const item of failed) console.log(`  ${item.slug}: ${item.reason}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
