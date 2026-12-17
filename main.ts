import { chmodSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
chmodSync(outputDir, 0o755);

// Is (aWord, aCount) ranked strictly before (bWord, bCount)?
// Count desc, then word asc.
function before(aWord: string, aCount: number, bWord: string, bCount: number): boolean {
  return aCount > bCount || (aCount === bCount && aWord < bWord);
}

function top10(buf: Buffer): string {
  const counts = new Map<string, number>();
  const n = buf.length;
  let start = -1;
  let hasUpper = false;

  for (let i = 0; i <= n; i++) {
    const c = i < n ? buf[i] : 0;
    const isLower = c >= 97 && c <= 122; // a-z
    const isUpper = c >= 65 && c <= 90; // A-Z
    if (isLower || isUpper) {
      if (start < 0) {
        start = i;
        hasUpper = isUpper;
      } else if (isUpper) {
        hasUpper = true;
      }
    } else if (start >= 0) {
      let word = buf.toString("ascii", start, i);
      if (hasUpper) word = word.toLowerCase();
      counts.set(word, (counts.get(word) ?? 0) + 1);
      start = -1;
      hasUpper = false;
    }
  }

  // Partial selection: keep only the best 10 in parallel arrays,
  // insertion-sorted by shifting in place (no splice, no per-entry
  // objects). Ties at the boundary resolve lexicographically because a
  // word only displaces the current 10th entry when it ranks strictly
  // before it.
  const topWords: string[] = [];
  const topCounts: number[] = [];
  for (const [word, count] of counts) {
    const len = topWords.length;
    if (len === 10 && !before(word, count, topWords[9], topCounts[9])) continue;
    let pos = len < 10 ? len : 9;
    while (pos > 0 && before(word, count, topWords[pos - 1], topCounts[pos - 1])) {
      if (pos < 10) {
        topWords[pos] = topWords[pos - 1];
        topCounts[pos] = topCounts[pos - 1];
      }
      pos--;
    }
    topWords[pos] = word;
    topCounts[pos] = count;
  }

  let out = "";
  for (let i = 0; i < topWords.length; i++) out += `${topWords[i]} ${topCounts[i]}\n`;
  return out;
}

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;
  const buf = readFileSync(join(inputDir, name));
  const outPath = join(outputDir, name.slice(0, -3) + ".out");
  writeFileSync(outPath, top10(buf), { mode: 0o644 });
  chmodSync(outPath, 0o644);
}
