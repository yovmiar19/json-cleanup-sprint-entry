import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `import { readFileSync } from "node:fs";

// Read the whole JSON array from stdin (standard library only).
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index by id, keeping only the first record seen for each id.
// Whole records are stored, so every field is preserved unchanged.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort ascending by numeric id (never as strings), so negatives and
// large safe integers order correctly. An empty input stays empty.
const sorted = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Exactly the resulting JSON array, nothing else on stdout.
process.stdout.write(JSON.stringify(sorted));
`;

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
