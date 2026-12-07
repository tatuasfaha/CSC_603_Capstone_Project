import OpenAI from "openai";

export function settings() {
  const mode = process.env.APP_MODE || "demo";

  return {
    mode,
    model: process.env.OPENAI_MODEL || "gpt-5.6-terra",
    maxCalls: Number(process.env.MAX_MODEL_CALLS || 100),
    client:
      mode === "live" && process.env.OPENAI_API_KEY
        ? new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
            timeout: 45000,
            maxRetries: 0
          })
        : null
  };
}