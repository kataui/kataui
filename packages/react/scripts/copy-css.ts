// Copies every component's CSS file into dist/, next to its compiled .js file.
import { cpSync, globSync } from "node:fs";

for (const file of globSync("components/**/*.css")) {
  cpSync(file, `dist/${file}`);
  console.log(`copied ${file}`);
}
