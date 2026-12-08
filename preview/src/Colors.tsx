import { useEffect, useRef, useState } from "react";
import { formatAll } from "../../packages/tokens/scripts/color-formats.ts";

const steps = [99, 96, 92, 86, 80, 72, 64, 56, 48, 42, 36, 30, 25, 20, 15];
const bases = ["--color-neutral-warm", "--color-neutral-cool"];
const scales = [
  { title: "Warm scale", tokens: steps.map((step) => `--color-neutral-warm-${step}`) },
  { title: "Cool scale", tokens: steps.map((step) => `--color-neutral-cool-${step}`) },
];

type Formats = { oklch: string; hsl: string; hex: string };

/*
  Shows colors with their OKLCH · HSL · hex values, read from the page itself:
  each swatch is painted with its token, then the browser says what color it
  ended up as. So the numbers are always the live ones, including overrides.
*/
function ColorTable({ tokens }: { tokens: string[] }) {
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
    <table ref={table}>
      <thead>
        <tr>
          <th></th>
          <th>token</th>
          <th>OKLCH</th>
          <th>HSL</th>
          <th>hex</th>
        </tr>
      </thead>
      <tbody>
        {tokens.map((token) => (
          <tr key={token}>
            <td>
              <span className="swatch" data-token={token} style={{ background: `var(${token})` }} />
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
    </table>
  );
}

export function Colors() {
  return (
    <section>
      <h2>Colors</h2>

      <h3>Neutral bases</h3>
      <p className="note">Each scale below is built from one of these.</p>
      <ColorTable tokens={bases} />

      {scales.map((scale) => (
        <div key={scale.title} className="block">
          <h3>{scale.title}</h3>
          <ColorTable tokens={scale.tokens} />
        </div>
      ))}
    </section>
  );
}
