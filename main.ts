// One Emoji, One Dream Vacation — entry: 🗻 (Mt. Fuji at sunrise,
// the dream trip is a slow climb and a dawn summit view.)
import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const entry = "🗻\n";

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUTPUT_DIR, "entry.txt"), entry, "utf8");
console.log("wrote entry.txt");
