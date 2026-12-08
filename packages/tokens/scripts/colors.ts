/*
  Writes the comment after each primitive color in styles/base/colors.css:
    --color-neutral-warm-80: oklch(from var(--color-neutral-warm) 0.8 c h); /* oklch(0.8 0.005 85) · hsl(40 3.7% 73.9%) · #BFBDBA *\/

  Run:   npm run colors          rewrites the comments
         npm run colors:check    fails if they're out of date

  It only touches declarations in the "1. Primitive" section, and understands the
  three forms used there: oklch(L C H), var(--a, fallback) and oklch(from var(--a) L c h).
*/
import { readFileSync, writeFileSync } from "node:fs";
import { formatAll, type Oklch } from "./color-formats.ts";

const file = new URL("../styles/base/colors.css", import.meta.url);
const check = process.argv.includes("--check");

const css = readFileSync(file, "utf8");
const lines = css.split("\n");
const declaration = /^(\s*)(--[\w-]+):\s*([^;]+);.*$/;

// Which lines sit inside a multi-line /* comment */, so examples written in
// comments aren't mistaken for real declarations.
let open = false;
const inComment = lines.map((line) => {
  const startsInside = open;
  const start = line.lastIndexOf("/*");
  const end = line.lastIndexOf("*/");
  if (start > end) open = true;
  else if (end > start) open = false;
  return startsInside || line.trimStart().startsWith("/*");
});

// Every declared value, so references can be followed.
const values = new Map<string, string>();
lines.forEach((line, i) => {
  const match = declaration.exec(line);
  if (match && !inComment[i]) values.set(match[2]!, match[3]!.trim());
});

function resolve(value: string): Oklch {
  let match = /^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/.exec(value);
  if (match) return { l: Number(match[1]), c: Number(match[2]), h: Number(match[3]) };

  match = /^oklch\(from var\((--[\w-]+)\) ([\d.]+) c h\)$/.exec(value);
  if (match) {
    const base = resolveName(match[1]!);
    return { l: Number(match[2]), c: base.c, h: base.h };
  }

  // var(--a) or var(--a, fallback): use --a if it's declared, otherwise the fallback.
  match = /^var\((--[\w-]+)(?:,\s*(.+))?\)$/.exec(value);
  if (match) {
    if (values.has(match[1]!)) return resolveName(match[1]!);
    if (match[2]) return resolve(match[2]);
  }

  throw new Error(`colors.ts can't read this value: ${value}`);
}

function resolveName(name: string): Oklch {
  const value = values.get(name);
  if (value === undefined) throw new Error(`${name} isn't declared in colors.css`);
  return resolve(value);
}

let inPrimitive = false;
const output = lines.map((line, i) => {
  if (line.includes("1. Primitive")) inPrimitive = true;
  if (line.includes("2. Semantic")) inPrimitive = false;
  const match = declaration.exec(line);
  if (inPrimitive && !inComment[i] && !match && /^\s*--[\w-]+:/.test(line)) {
    throw new Error(
      `Keep each primitive color on one line, so its comment can be written:\n${line}`,
    );
  }
  if (!inPrimitive || !match || inComment[i]) return line;

  const [, indent, name, value] = match;
  const color = resolve(value!.trim());
  const { oklch, hsl, hex } = formatAll(color);
  const comment = `${oklch} · ${hsl} · ${hex}`;
  return `${indent}${name}: ${value!.trim()}; /* ${comment} */`;
});

const result = output.join("\n");

if (check) {
  if (result !== css) {
    console.error("The color comments in colors.css are out of date. Run: npm run colors");
    process.exit(1);
  }
  console.log("The color comments in colors.css are up to date.");
} else {
  writeFileSync(file, result);
  console.log(result === css ? "colors.css: no changes." : "colors.css: comments updated.");
}
