import type { CSSProperties } from "react";
import { Button, type ButtonVariant, Stack } from "@kataui/react";
import { ComponentTokenTable, type TokenGroup } from "../../components/ComponentTokenTable.tsx";
import { PreviewTable } from "../../components/PreviewTable.tsx";

// Outline first: it's the default. Same order as Figma.
const variants: ButtonVariant[] = ["outline", "solid", "ghost"];
const schemes = ["light", "dark"] as const;

type State = "default" | "hover" | "active" | "focus" | "disabled";

// CSS can't switch :hover, :active or :focus-visible on by itself, so the preview
// shows those states by applying each state's own Button variable directly.
// Button itself is unchanged.
const states: { name: State; style?: CSSProperties; disabled?: boolean }[] = [
  { name: "default" },
  { name: "hover", style: { background: "var(--button-background-hover)" } },
  { name: "active", style: { background: "var(--button-background-active)" } },
  {
    name: "focus",
    style: { outline: "2px solid var(--button-focus-ring)", outlineOffset: "2px" },
  },
  { name: "disabled", disabled: true },
];

/** The tokens one variant uses in one state, as Figma lists them. */
function tokensFor(variant: ButtonVariant, state: State) {
  const base = "button.color.neutral";
  if (state === "disabled") {
    return [`${base}.disabled.background`, `${base}.disabled.foreground`];
  }
  // Focus keeps the default background and adds the ring.
  const background = state === "focus" ? "default" : state;
  return [
    `${base}.${variant}.background.${background}`,
    `${base}.${variant}.foreground`,
    ...(variant === "outline" ? [`${base}.outline.border`] : []),
    ...(state === "focus" ? [`${base}.focus-ring`] : []),
  ];
}

const groups: TokenGroup[] = variants.flatMap((variant) =>
  states.map((state) => ({
    label: `${variant}, ${state.name}`,
    example: (
      <Button variant={variant} disabled={state.disabled} style={state.style}>
        Button
      </Button>
    ),
    tokens: tokensFor(variant, state.name),
  })),
);

export function ButtonPage() {
  return (
    <Stack gap={1.5} id="button">
      <h1>Button</h1>

      <Stack gap={0.5}>
        <h2>color="neutral"</h2>
        <div className="panels">
          {schemes.map((scheme) => (
            <div key={scheme} className="panel" data-color-scheme={scheme}>
              <h3>{scheme === "light" ? "Light mode" : "Dark mode"}</h3>
              <PreviewTable>
                <thead>
                  <tr>
                    <th>variant</th>
                    {states.map((state) => (
                      <th key={state.name}>{state.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {variants.map((variant) => (
                    <tr key={variant}>
                      <td>
                        <code>{variant}</code>
                      </td>
                      {states.map((state) => (
                        <td key={state.name}>
                          <Button variant={variant} disabled={state.disabled} style={state.style}>
                            Button
                          </Button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </PreviewTable>
            </div>
          ))}
        </div>
      </Stack>

      <ComponentTokenTable groups={groups} />
    </Stack>
  );
}
