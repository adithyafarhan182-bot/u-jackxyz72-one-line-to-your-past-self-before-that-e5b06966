// One line to my past self, seconds before that trade.
// The whole entry is the sentence below: specific enough to be
// unmistakably about that night, and sharp enough to stop the click.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It's 3:12 a.m. — that 50x long you're about to open liquidates 0.4% below entry, and the green candle you just screenshotted for the group chat is the exact top. Close the app; keep the rent money.";

// Gate sanity: exactly one line, 1–280 characters, before writing.
if (line.includes("\n") || line.length < 1 || line.length > 280) {
  throw new Error(`entry line out of bounds: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
