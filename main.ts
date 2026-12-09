// ETH Tomorrow: Sharpest Price Call Wins — make.fun entry.
// Spot check before writing (2026-12-09 morning CST): ETH near $1,428,
// down on the day after a $1,407-$1,467 range, so this calls an oversold
// bounce rather than chasing the slide, with one exact invalidation.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const call =
  "ETH rebounds 2.8% tomorrow to $1,468 (range $1,410-$1,485, 58% confidence) as oversold shorts cover into spot-ETF dip-buying; invalid on an hourly close below $1,398.";

// Gate from the kit rules: UTF-8 text of 1 to 240 characters.
if (call.length < 1 || call.length > 240) {
  throw new Error(`ETH call is ${call.length} chars, outside 1-240`);
}
if (call.includes("\n") || call.trim() !== call) {
  throw new Error("ETH call must be one trimmed line");
}
console.log(`Gate check passed: ${call.length} chars.`);

// Structure: direction, target, range, confidence, catalyst, invalidation.
for (const required of ["rebounds", "$1,468", "58% confidence", "spot-ETF", "below $1,398"]) {
  if (!call.includes(required)) {
    throw new Error(`ETH call is missing ${required}`);
  }
}
console.log("Structure check passed: call, catalyst and invalidation present.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(call);
