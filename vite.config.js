import { defineConfig, loadEnv } from "vite";
import { createChatProxyHandler } from "./server/openaiProxy.mjs";

export default defineConfig(({ mode }) => {
  // Ensure .env(.local) values are available via process.env for the dev-server middleware.
  const env = loadEnv(mode, process.cwd(), "");
  for (const [k, v] of Object.entries(env)) {
    if (process.env[k] === undefined) process.env[k] = v;
  }

  return {
    server: {
      open: true
    },
    preview: {
      open: true
    },
    plugins: [
      {
        name: "openai-chat-proxy",
        configureServer(server) {
          const handler = createChatProxyHandler();
          server.middlewares.use((req, res, next) => handler(req, res, next));
        }
      }
    ]
  };
});
