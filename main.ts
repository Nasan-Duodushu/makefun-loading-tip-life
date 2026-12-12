// A loading-screen tip for the level nobody gets to skip: adult life.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const tipParts = [
  "Tip: The laundry chair is now a save point",
  "everything on it is neither clean nor dirty, only paused.",
];
const tip = tipParts.join(" — ");

const wordCount = tip.replace(/[—:]/g, " ").split(/\s+/).filter(Boolean).length;
if (wordCount > 25) {
  throw new Error(`tip is ${wordCount} words; the cap is 25`);
}
if ((tip.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("tip must be exactly one sentence");
}

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, `${tip}\n`, "utf8");
console.log(`${wordCount} words: ${tip}`);
