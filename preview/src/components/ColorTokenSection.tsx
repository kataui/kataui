import { ColorTokenTable } from "./ColorTokenTable.tsx";

const steps = [99, 96, 92, 86, 80, 72, 64, 56, 48, 42, 36, 30, 25, 20, 15];
const bases = ["color.neutral-warm", "color.neutral-cool"];
const scales = [
  { title: "Warm scale", tokens: steps.map((step) => `color.neutral-warm.${step}`) },
  { title: "Cool scale", tokens: steps.map((step) => `color.neutral-cool.${step}`) },
];

export function ColorTokenSection() {
  return (
    <section id="colors">
      <h2>Colors</h2>

      <h3>Neutral bases</h3>
      <p className="note">Each scale below is built from one of these.</p>
      <ColorTokenTable tokens={bases} />

      {scales.map((scale) => (
        <div key={scale.title} className="block">
          <h3>{scale.title}</h3>
          <ColorTokenTable tokens={scale.tokens} />
        </div>
      ))}
    </section>
  );
}
