import { Stack } from "@kataui/react";
import colorsCss from "../../../../packages/tokens/styles/base/colors.css?raw";
import { ColorTokenTable } from "../../components/ColorTokenTable.tsx";

// Both scales use the same steps, in the order declared in colors.css.
const steps = Array.from(colorsCss.matchAll(/^\s*--color-neutral-(\d+):/gm), ([, step]) => step);
const scales = [
  { title: "Neutral scale", base: "color.neutral" },
  { title: "Alternate neutral scale", base: "color.neutral-alternate" },
];

export function ColorsPage() {
  return (
    <Stack gap={1.5} id="colors">
      <h1>Colors</h1>

      <Stack gap={0.5}>
        <h2>Primitive colors</h2>
        <ColorTokenTable tokens={["color.sand", "color.slate"]} />
      </Stack>

      <Stack gap={0.5}>
        <h2>Semantic colors</h2>
        <ColorTokenTable tokens={scales.map((scale) => scale.base)} />
      </Stack>

      {scales.map((scale) => (
        <Stack gap={0.5} key={scale.base}>
          <h2>{scale.title}</h2>
          <ColorTokenTable tokens={steps.map((step) => `${scale.base}.${step}`)} />
        </Stack>
      ))}
    </Stack>
  );
}
