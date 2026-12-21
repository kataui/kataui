import { Button, Card, type CardBackground, Input, Stack } from "@kataui/react";
import type { CSSProperties } from "react";
import { ComponentTokenTable, type TokenGroup } from "../../components/ComponentTokenTable.tsx";

const schemes = ["light", "dark"] as const;
const backgrounds: CardBackground[] = ["transparent", "raised", "default", "sunken"];

const row: CSSProperties = { flexWrap: "wrap" };
const wide: CSSProperties = { flex: "1 1 18rem" };
const small: CSSProperties = { flex: "1 1 9rem" };

/** A full card: heading, text, and components that follow the card's mode. */
function Example({ label, ...props }: { label: string } & Parameters<typeof Card>[0]) {
  return (
    <Card style={wide} {...props}>
      <Stack gap={0.25}>
        <h4>Card heading</h4>
        <p>
          A short description of what this card is about. <code>{label}</code>
        </p>
      </Stack>
      <Stack direction="row" gap={0.5} style={row}>
        <Input placeholder="Placeholder" style={small} />
        <Button>Button</Button>
      </Stack>
    </Card>
  );
}

/** One panel per mode, each with the same cards. */
function Panels({ children }: { children: React.ReactNode }) {
  return (
    <div className="panels">
      {schemes.map((scheme) => (
        <div key={scheme} className="panel" data-color-scheme={scheme}>
          <Stack gap={1}>
            <h3>{scheme === "light" ? "Light mode" : "Dark mode"}</h3>
            {children}
          </Stack>
        </div>
      ))}
    </div>
  );
}

// A blank card in the token table, as wide as its cell: only its background and border matter there.
const blank = { height: "4rem", width: "100%" };

const groups: TokenGroup[] = [
  ...(["raised", "default", "sunken"] as const).map((background) => ({
    label: `background="${background}"`,
    example: <Card background={background} border={false} style={blank} />,
    tokens: [`card.color.background.${background}`],
  })),
  {
    label: "border",
    example: <Card style={blank} />,
    tokens: ["card.color.border.default"],
  },
  {
    label: "text",
    example: (
      <Card border={false} style={{ width: "100%" }}>
        <h4>Heading</h4>
        <p>Text</p>
      </Card>
    ),
    tokens: ["card.color.foreground.strong", "card.color.foreground.default"],
  },
];

export function CardPage() {
  return (
    <Stack gap={1.5} id="card">
      <h1>Card</h1>

      <Stack gap={0.5}>
        <h2>Background and border</h2>
        <Panels>
          <Stack direction="row" gap={1.5} style={row}>
            {backgrounds.map((background) => (
              <Example key={background} background={background} label={background} />
            ))}
          </Stack>
          <Stack direction="row" gap={1.5} style={row}>
            {backgrounds.map((background) => (
              <Example
                key={background}
                background={background}
                border={false}
                label={`${background}, no border`}
              />
            ))}
          </Stack>
        </Panels>
      </Stack>

      <Stack gap={0.5}>
        <h2>Inverse</h2>
        <p>
          An inverse card switches to the opposite of the mode around it, with everything inside it.
          It has no tokens of its own. An inverse card inside it switches back.
        </p>
        <Panels>
          <Stack direction="row" gap={1.5} style={row}>
            <Example background="raised" inverse label="raised, inverse" />
            <Card background="sunken" inverse style={wide}>
              <Stack gap={0.25}>
                <h4>Inverse card</h4>
                <p>
                  With an inverse card inside. <code>sunken, inverse</code>
                </p>
              </Stack>
              <Example background="raised" inverse label="raised, inverse" />
            </Card>
          </Stack>
        </Panels>
      </Stack>

      {/* Figma's Card column widths. */}
      <ComponentTokenTable groups={groups} columns={[352, 48, 360, 300, 178]} />
    </Stack>
  );
}
