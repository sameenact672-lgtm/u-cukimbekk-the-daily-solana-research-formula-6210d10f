import { mkdirSync, writeFileSync } from "node:fs";

const dailySolanaResearchEntry =
  "Each morning: check SOL flows, active addresses, DEX volume, validator health, unlocks, and developer commits; then write one bullish fact, one bearish fact, and what would change your mind.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${dailySolanaResearchEntry}\n`, "utf8");
console.log(dailySolanaResearchEntry);
