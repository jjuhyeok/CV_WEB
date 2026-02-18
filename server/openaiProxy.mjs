import { URL } from "node:url";
import https from "node:https";

export function createChatProxyHandler(options = {}) {
  const {
    envKeyName = "OPENAI_API_KEY",
    model = "gpt-4o",
    maxHistoryMessages = 20,
    maxOutputTokens = 700
  } = options;

  return async function chatProxy(req, res, next) {
    try {
      const url = new URL(req.url || "", "http://localhost");
      if (url.pathname !== "/api/chat") return next?.();

      if (req.method !== "POST") {
        res.statusCode = 405;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "Method Not Allowed" }));
        return;
      }

      const apiKey = process.env[envKeyName];
      if (!apiKey) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: `Missing ${envKeyName}` }));
        return;
      }

      const body = await readJson(req);
      const context = typeof body?.context === "string" ? body.context : "";
      const messages = Array.isArray(body?.messages) ? body.messages : [];

      const system = [
        "You are a helpful assistant that answers questions about the provided resume context.",
        "Do not invent facts not present in the context. If a detail is not in the context, say you don't know.",
        "Reply in Korean unless the user explicitly asks for another language.",
        "",
        "Resume context:",
        context
      ].join("\n");

      const history = messages
        .filter(
          (m) =>
            (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string"
        )
        .slice(-maxHistoryMessages)
        .map((m) => ({ role: m.role, content: m.content }));

      const payload = {
        model,
        messages: [{ role: "system", content: system }, ...history],
        max_tokens: maxOutputTokens
      };

      const { statusCode, json } = await postJson(
        "api.openai.com",
        "/v1/chat/completions",
        apiKey,
        payload
      );

      if (statusCode < 200 || statusCode >= 300) {
        res.statusCode = statusCode;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: json?.error?.message || "Upstream error" }));
        return;
      }

      const text = extractChatText(json);
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ text }));
    } catch (err) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Server error" }));
      // eslint-disable-next-line no-console
      console.error(err);
    }
  };
}

function readJson(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (c) => (data += c));
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function extractChatText(resp) {
  const text = resp?.choices?.[0]?.message?.content;
  return typeof text === "string" ? text.trim() : "";
}

function postJson(host, path, apiKey, payload) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(payload);
    const req = https.request(
      {
        host,
        path,
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body)
        }
      },
      (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => {
          let json = {};
          try {
            json = data ? JSON.parse(data) : {};
          } catch {
            json = {};
          }
          resolve({ statusCode: res.statusCode || 500, json });
        });
      }
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}
