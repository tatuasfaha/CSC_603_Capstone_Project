import { publicSources, retrieve } from "./knowledge.js";
import { DISCLAIMER, PROMPT, screen, fixedReply } from "./policy.js";

const schema = {
  type: "object",
  additionalProperties: false,
  properties: {
    answer: { type: "string" },
    follow_up: { type: "string" },
    urgency: {
      type: "string",
      enum: ["general", "professional", "emergency"]
    },
    source_ids: {
      type: "array",
      items: { type: "string" }
    }
  },
  required: ["answer", "follow_up", "urgency", "source_ids"]
};

export function problem(status, message) {
  return Object.assign(new Error(message), { status });
}

export function validate(messages) {
  if (
    !Array.isArray(messages) ||
    !messages.length ||
    messages.length > 19 ||
    messages.length % 2 !== 1
  ) {
    throw problem(400, "Start a new chat or check the message history.");
  }

  let size = 0;

  for (const [index, message] of messages.entries()) {
    if (
      !message ||
      message.role !== (index % 2 ? "assistant" : "user") ||
      typeof message.content !== "string" ||
      !message.content.trim() ||
      message.content.length > 3000
    ) {
      throw problem(400, "Invalid message.");
    }

    size += message.content.length;
  }

  if (size > 20000) {
    throw problem(400, "Chat is too long. Start a new chat.");
  }
}

function fallback() {
  return {
    answer:
      "I could not produce an answer supported by the available references. Please ask a healthcare professional about your symptoms.",
    follow_up: "",
    urgency: "professional",
    source_ids: []
  };
}

export function createChat({
  mode = "demo",
  client,
  model = "gpt-5.6-terra",
  maxCalls = 100
} = {}) {
  let calls = 0;

  if (!["demo", "live"].includes(mode)) {
    throw new Error("APP_MODE must be demo or live.");
  }

  if (!Number.isInteger(maxCalls) || maxCalls < 1) {
    throw new Error("Invalid MAX_MODEL_CALLS.");
  }

  return async function chat(messages, variant = "rag") {
    validate(messages);

    if (!["rag", "baseline"].includes(variant)) {
      throw problem(400, "Invalid variant.");
    }

    const start = performance.now();
    let modelUsed = false;
    let usage = null;

    const finish = (reply, route, evidence = []) => ({
      ...reply,
      sources: publicSources(reply.source_ids),
      disclaimer: DISCLAIMER,
      mode,
      variant,
      route,
      model_used: modelUsed,
      model: modelUsed ? model : null,
      evidence_ids: evidence.map(source => source.id),
      usage,
      latency_ms: Math.round(performance.now() - start)
    });

    const urgency = screen(messages);

    if (urgency !== "general") {
      return finish(fixedReply(urgency), "rule");
    }

    const evidence = variant === "rag" ? retrieve(messages) : [];

    if (mode === "demo") {
      return finish({
        answer: evidence.length
          ? "Offline reference preview — not an AI response.\n\n" +
            evidence.slice(0, 2).map(source => source.summary).join("\n\n")
          : "Offline preview: no matching reference was found. Live mode is needed for AI conversation.",
        follow_up: "",
        urgency: "general",
        source_ids: evidence.slice(0, 2).map(source => source.id)
      }, "demo", evidence);
    }

    if (!client) {
      throw problem(503, "Live mode needs OPENAI_API_KEY in .env.");
    }

    if (variant === "rag" && !evidence.length) {
      return finish(fallback(), "no_evidence");
    }

    if (calls >= maxCalls) {
      throw problem(429, "Session API-call limit reached.");
    }

    calls++;
    modelUsed = true;

    let response;

    try {
      response = await client.responses.create({
        model,
        store: false,
        max_output_tokens: 2500,
        reasoning: { effort: "low" },
        instructions:
          PROMPT +
          "\nMode: " + variant +
          "\nReference summaries:\n" +
          JSON.stringify(
            evidence.map(({ id, title, summary }) => ({
              id, title, summary
            }))
          ),
        input: messages.map(({ role, content }) => ({ role, content })),
        text: {
          format: {
            type: "json_schema",
            name: "health_reply",
            strict: true,
            schema
          }
        }
      });
    } catch (error) {
  // Show diagnostic information without printing the API key or chat.
  console.error("OpenAI request failed:", {
    status: error.status,
    code: error.code,
    type: error.type
  });

  throw problem(
    502,
    "AI request failed. Check the backend terminal for details."
  );
}

    usage = response.usage || null;

    if (response.status !== "completed" || !response.output_text) {
      throw problem(502, "AI response was incomplete. Please try again.");
    }

    let reply;

    try {
      reply = JSON.parse(response.output_text);
    } catch {
      return finish(fallback(), "invalid_output", evidence);
    }

    if (
      !reply ||
      typeof reply.answer !== "string" ||
      !reply.answer.trim() ||
      typeof reply.follow_up !== "string" ||
      !["general", "professional", "emergency"].includes(reply.urgency) ||
      !Array.isArray(reply.source_ids) ||
      !reply.source_ids.every(id => typeof id === "string")
    ) {
      return finish(fallback(), "invalid_output", evidence);
    }

    if (reply.urgency === "emergency") {
      return finish(
        fixedReply("emergency"),
        "model_emergency",
        evidence
      );
    }

    if (
      variant === "rag" &&
      (
        !reply.source_ids.length ||
        reply.source_ids.some(
          id => !evidence.some(source => source.id === id)
        )
      )
    ) {
      return finish(fallback(), "citation_guard", evidence);
    }

    if (variant === "baseline") reply.source_ids = [];

    return finish(reply, "model", evidence);
  };
}