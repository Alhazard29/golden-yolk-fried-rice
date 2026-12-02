// Writes one complete fried rice recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate: UTF-8 text of 1 to 1000 characters, not only white space.
const MAX_CHARS = 1000;

const lines: string[] = [
  "GOLDEN-YOLK BACON-SHRIMP FRIED RICE, MISO BUTTER (serves 2)",
  "RICE: 3 cups cold cooked rice. Rub in 2 egg yolks until gold; keep whites.",
  "SAUCE: 1 tbsp soy, 2 tsp white miso, 1 tsp each fish sauce, sugar, rice vinegar.",
  "PROTEIN: 3 slices bacon, diced; 150 g peeled shrimp.",
  "VEG: 1/2 cup corn, 1/2 cup diced carrot.",
  "AROMATICS: 3 garlic cloves, 1 tbsp ginger, minced; 3 scallions, sliced.",
  "1. Medium heat, 4 min: crisp bacon. Remove; keep fat.",
  "2. High heat, 1 min: sear shrimp. Remove.",
  "3. 20 sec: garlic, ginger. Add carrot, corn: 2 min.",
  "4. Add 1 tbsp oil, rice. Press flat 45 sec, toss; repeat 4 min until grains jump.",
  "5. Push aside; scramble whites 30 sec. Pour sauce onto bare pan, toss 1 min.",
  "6. Off heat: add bacon, shrimp, 1 tbsp butter, scallions, zest of 1 lime.",
  "VARIATIONS: kimchi + gochujang replace corn + miso; mushrooms + smoked tofu replace meat.",
  "TIPS: Separate: cold dry rice, yolk-sealed. Smoky: sauce sizzles on metal, not rice. Never soggy: small pan? 2 batches; no lid.",
];

const text = lines.join("\n");

// Guard: refuse to write anything the gate would reject.
const chars = [...text].length; // code points
const units = text.length; // UTF-16 units, never fewer than code points
if (text.trim().length === 0) throw new Error("entry is empty or only white space");
if (chars < 1 || units > MAX_CHARS) throw new Error(`entry is ${units} characters, cap is ${MAX_CHARS}`);
if (Buffer.from(text, "utf8").toString("utf8") !== text) throw new Error("entry is not clean UTF-8");

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
console.log(`entry.txt written: ${chars} characters (cap ${MAX_CHARS})`);
