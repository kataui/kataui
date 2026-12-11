import { Button, Card, Input, Stack, type CardVariant } from "@kataui/react";
import { ComponentTokenTable, type TokenGroup } from "./ComponentTokenTable.tsx";

const schemes = ["light", "dark"] as const;
const variants: CardVariant[] = ["solid", "outline"];

function Example({ variant }: { variant: CardVariant }) {
  return (
    <Card variant={variant} style={{ flex: 1 }}>
      <Stack gap={0.25}>
        <h4>Card heading</h4>
        <p>
          A short description of what this card is about. <code>{variant}</code>
        </p>
      </Stack>
      <Stack direction="row" gap={0.5}>
        <Input placeholder="Placeholder" style={{ flex: 1 }} />
        <Button>Button</Button>
      </Stack>
    </Card>
  );
}

// A blank card in the token table, as wide as its cell: only its background and border matter there.
const blank = { height: "4rem", width: "100%" };

const groups: TokenGroup[] = [
  {
    label: "solid",
    example: <Card variant="solid" style={blank} />,
    tokens: ["card.color.solid.background", "card.color.heading", "card.color.foreground"],
  },
  {
    label: "outline",
    example: <Card variant="outline" style={blank} />,
    tokens: ["card.color.outline.border", "card.color.heading", "card.color.foreground"],
  },
];

export function CardSection() {
  return (
    <section id="card">
      <h3>Card</h3>
      <p className="note">
        solid and outline, each with a heading, text, and an Input and Button row.
      </p>

      <div className="panels">
        {schemes.map((scheme) => (
          <div key={scheme} className="panel" data-color-scheme={scheme}>
            <h5>{scheme === "light" ? "Light mode" : "Dark mode"}</h5>
            <Stack direction="row" gap={1.5}>
              {variants.map((variant) => (
                <Example key={variant} variant={variant} />
              ))}
            </Stack>
          </div>
        ))}
      </div>

      {/* Figma's Card column widths. */}
      <ComponentTokenTable groups={groups} columns={[352, 48, 360, 300, 178]} />
    </section>
  );
}
