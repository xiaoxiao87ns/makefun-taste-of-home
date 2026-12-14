import * as fs from "node:fs";
import * as path from "node:path";

// Final pick (v2): names the dish (Grandma's braised pork belly) and the single
// trick (finish with hot garlic oil over the rice — the oil, not more sauce),
// with a funny, mouth-watering payoff. 195 characters, within the 200-char gate.
const LINE =
  "Grandma's braised pork belly tastes like home because she finishes it with a spoon of hot garlic oil over the rice and declares 'eat now, philosophy later' — the trick is the oil, not more sauce.";

const outDir = path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to output/entry.txt`);
