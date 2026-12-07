import express from "express";
import { fileURLToPath } from "node:url";
import { sources, publicSources } from "./knowledge.js";

export function createApp(chat, mode, port = 3001) {
  const app = express();
  let windowStart = Date.now();
  let requests = 0;

  app.disable("x-powered-by");

  app.use((req, res, next) => {
    res.set("Cache-Control", "no-store");
    res.set("X-Content-Type-Options", "nosniff");
    next();
  });

  app.use(express.json({ limit: "32kb" }));

  app.get("/api/health", (req, res) => {
    res.json({ ok: true, mode });
  });

  app.get("/api/sources", (req, res) => {
    res.json(publicSources(sources.map(source => source.id)));
  });

  app.post("/api/chat", async (req, res) => {
    const origins = [3001, 5173, port].flatMap(value => [
      `http://localhost:${value}`,
      `http://127.0.0.1:${value}`
    ]);

    if (req.headers.origin && !origins.includes(req.headers.origin)) {
      return res.status(403).json({ error: "Origin not allowed." });
    }

    if (req.body?.fictional_only !== true) {
      return res.status(400).json({
        error: "Use fictional examples and confirm the checkbox."
      });
    }

    if (Date.now() - windowStart > 60000) {
      requests = 0;
      windowStart = Date.now();
    }

    if (++requests > 20) {
      return res.status(429).json({
        error: "Please wait a minute before trying again."
      });
    }

    try {
      // The web app always uses RAG.
      // Baseline is only for the evaluation script.
      res.json(await chat(req.body.messages));
    } catch (error) {
      const status = [400, 429, 502, 503].includes(error.status)
        ? error.status
        : 500;

      res.status(status).json({
        error: status === 500
          ? "Server error. Please try again."
          : error.message
      });
    }
  });

  app.use(express.static(
    fileURLToPath(new URL("../dist/", import.meta.url))
  ));

  app.use((error, req, res, next) => {
    res.status(error.status === 413 ? 413 : 400).json({
      error: "Invalid or oversized request."
    });
  });

  return app;
}