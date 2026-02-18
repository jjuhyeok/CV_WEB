import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createChatProxyHandler } from "./openaiProxy.mjs";
import { loadEnvFiles } from "./env.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, "..", "dist");
const port = Number(process.env.PORT || 4173);
const chatHandler = createChatProxyHandler();

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8"
};

function sendJson(res, statusCode, obj) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(obj));
}

function safePathname(url) {
  try {
    const u = new URL(url, "http://localhost");
    return u.pathname;
  } catch {
    return "/";
  }
}

async function serveStatic(req, res) {
  const pathname = safePathname(req.url || "/");

  // API
  if (pathname === "/api/chat") {
    return chatHandler(req, res, () => sendJson(res, 404, { error: "Not Found" }));
  }

  // Map URL -> file
  const filePath =
    pathname === "/" ? path.join(distDir, "index.html") : path.join(distDir, pathname);

  // Prevent path traversal
  if (!filePath.startsWith(distDir)) {
    res.statusCode = 400;
    res.end("Bad Request");
    return;
  }

  // If exact file exists, serve it; else SPA fallback to index.html
  const resolved = await tryResolveFile(filePath);
  const finalPath = resolved || path.join(distDir, "index.html");

  const ext = path.extname(finalPath).toLowerCase();
  res.statusCode = 200;
  res.setHeader("Content-Type", mime[ext] || "application/octet-stream");
  res.setHeader("Cache-Control", ext === ".html" ? "no-cache" : "public, max-age=31536000, immutable");
  createReadStream(finalPath).pipe(res);
}

async function tryResolveFile(filePath) {
  try {
    const st = await stat(filePath);
    if (st.isFile()) return filePath;
    return null;
  } catch {
    return null;
  }
}

async function ensureDistExists() {
  try {
    await readFile(path.join(distDir, "index.html"), "utf8");
  } catch {
    // eslint-disable-next-line no-console
    console.error("dist/ not found. Run: npm run build");
    process.exit(1);
  }
}

await ensureDistExists();
await loadEnvFiles({ cwd: path.resolve(__dirname, "..") });

http
  .createServer((req, res) => {
    serveStatic(req, res).catch((err) => {
      res.statusCode = 500;
      res.end("Server error");
      // eslint-disable-next-line no-console
      console.error(err);
    });
  })
  .listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Preview server running at http://localhost:${port}`);
  });
