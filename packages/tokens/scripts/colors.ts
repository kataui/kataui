/*
  Writes the default OKLCH, HSL and hex values for the primitives, neutral
  aliases and scale steps in styles/base/colors.css.

  Run:   npm run colors          rewrites the comments
         npm run colors:check    checks comments and required token references

  Handles oklch(L C H), var(--a) with an optional fallback and oklch(from var(--a) L c h).
*/
import { globSync, readFileSync, writeFileSync } from "node:fs";
import { formatAll, type Oklch } from "./color-formats.ts";

const styles = new URL("../styles/", import.meta.url);
const file = new URL("base/colors.css", styles);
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

const output = lines.map((line, i) => {
  // Primitives have literal OKLCH values. Neutral aliases and steps refer to other colors.
  const isPrimitive = /^\s*--color-[\w-]+:\s*oklch\((?!\s*from\b)/.test(line);
  const isNeutral = /^\s*--color-neutral(?:-alternate)?(?:-\d+)?:/.test(line);
  if (inComment[i] || (!isPrimitive && !isNeutral)) return line;

  const match = declaration.exec(line);
  if (!match) {
    throw new Error(`Keep each color on one line, so its comment can be written:\n${line}`);
  }

  const [, indent, name, value] = match;
  const color = resolve(value!.trim());
  const { oklch, hsl, hex } = formatAll(color);
  const comment = `${oklch} · ${hsl} · ${hex}`;
  return `${indent}${name}: ${value!.trim()}; /* ${comment} */`;
});

const result = output.join("\n");

// Check both branches of light-dark() and aliases across component files.
// A var() with a fallback can safely refer to an undeclared custom property.
function checkReferences() {
  const declared = new Set<string>();
  const references = new Map<string, Set<string>>();
  for (const path of globSync("**/*.css", { cwd: styles })) {
    const source = readFileSync(new URL(path, styles), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const [, name] of source.matchAll(/(--[\w-]+)\s*:/g)) declared.add(name!);
    const required = source.matchAll(/var\(\s*(--[\w-]+)\s*\)/g);
    references.set(path, new Set(Array.from(required, (match) => match[1]!)));
  }

  for (const [path, names] of references) {
    for (const name of names) {
      if (declared.has(name)) continue;
      console.error(`styles/${path} references undefined token ${name}`);
      process.exitCode = 1;
    }
  }
}

if (check) {
  checkReferences();
  if (result !== css) {
    console.error("The color comments in colors.css are out of date. Run: npm run colors");
    process.exitCode = 1;
  }
  if (!process.exitCode) {
    console.log("Color comments are up to date and all required token references resolve.");
  }
} else {
  writeFileSync(file, result);
  console.log(result === css ? "colors.css: no changes." : "colors.css: comments updated.");
}
