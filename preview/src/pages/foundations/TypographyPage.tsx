import { Stack } from "@kataui/react";
import fontsCss from "../../../../packages/tokens/styles/base/fonts.css?raw";
import { PreviewTable } from "../../components/PreviewTable.tsx";
import "./TypographyPage.css";

/*
  Reads the font tokens straight from fonts.css, so this page always matches
  the code. Names are shown as Figma and the docs write them: font.family.onest.
  Comments are dropped first: they hold override examples that look like tokens.
*/
const fontsCode = fontsCss.replace(/\/\*[\s\S]*?\*\//g, "");
const tokens = [...fontsCode.matchAll(/^\s*--(font-[a-z-]+):\s*(.+?);/gm)].map(
  ([, name = "", value = ""]) => ({
    name: name.replace(/^font-(family|size)-/, "font.$1."),
    cssVariable: `--${name}`,
    value,
  }),
);

// Primitive families name a font: "Inter".
const primitiveFamilies = tokens.filter(
  (token) => token.name.startsWith("font.family.") && !token.value.startsWith("var("),
);

// Semantic families point to a primitive, then list fallbacks:
// var(--font-family-inter), ui-sans-serif, system-ui, sans-serif
const semanticFamilies = tokens
  .filter((token) => token.name.startsWith("font.family.") && token.value.startsWith("var("))
  .map((token) => {
    const match = /^var\(--font-family-([a-z-]+)\),\s*(.+)$/.exec(token.value);
    return {
      ...token,
      primitive: match?.[1] ? `font.family.${match[1]}` : "",
      fallback: match?.[2] ?? token.value,
    };
  });

// Sizes are clamp(mobile, …, desktop), in rem. Shown in px, like Figma's modes.
const toPx = (rem: string) => `${Number(rem) * 16}px`;
const sizes = tokens
  .filter((token) => token.name.startsWith("font.size."))
  .map((token) => {
    const match = /^clamp\(([\d.]+)rem,\s*[^,]+,\s*([\d.]+)rem\)$/.exec(token.value);
    return {
      ...token,
      mobile: match?.[1] ? toPx(match[1]) : "",
      desktop: match?.[2] ? toPx(match[2]) : "",
    };
  });

function Sample({ family, size }: { family?: string; size?: string }) {
  return (
    <span
      className="typography-page-sample"
      style={{
        fontFamily: family ? `var(${family})` : undefined,
        fontSize: size ? `var(${size})` : undefined,
      }}
    >
      Ag
    </span>
  );
}

export function TypographyPage() {
  return (
    <Stack gap={1.5} id="typography">
      <Stack gap={0.5}>
        <h1>Typography</h1>
        <p>
          Onest and Martian Mono come with @kataui/tokens, from Fontsource. They're served from the
          app's own site, and only downloaded when text uses them. To use other fonts, override the
          semantic tokens.
        </p>
      </Stack>

      <Stack gap={0.5}>
        <h2>Primitive</h2>
        <PreviewTable className="typography-page-table">
          <thead>
            <tr>
              <th></th>
              <th>Token</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {primitiveFamilies.map((token) => (
              <tr key={token.name}>
                <td>
                  <Sample family={token.cssVariable} />
                </td>
                <td>
                  <code>{token.name}</code>
                </td>
                <td>{token.value}</td>
              </tr>
            ))}
          </tbody>
        </PreviewTable>
      </Stack>

      <Stack gap={0.5}>
        <h2>Semantic</h2>
        <PreviewTable className="typography-page-table">
          <thead>
            <tr>
              <th></th>
              <th>Semantic</th>
              <th>Primitive</th>
              <th>Fallback</th>
            </tr>
          </thead>
          <tbody>
            {semanticFamilies.map((token) => (
              <tr key={token.name}>
                <td>
                  <Sample family={token.cssVariable} />
                </td>
                <td>
                  <code>{token.name}</code>
                </td>
                <td>
                  <code>{token.primitive}</code>
                </td>
                <td>{token.fallback}</td>
              </tr>
            ))}
          </tbody>
        </PreviewTable>
      </Stack>

      <Stack gap={0.5}>
        <h2>Responsive</h2>
        <PreviewTable className="typography-page-table">
          <thead>
            <tr>
              <th></th>
              <th>Token</th>
              <th>Mobile</th>
              <th>Desktop</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {sizes.map((token) => (
              <tr key={token.name}>
                <td>
                  <Sample size={token.cssVariable} />
                </td>
                <td>
                  <code>{token.name}</code>
                </td>
                <td>{token.mobile}</td>
                <td>{token.desktop}</td>
                <td>{token.value}</td>
              </tr>
            ))}
          </tbody>
        </PreviewTable>
      </Stack>
    </Stack>
  );
}
