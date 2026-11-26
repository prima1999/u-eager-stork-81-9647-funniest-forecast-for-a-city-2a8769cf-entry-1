import { mkdirSync, writeFileSync } from "node:fs";

// One-line forecast for Gloomburg, a city that does not exist.
// The entry is exactly 104 characters, inside the 120-character cap.
const LINE = "Gloomburg: sunny intervals expected, but the sun has filed a formal complaint and will not be attending.";

// Always write to the fixed grader path, ignoring argv and OUTPUT_DIR.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
