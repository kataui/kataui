import { Stack } from "@kataui/react";
import { ColorTokenTable } from "./ColorTokenTable.tsx";

const steps = [99, 96, 92, 86, 80, 72, 64, 56, 48, 42, 36, 30, 25, 20, 15];
const bases = ["color.neutral-warm", "color.neutral-cool"];
const scales = [
  { title: "Warm scale", tokens: steps.map((step) => `color.neutral-warm.${step}`) },
  { title: "Cool scale", tokens: steps.map((step) => `color.neutral-cool.${step}`) },
];

export function ColorTokenSection() {
  return (
    <Stack gap={1.5} id="colors">
      <Stack gap={0.5}>
        <h3>Colors</h3>
        <h4>Base colors</h4>
        <p>Initial colors that the scales below are built from.</p>
      </Stack>

      <ColorTokenTable tokens={bases} />

      {scales.map((scale) => (
        <Stack gap={0.5} key={scale.title}>
          <h4>{scale.title}</h4>
          <ColorTokenTable tokens={scale.tokens} />
        </Stack>
      ))}
    </Stack>
  );
}
