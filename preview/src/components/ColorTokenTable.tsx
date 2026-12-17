import { useEffect, useRef, useState } from "react";
import { formatAll } from "../../../packages/tokens/scripts/color-formats.ts";
import { PreviewTable } from "./PreviewTable.tsx";
import "./ColorTokenTable.css";

type Formats = { oklch: string; hsl: string; hex: string };

/** color.neutral-alternate.99 → --color-neutral-alternate-99 */
function cssVariable(token: string) {
  return `--${token.replaceAll(".", "-")}`;
}

/*
  Takes token names such as color.neutral.99 as written in Figma and the docs.
  Shows colors with their OKLCH · HSL · hex values, read from the page itself:
  each swatch is painted with its token, then the browser says what color it
  ended up as. So the numbers are always the live ones, including overrides.
*/
export function ColorTokenTable({ tokens }: { tokens: string[] }) {
  const table = useRef<HTMLTableElement>(null);
  const [values, setValues] = useState<Record<string, Formats>>({});

  useEffect(() => {
    const found: Record<string, Formats> = {};
    for (const swatch of table.current!.querySelectorAll<HTMLElement>("[data-token]")) {
      const color = getComputedStyle(swatch).backgroundColor;
      const match = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/.exec(color);
      if (match) {
        found[swatch.dataset.token!] = formatAll({
          l: Number(match[1]),
          c: Number(match[2]),
          h: Number(match[3]),
        });
      }
    }
    setValues(found);
  }, []);

  return (
    <PreviewTable className="color-token-table" ref={table}>
      <thead>
        <tr>
          <th></th>
          <th>Token</th>
          <th>OKLCH</th>
          <th>HSL</th>
          <th>Hex</th>
        </tr>
      </thead>
      <tbody>
        {tokens.map((token) => (
          <tr key={token}>
            <td>
              <span
                className="swatch"
                data-token={token}
                style={{ background: `var(${cssVariable(token)})` }}
              />
            </td>
            <td>
              <code>{token}</code>
            </td>
            <td>{values[token]?.oklch}</td>
            <td>{values[token]?.hsl}</td>
            <td>{values[token]?.hex}</td>
          </tr>
        ))}
      </tbody>
    </PreviewTable>
  );
}
