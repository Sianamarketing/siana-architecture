import { createHash } from "node:crypto";
import { Resend } from "resend";

export const CONTACT_REASONS = ["submit", "correction", "press", "other"];

const REASON_LABELS = {
  submit: "Submit a project",
  correction: "Correction to a page",
  press: "Press or partnership",
  other: "Other",
};

const DEFAULT_FROM = "Siana Architecture <contact@sianaarchitecture.com>";
const DEFAULT_TO = "daniela@sianaarchitecture.com";
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const memoryHits = new Map();

function json(status, body) {
  return { status, body };
}

function trim(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateContact(body) {
  const honeypot = trim(body?.company_website ?? body?.website, 200);
  if (honeypot) {
    return { ok: true, spam: true, data: null, error: null };
  }

  const name = trim(body?.name, 120);
  const email = trim(body?.email, 254).toLowerCase();
  const studio = trim(body?.studio, 160);
  const reason = trim(body?.reason, 40).toLowerCase();
  const projectName = trim(body?.project_name ?? body?.projectName, 200);
  const projectCity = trim(body?.project_city ?? body?.projectCity, 120);
  const message = trim(body?.message, 5000);
  const mediaUrl = trim(body?.media_url ?? body?.mediaUrl, 2000);
  const rightsConfirmed = body?.rights_confirmed === true || body?.rightsConfirmed === true;

  if (!name) return { ok: false, error: "Please enter your name." };
  if (!email || !EMAIL_RE.test(email)) return { ok: false, error: "Please enter a valid email address." };
  if (!CONTACT_REASONS.includes(reason)) return { ok: false, error: "Please choose a reason." };
  if (!message) return { ok: false, error: "Please enter a message." };
  if (mediaUrl && !isHttpUrl(mediaUrl)) {
    return { ok: false, error: "Please enter a full link, starting with https://." };
  }
  if (reason === "submit") {
    if (!projectName) return { ok: false, error: "Please enter the project name." };
    if (!projectCity) return { ok: false, error: "Please enter the city." };
    if (!rightsConfirmed) {
      return { ok: false, error: "Please confirm that you hold the rights to share the images, with credit." };
    }
  }

  return {
    ok: true,
    spam: false,
    error: null,
    data: {
      name,
      email,
      studio: studio || null,
      reason,
      project_name: reason === "submit" ? projectName : null,
      project_city: reason === "submit" ? projectCity : null,
      message,
      media_url: mediaUrl || null,
      rights_confirmed: reason === "submit" ? rightsConfirmed : false,
    },
  };
}

function clientIp(ip) {
  if (!ip) return "unknown";
  return String(ip).split(",")[0].trim() || "unknown";
}

export function hashIp(ip, env = process.env) {
  const salt = env.CONTACT_RATE_SALT || env.SUPABASE_SERVICE_ROLE_KEY || "siana-contact";
  return createHash("sha256").update(`${salt}:${clientIp(ip)}`).digest("hex");
}

function memoryLimited(ipHash) {
  const now = Date.now();
  const recent = (memoryHits.get(ipHash) || []).filter((stamp) => now - stamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    memoryHits.set(ipHash, recent);
    return true;
  }
  recent.push(now);
  memoryHits.set(ipHash, recent);
  return false;
}

function supabaseConfig(env) {
  const url = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");
  const key = env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!url || !key) return null;
  return { url, key };
}

async function supabaseFetch(config, path, options = {}) {
  const res = await fetch(`${config.url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      "Content-Type": "application/json",
      Prefer: options.prefer || "return=representation",
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  return { ok: res.ok, status: res.status, data };
}

async function recentCount(config, ipHash) {
  const since = new Date(Date.now() - RATE_WINDOW_MS).toISOString();
  const query = `contact_submissions?select=id&ip_hash=eq.${encodeURIComponent(ipHash)}&created_at=gte.${encodeURIComponent(since)}`;
  const result = await supabaseFetch(config, query, { method: "GET", prefer: "count=exact" });
  if (!result.ok || !Array.isArray(result.data)) return 0;
  return result.data.length;
}

async function insertSubmission(config, row) {
  return supabaseFetch(config, "contact_submissions", {
    method: "POST",
    body: JSON.stringify(row),
  });
}

async function markEmail(config, id, emailSent, emailError) {
  if (!id) return;
  await supabaseFetch(config, `contact_submissions?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    prefer: "return=minimal",
    body: JSON.stringify({
      email_sent: emailSent,
      email_error: emailError,
    }),
  });
}

function emailBodies(data) {
  const reason = REASON_LABELS[data.reason] || data.reason;
  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.studio ? `Studio or company: ${data.studio}` : null,
    `Reason: ${reason}`,
    data.project_name ? `Project: ${data.project_name}` : null,
    data.project_city ? `City: ${data.project_city}` : null,
    data.media_url ? `Photos or drawings: ${data.media_url}` : null,
    data.reason === "submit" ? "Rights confirmed: yes" : null,
    "",
    data.message,
  ].filter((line) => line !== null);

  const htmlRows = [
    ["Name", data.name],
    ["Email", data.email],
    data.studio ? ["Studio or company", data.studio] : null,
    ["Reason", reason],
    data.project_name ? ["Project", data.project_name] : null,
    data.project_city ? ["City", data.project_city] : null,
    data.media_url ? ["Photos or drawings", data.media_url] : null,
    data.reason === "submit" ? ["Rights confirmed", "Yes"] : null,
  ].filter(Boolean);

  const html =
    `<p>A message arrived from the Siana Architecture contact form.</p>` +
    `<table>${htmlRows.map(([label, value]) => `<tr><td><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(value)}</td></tr>`).join("")}</table>` +
    `<p>${escapeHtml(data.message).replace(/\n/g, "<br />")}</p>`;

  return {
    subject: `Contact: ${reason} from ${data.name}`,
    text: lines.join("\n"),
    html,
  };
}

async function sendEmail(env, data, submissionId) {
  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, error: "RESEND_API_KEY is not set", mocked: !env.VERCEL };
  }

  const resend = new Resend(apiKey);
  const bodies = emailBodies(data);
  const { error } = await resend.emails.send(
    {
      from: env.CONTACT_FROM || DEFAULT_FROM,
      to: [env.CONTACT_TO || DEFAULT_TO],
      replyTo: data.email,
      subject: bodies.subject,
      text: bodies.text,
      html: bodies.html,
    },
    submissionId ? { idempotencyKey: `contact-submission/${submissionId}` } : undefined,
  );

  if (error) {
    return { sent: false, error: error.message || "Email send failed", mocked: false };
  }
  return { sent: true, error: null, mocked: false };
}

export async function handleContact({ method, body, ip, env = process.env }) {
  if (method === "OPTIONS") {
    return json(204, {});
  }
  if (method !== "POST") {
    return json(405, { ok: false, error: "Please send the form again." });
  }

  const parsed = validateContact(body || {});
  if (parsed.spam) {
    return json(200, { ok: true });
  }
  if (!parsed.ok) {
    return json(400, { ok: false, error: parsed.error });
  }

  const ipHash = hashIp(ip, env);
  if (memoryLimited(ipHash)) {
    return json(429, { ok: false, error: "Please wait a few minutes before sending another message." });
  }

  const config = supabaseConfig(env);
  const localMock = !env.VERCEL && env.CONTACT_DEV_MOCK !== "0";

  if (config) {
    const count = await recentCount(config, ipHash);
    if (count >= RATE_LIMIT) {
      return json(429, { ok: false, error: "Please wait a few minutes before sending another message." });
    }
  }

  let submissionId = null;
  let saved = false;
  if (config) {
    const inserted = await insertSubmission(config, {
      ...parsed.data,
      ip_hash: ipHash,
      email_sent: false,
    });
    if (inserted.ok && Array.isArray(inserted.data) && inserted.data[0]?.id) {
      submissionId = inserted.data[0].id;
      saved = true;
    } else {
      console.error("[contact] Could not save submission", inserted.status, inserted.data);
    }
  } else if (!localMock) {
    console.error("[contact] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  }

  const mail = await sendEmail(env, parsed.data, submissionId);
  if (config && submissionId) {
    await markEmail(config, submissionId, mail.sent, mail.sent ? null : mail.error);
  } else if (!mail.sent) {
    console.error("[contact] Email was not sent:", mail.error);
  }

  if (saved || mail.sent || (localMock && !env.RESEND_API_KEY)) {
    return json(200, { ok: true });
  }

  return json(503, {
    ok: false,
    error: "We could not send your message. Please try again in a few minutes.",
  });
}

export function resetContactRateLimit() {
  memoryHits.clear();
}
