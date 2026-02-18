import { readFile } from "node:fs/promises";
import path from "node:path";

function parseDotEnv(text) {
  const out = {};
  const lines = String(text).split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    // Do NOT strip quotes automatically; users should not quote API keys in .env.
    out[key] = value;
  }
  return out;
}

export async function loadEnvFiles({ cwd = process.cwd(), files = [".env.local", ".env"] } = {}) {
  const loaded = {};
  for (const f of files) {
    try {
      const full = path.join(cwd, f);
      const text = await readFile(full, "utf8");
      Object.assign(loaded, parseDotEnv(text));
    } catch {
      // ignore
    }
  }

  for (const [k, v] of Object.entries(loaded)) {
    if (process.env[k] === undefined) process.env[k] = v;
  }
  return loaded;
}

