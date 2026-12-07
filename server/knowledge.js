import { readFileSync } from "node:fs";

export const sources = JSON.parse(readFileSync(
  new URL("../data/sources.json", import.meta.url), "utf8"
));

const byId = new Map(sources.map(source => [source.id, source]));

export function publicSources(ids) {
  return [...new Set(ids)].filter(id => byId.has(id)).map(id => {
    const { title, url } = byId.get(id);
    return { id, title, url };
  });
}

function words(text) {
  return text.toLowerCase().match(/[a-z0-9]+/g) || [];
}

// Match complete keywords. Longer phrases receive more weight.
export function retrieve(messages) {
  const users = messages.filter(message => message.role === "user");

  const latest = ` ${words(users.at(-1).content).join(" ")} `;

  const earlier = ` ${
    words(users.slice(0, -1).map(m => m.content).join(" ")).join(" ")
  } `;

  return sources.map(source => {
    let score = 0;

    for (const keyword of source.keywords) {
      const tokens = words(keyword);
      const phrase = ` ${tokens.join(" ")} `;

      if (latest.includes(phrase)) score += tokens.length * 3;
      if (earlier.includes(phrase)) score += tokens.length;
    }

    return { ...source, score };
  })
    .filter(source => source.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
    .slice(0, 4);
}