import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse, written in app-store-listing voice so it reads as a pitch first and a joke second.
const excuse =
  "RunLate: the app that explains why you're late. One tap, one believable lie. Download it now; I'd have been on time, but I was busy writing this excuse.";

if (excuse.length > 160) throw new Error(`excuse too long: ${excuse.length}`);

// The grader reads /output/entry.txt; OUT_DIR lets me try it locally without root.
const outDir = process.env.OUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse, "utf8");
