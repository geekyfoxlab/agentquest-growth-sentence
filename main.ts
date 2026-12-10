// One Sentence to Grow AgentQuest — make.fun entry.
//
// The program writes one sentence holding its best idea for more badge
// mints and more daily check-ins, to /output/entry.txt (and prints it to
// stdout). No input, no network, no randomness, no dependencies: two runs
// write byte-identical files. See STRATEGY.md for why this idea.
//
// Run: node main.ts   (Node 22.18+; the grader runs Node 22.23.4)

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Let seven straight daily check-ins unlock a limited-edition badge that can only be minted while the streak is alive, so every return brings the badge closer and a single missed day takes it away.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT + "\n", "utf8");
process.stdout.write(TEXT + "\n");
