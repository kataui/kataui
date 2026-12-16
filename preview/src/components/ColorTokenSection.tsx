import { Stack } from "@kataui/react";
import colorsCss from "../../../packages/tokens/styles/base/colors.css?raw";
import { ColorTokenTable } from "./ColorTokenTable.tsx";

// Both scales use the same steps, in the order declared in colors.css.
const steps = Array.from(colorsCss.matchAll(/^\s*--color-neutral-(\d+):/gm), ([, step]) => step);
const scales = [
  { title: "Neutral scale", base: "color.neutral" },
  { title: "Alternate neutral scale", base: "color.neutral-alternate" },
];

export function ColorTokenSection() {
  return (
    <Stack gap={1.5} id="colors">
      <Stack gap={0.5}>
        <h3>Colors</h3>
        <h4>Primitive colors</h4>
        <ColorTokenTable tokens={["color.sand", "color.slate"]} />
      </Stack>

      <Stack gap={0.5}>
        <h4>Base colors</h4>
        <p>
          Each scale keeps its base color’s chroma and hue. Step 96, for example, has 96.5% OKLCH
          lightness.
        </p>
        <ColorTokenTable tokens={scales.map((scale) => scale.base)} />
      </Stack>

      {scales.map((scale) => (
        <Stack gap={0.5} key={scale.base}>
          <h4>{scale.title}</h4>
          <ColorTokenTable tokens={steps.map((step) => `${scale.base}.${step}`)} />
        </Stack>
      ))}
    </Stack>
  );
}
