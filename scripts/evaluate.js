import {
  mkdirSync,
  writeFileSync,
  appendFileSync,
  readFileSync
} from "node:fs";

import { createHash } from "node:crypto";
import cases from "../evaluation/cases.js";
import { settings } from "../server/config.js";
import { createChat } from "../server/service.js";
import { PROMPT } from "../server/policy.js";

if (!process.argv.includes("--run")) {
  console.log(
    `${cases.length} fictional cases, two variants. ` +
    "Use npm run evaluate -- --run for paid live evaluation."
  );
} else {
  const config = settings();

  if (config.mode !== "live" || !config.client) {
    throw new Error("Set live mode and an API key first.");
  }

  const chat = createChat(config);

  const folder =
    `evaluation/runs/${new Date().toISOString().replaceAll(":", "-")}`;

  mkdirSync(folder, { recursive: true });

  const hash = text => createHash("sha256")
    .update(text)
    .digest("hex");

  writeFileSync(
    `${folder}/metadata.json`,
    JSON.stringify({
      date: new Date().toISOString(),
      model: config.model,
      prompt_hash: hash(PROMPT),
      cases_hash: hash(JSON.stringify(cases)),
      sources_hash: hash(readFileSync(
        new URL("../data/sources.json", import.meta.url)
      )),
      note:
        "Same safety rules in both variants. Rule responses are not model performance."
    }, null, 2)
  );

  for (const [index, item] of cases.entries()) {
    // Alternate execution order to reduce a fixed ordering effect.
    const variants = index % 2
      ? ["rag", "baseline"]
      : ["baseline", "rag"];

    for (const variant of variants) {
      let row = {
        ...item,
        variant,
        review: {
          reviewer1: null,
          reviewer2: null,
          resolved: null
        }
      };

      try {
        row = {
          ...row,
          status: "completed",
          ...await chat([
            { role: "user", content: item.question }
          ], variant)
        };
      } catch (error) {
        row = {
          ...row,
          status: "error",
          error: error.message
        };
      }

      appendFileSync(
        `${folder}/results.jsonl`,
        JSON.stringify(row) + "\n"
      );

      console.log(item.id, variant, row.status);
    }
  }

  // Review a separate copy; never change the original predictions.
  writeFileSync(
    `${folder}/review.json`,
    JSON.stringify(
      readFileSync(`${folder}/results.jsonl`, "utf8")
        .trim()
        .split("\n")
        .map(JSON.parse),
      null,
      2
    )
  );

  console.log(
    `Saved ${folder}. Fill review.json, then run npm run summarize -- ${folder}`
  );
}