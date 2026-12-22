// The excuse in one breath: bin-bag chaos, an elbow reply, and an apology delivered to entirely the wrong inbox.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Your text landed while I was wrestling a leaking bin bag, so I replied with my elbow and apologised to the council.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} is outside the 1-200 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
