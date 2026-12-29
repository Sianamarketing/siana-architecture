import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function loadEnv(root) {
  const envPath = resolve(root, ".env");
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    if (process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
    }
  }
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return {};
  }
}

export function contactDevPlugin() {
  return {
    name: "contact-dev-api",
    configureServer(server) {
      loadEnv(server.config.root);
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0];
        if (path !== "/api/contact") return next();
        const { handleContact } = await import("../api/contactHandler.js");
        const body = req.method === "POST" ? await readBody(req) : {};
        const result = await handleContact({
          method: req.method,
          body,
          ip: req.headers["x-forwarded-for"] || req.socket?.remoteAddress,
          env: process.env,
        });
        res.statusCode = result.status;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        res.end(result.status === 204 ? "" : JSON.stringify(result.body));
      });
    },
  };
}
