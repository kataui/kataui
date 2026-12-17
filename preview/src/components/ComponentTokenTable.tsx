import { Stack } from "@kataui/react";
import { Fragment, type ReactNode } from "react";
import colorsCss from "../../../packages/tokens/styles/base/colors.css?raw";
import { PreviewTable } from "./PreviewTable.tsx";
import "./ComponentTokenTable.css";

/*
  The "Tokens" part of a component section, laid out like the component's tokens
  frame in Figma: one panel per mode. Each row group shows the component in one
  state on the left, and the tokens that state uses on the right.

  The Theme → Semantic → Primitive chains are read from the token CSS files
  themselves, so this table always matches the code.
*/

type Mode = "light" | "dark";

/** One state of a component: its example, and the tokens it uses (docs names). */
export interface TokenGroup {
  label: string;
  example: ReactNode;
  tokens: string[];
}

// ---------- Reading the token CSS ----------

const componentCss = import.meta.glob<string>("../../../packages/tokens/styles/components/*.css", {
  query: "?raw",
  import: "default",
  eager: true,
});

/** Every custom property in the token files: name (no --) → value, on one line. */
const declarations = new Map<string, string>();
for (const css of [colorsCss, ...Object.values(componentCss)]) {
  // Comments hold override examples that look like declarations, so drop them first.
  const code = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, name = "", value = ""] of code.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    declarations.set(
      name,
      value.replace(/\s+/g, " ").replace(/\(\s/g, "(").replace(/\s\)/g, ")").trim(),
    );
  }
}

/** color-neutral-alternate-20 → --color-neutral-alternate-20 for var(). */
const cssVariable = (name: string) => `--${name}`;

// Hyphens that belong inside one name segment, so they stay hyphens in the docs name.
const compounds = ["neutral-alternate", "focus-ring"];

/** button-color-neutral-focus-ring → button.color.neutral.focus-ring */
function docsName(name: string) {
  let docs = name.replaceAll("-", ".");
  for (const compound of compounds) {
    docs = docs.replaceAll(compound.replace("-", "."), compound);
  }
  return docs;
}

/** button.color.neutral.focus-ring → button-color-neutral-focus-ring */
const cssName = (docs: string) => docs.replaceAll(".", "-");

/** The two named colors used by the neutral scales. */
const isPrimitive = (name: string) => /^color-(sand|slate)$/.test(name);
/** Neutral aliases, their scale steps and the roles that use them. */
const isSemantic = (name: string) =>
  /^color-(neutral(-|$)|(background|foreground|border)-(light|dark)-)/.test(name);

/** Splits "a, f(b, c), d" at its top-level commas. */
function splitArguments(text: string) {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "(") depth++;
    if (text[i] === ")") depth--;
    if (text[i] === "," && depth === 0) {
      parts.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(text.slice(start).trim());
  return parts;
}

/**
  One step of a value in a mode: which token it points to, and at what opacity.
  light-dark(a, b) picks a or b. color-mix(in oklch, var(--x) 8%, transparent)
  is x at 8%.
*/
function step(value: string, mode: Mode): { next?: string; percent?: string } {
  const lightDark = /^light-dark\((.*)\)$/.exec(value);
  if (lightDark) {
    const [light = "", dark = ""] = splitArguments(lightDark[1] ?? "");
    return step(mode === "light" ? light : dark, mode);
  }
  const mix = /^color-mix\(in oklch, var\(--([\w-]+)\) ([\d.]+%), transparent\)$/.exec(value);
  if (mix) return { next: mix[1], percent: mix[2] };
  const scale = /^oklch\(from var\(--([\w-]+)\) [\d.]+ c h\)$/.exec(value);
  if (scale) return { next: scale[1] };
  const reference = /^var\(--([\w-]+)\)$/.exec(value);
  if (reference) return { next: reference[1] };
  return {};
}

/**
  Follows a theme token down to its primitive, in one mode:
  button.color.neutral.outline.foreground → color.foreground.strong
  → color.foreground.dark.strong → color.neutral-alternate.20
  → color.neutral-alternate → color.slate
*/
function resolve(token: string, mode: Mode) {
  const theme: string[] = [];
  const semantic: string[] = [];
  let primitive = "";
  let name: string | undefined = cssName(token);

  while (name) {
    const value = declarations.get(name);
    if (value === undefined) {
      theme.push(`${docsName(name)} (not found)`);
      break;
    }
    if (isPrimitive(name)) {
      primitive = docsName(name);
      break;
    }
    const { next, percent } = step(value, mode);
    const layer = isSemantic(name) ? semantic : theme;
    layer.push(percent ? `${docsName(name)} at ${percent}` : docsName(name));
    if (!next) {
      // A value this table doesn't know how to read: show it as it is.
      layer.push(value);
      break;
    }
    name = next;
  }

  return { theme: theme.join(" → "), semantic: semantic.join(" → "), primitive };
}

// ---------- The table ----------

/** Lets a long name wrap after any dot, as Figma's text does. Copying it gives the plain name. */
function Name({ children }: { children: string }) {
  return (
    <code>
      {children.split(".").map((part, index) => (
        <Fragment key={index}>
          {index > 0 && (
            <>
              .<wbr />
            </>
          )}
          {part}
        </Fragment>
      ))}
    </code>
  );
}

/**
  Column widths in px, as in the component's Figma tokens frame: Example, swatch,
  Theme, Semantic, Primitive. Shown as shares of the table's width.
  Button's are the default; Input, Textarea and Card have a wider Example column.
*/
const buttonColumns = [160, 48, 440, 412, 178];

function TokenTable({
  groups,
  mode,
  columns,
}: {
  groups: TokenGroup[];
  mode: Mode;
  columns: number[];
}) {
  const total = columns.reduce((sum, width) => sum + width, 0);
  return (
    <PreviewTable className="component-token-table">
      <colgroup>
        {columns.map((width, index) => (
          <col key={index} style={{ width: `${(width / total) * 100}%` }} />
        ))}
      </colgroup>
      <thead>
        <tr>
          <th>Example</th>
          <th></th>
          <th>Theme</th>
          <th>Semantic</th>
          <th>Primitive</th>
        </tr>
      </thead>
      {groups.map((group) => (
        <tbody key={group.label}>
          {group.tokens.map((token, index) => {
            const { theme, semantic, primitive } = resolve(token, mode);
            return (
              <tr key={token}>
                {index === 0 && (
                  <td className="component-token-example" rowSpan={group.tokens.length}>
                    {group.example}
                    <span className="component-token-label">{group.label}</span>
                  </td>
                )}
                <td>
                  <span
                    className="component-token-swatch"
                    style={{ background: `var(${cssVariable(cssName(token))})` }}
                  />
                </td>
                <td>
                  <Name>{theme}</Name>
                </td>
                <td>
                  <Name>{semantic}</Name>
                </td>
                <td>
                  <Name>{primitive}</Name>
                </td>
              </tr>
            );
          })}
        </tbody>
      ))}
    </PreviewTable>
  );
}

/** "Tokens", then a light mode panel and a dark mode panel. */
export function ComponentTokenTable({
  groups,
  columns = buttonColumns,
}: {
  groups: TokenGroup[];
  columns?: number[];
}) {
  return (
    <Stack gap={0.5}>
      <h4>Tokens</h4>
      <div className="panels">
        {(["light", "dark"] as const).map((mode) => (
          <div key={mode} className="panel" data-color-scheme={mode}>
            <h5>{mode === "light" ? "Light mode tokens" : "Dark mode tokens"}</h5>
            <TokenTable groups={groups} mode={mode} columns={columns} />
          </div>
        ))}
      </div>
    </Stack>
  );
}
