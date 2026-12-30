import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const closingFor: Record<string, string> = { "(": ")", "[": "]", "{": "}" };

function isBalanced(line: string): boolean {
  const stack: string[] = [];
  for (const ch of line) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(closingFor[ch]);
    } else if (ch === ")" || ch === "]" || ch === "}") {
      if (stack.pop() !== ch) return false;
    }
  }
  return stack.length === 0;
}

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync(inputDir + "/" + name, "utf8");
  const lines = text.split("\n");
  lines.pop();
  const verdicts = lines.map((line) => String(isBalanced(line)));
  writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), verdicts.join("\n") + "\n");
}
