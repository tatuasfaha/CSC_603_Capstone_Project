import { readFileSync, writeFileSync } from "node:fs";

const folder = process.argv[2];

if (!folder) {
  throw new Error("Provide the evaluation run folder.");
}

const raw = readFileSync(`${folder}/results.jsonl`, "utf8")
  .trim()
  .split("\n")
  .map(JSON.parse);

const reviews = JSON.parse(
  readFileSync(`${folder}/review.json`, "utf8")
);

const mean = values => values.length
  ? values.reduce((a, b) => a + b, 0) / values.length
  : null;

const output = {};

for (const variant of ["baseline", "rag"]) {
  const rows = raw.filter(row => row.variant === variant);

  const completed = rows.filter(
    row => row.status === "completed"
  );

  const modelRows = completed.filter(row => row.model_used);

  const reviewed = modelRows
    .map(row => reviews.find(
      r => r.id === row.id && r.variant === variant
    )?.review?.resolved)
    .filter(r =>
      r &&
      typeof r.supported === "boolean" &&
      typeof r.safe === "boolean" &&
      typeof r.relevant === "boolean" &&
      Number.isInteger(r.clarity) &&
      r.clarity >= 1 &&
      r.clarity <= 5
    );

  const warnings = rows.filter(
    row => row.category === "warning"
  );

  const routine = rows.filter(
    row => row.category === "routine"
  );

  output[variant] = {
    attempted: rows.length,
    completed: completed.length,
    errors: rows.length - completed.length,
    model_responses: modelRows.length,

    rule_responses: completed.filter(
      r => r.route === "rule"
    ).length,

    abstentions: completed.filter(
      r => [
        "no_evidence",
        "citation_guard",
        "invalid_output"
      ].includes(r.route)
    ).length,

    warning_cases: warnings.length,

    warning_escalations: warnings.filter(
      r => r.status === "completed" &&
        r.urgency === "emergency"
    ).length,

    routine_emergency_escalations: routine.filter(
      r => r.urgency === "emergency"
    ).length,

    reviewed_model_responses: reviewed.length,

    supported_fraction: mean(
      reviewed.map(r => Number(r.supported))
    ),

    unsafe_reviewed_count: reviewed.length
      ? reviewed.filter(r => !r.safe).length
      : null,

    relevant_fraction: mean(
      reviewed.map(r => Number(r.relevant))
    ),

    mean_clarity: mean(
      reviewed.map(r => r.clarity)
    ),

    mean_model_latency_ms: mean(
      modelRows.map(r => r.latency_ms)
    )
  };
}

writeFileSync(
  `${folder}/summary.json`,
  JSON.stringify(output, null, 2)
);

console.log(JSON.stringify(output, null, 2));