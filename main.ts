import { writeFileSync, mkdirSync } from "node:fs";

// One original office-life joke, a single sentence under 200 characters.
const joke =
  "The fire drill is the only meeting where everyone shows up on time, leaves together, and nobody asks if it could have been an email.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
