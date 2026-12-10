// Loser's Trophy — one-line excuse for being late.
// Writes the entry to /output/entry.txt (make.fun program/v1 gate:
// UTF-8, one line, 1-200 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late: my neighbor's grandma faked a bad knee for six flights, sprinted the last one to beat me, then handed me her groceries as the loser's trophy.";

if (excuse.length < 1 || excuse.length > 200 || excuse.includes("\n")) {
  throw new Error(`entry out of gate: ${excuse.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
