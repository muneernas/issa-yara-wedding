// Usage: node scripts/make-links.mjs scripts/guests.csv https://muneernas.github.io/issa-yara-wedding/
// guests.csv: one row per invitation ->  Name,Seats   (UTF-8)
import { readFileSync } from "node:fs";

const [file = "scripts/guests.example.csv", base = "https://muneernas.github.io/issa-yara-wedding/"] =
  process.argv.slice(2);

const rows = readFileSync(file, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
for (const row of rows) {
  const i = row.lastIndexOf(",");
  const name = row.slice(0, i).trim();
  const seats = parseInt(row.slice(i + 1), 10);
  if (!name || !(seats >= 1)) continue;
  console.log(`${name}\t${seats}\t${base}?name=${encodeURIComponent(name)}&seats=${seats}`);
}
