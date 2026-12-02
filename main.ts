// The Houseplant's Complaint, One Line
// Writes the plant's single text message to /output/entry.txt (UTF-8, 1-140 chars).
// Deterministic: fixed text, no network, no randomness, no timestamps.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I texted your mother. She waters her ferns twice a week. She's adopting me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
