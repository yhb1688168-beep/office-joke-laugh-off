// One-Line Office Joke Laugh-Off — one short joke about office life, up to 200 chars.
// The program writes the joke to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "Our team building exercise was trust falls, which is ironic, because the only person anyone here trusts is the one who knows the Wi-Fi password.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
