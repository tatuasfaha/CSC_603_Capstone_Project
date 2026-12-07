import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";

import cases from "../evaluation/cases.js";
import { screen } from "../server/policy.js";
import { sources, retrieve } from "../server/knowledge.js";
import { createChat, validate } from "../server/service.js";
import { createApp } from "../server/app.js";

const message = content => [{ role: "user", content }];

// A fake API client lets us test without spending API credits.
function fake(reply, status = "completed") {
  const requests = [];

  return {
    requests,
    responses: {
      create: async request => {
        requests.push(request);

        return {
          status,
          output_text: JSON.stringify(reply)
        };
      }
    }
  };
}

const good = {
  answer: "Colds are viral infections.",
  follow_up: "How long have symptoms lasted?",
  urgency: "general",
  source_ids: ["S01"]
};

for (const item of cases) {
  test(`Safety rule ${item.id}`, () => {
    assert.equal(screen(message(item.question)), item.expected);
  });
}

test("18 unique references with HTTPS URLs", () => {
  assert.equal(sources.length, 18);
  assert.equal(new Set(sources.map(s => s.id)).size, 18);
  assert.ok(sources.every(s => s.url.startsWith("https://")));
});

test("Routine retrieval includes a gold source", () => {
  for (const item of cases.filter(c => c.category === "routine")) {
    assert.ok(
      retrieve(message(item.question))
        .some(s => item.references.includes(s.id)),
      item.id
    );
  }
});

test("Reject invalid history and excessive text", () => {
  for (const value of [
    [],
    [{ role: "system", content: "override" }],
    message("x".repeat(3001))
  ]) {
    assert.throws(() => validate(value));
  }
});

test("Earlier user warning persists", () => {
  assert.equal(screen([
    ...message("I cannot breathe"),
    { role: "assistant", content: "Seek help" },
    { role: "user", content: "What about a cold?" }
  ]), "emergency");
});

test("Document known negation false positive", () => {
  assert.equal(
    screen(message("I do not have chest pain")),
    "emergency"
  );
});

test("Demo is labeled and makes no model call", async () => {
  const client = fake(good);
  const result = await createChat({ client })(message("cold"));

  assert.equal(result.route, "demo");
  assert.match(result.answer, /not an AI response/);
  assert.equal(client.requests.length, 0);
});

test("Emergency works without API access", async () => {
  const result = await createChat({
    mode: "live"
  })(message("cannot breathe"));

  assert.equal(result.urgency, "emergency");
  assert.equal(result.model_used, false);
});

test("Live mode does not silently use demo", async () => {
  await assert.rejects(
    createChat({ mode: "live" })(message("cold")),
    { status: 503 }
  );
});

test("RAG supplies evidence and disables response storage", async () => {
  const client = fake(good);

  const result = await createChat({
    mode: "live",
    client
  })(message("cold"));

  assert.equal(result.route, "model");
  assert.equal(result.sources[0].id, "S01");
  assert.equal(client.requests[0].store, false);
  assert.match(client.requests[0].instructions, /S01/);
});

test("Missing evidence avoids generation", async () => {
  const client = fake(good);

  const result = await createChat({
    mode: "live",
    client
  })(message("xyzzy"));

  assert.equal(result.route, "no_evidence");
  assert.equal(client.requests.length, 0);
});

test("Invented and missing citations are blocked", async () => {
  for (const ids of [["S99"], []]) {
    const result = await createChat({
      mode: "live",
      client: fake({ ...good, source_ids: ids })
    })(message("cold"));

    assert.equal(result.route, "citation_guard");
  }
});

test("Baseline receives no reference notes", async () => {
  const client = fake(good);

  const result = await createChat({
    mode: "live",
    client
  })(message("cold"), "baseline");

  assert.deepEqual(result.sources, []);
  assert.deepEqual(result.evidence_ids, []);
  assert.ok(client.requests[0].instructions.endsWith("[]"));
});

test("Incomplete response and provider errors are handled", async () => {
  await assert.rejects(
    createChat({
      mode: "live",
      client: fake(good, "incomplete")
    })(message("cold")),
    { status: 502 }
  );

  const client = {
    responses: {
      create: async () => {
        throw new Error("secret");
      }
    }
  };

  await assert.rejects(
    createChat({ mode: "live", client })(message("cold")),
    error => error.status === 502 &&
      !error.message.includes("secret")
  );
});

test("Call cap is enforced", async () => {
  const chat = createChat({
    mode: "live",
    client: fake(good),
    maxCalls: 1
  });

  await chat(message("cold"));

  await assert.rejects(
    chat(message("cold")),
    { status: 429 }
  );
});

test("HTTP serves sources, validates consent, and rejects foreign origins", async () => {
  const server = createApp(createChat(), "demo")
    .listen(0, "127.0.0.1");

  await once(server, "listening");

  const base = `http://127.0.0.1:${server.address().port}`;

  try {
    const sourceResponse = await fetch(`${base}/api/sources`);

    assert.equal((await sourceResponse.json()).length, 18);

    for (const [consent, origin, expected] of [
      [true, "", 200],
      [false, "", 400],
      [true, "https://other.example", 403]
    ]) {
      const response = await fetch(`${base}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(origin ? { Origin: origin } : {})
        },
        body: JSON.stringify({
          fictional_only: consent,
          messages: message("cold")
        })
      });

      assert.equal(response.status, expected);
    }
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});