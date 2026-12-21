import type { CSSProperties } from "react";
import { Link, type LinkVariant, Stack } from "@kataui/react";
import { ComponentTokenTable, type TokenGroup } from "../../components/ComponentTokenTable.tsx";
import { PreviewTable } from "../../components/PreviewTable.tsx";

// nav first: it's the default. Same order as Figma.
const variants: LinkVariant[] = ["nav", "inline"];
const schemes = ["light", "dark"] as const;

type State = "default" | "hover" | "focus";

// CSS can't switch :hover or :focus-visible on by itself, so the preview shows
// those states by applying each state's own Link token directly.
// Link itself is unchanged.
const states: { name: State; style?: CSSProperties }[] = [
  { name: "default" },
  {
    name: "hover",
    style: { color: "var(--link-color-foreground-hover)", textDecoration: "underline" },
  },
  {
    name: "focus",
    style: {
      borderRadius: "0.1875rem",
      outline: "2px solid var(--link-color-focus-ring)",
      outlineOffset: "2px",
    },
  },
];

/** The tokens a link uses in one state. Both variants use the same ones. */
function tokensFor(state: State) {
  if (state === "hover") return ["link.color.foreground.hover"];
  if (state === "focus") return ["link.color.foreground.default", "link.color.focus-ring"];
  return ["link.color.foreground.default"];
}

const groups: TokenGroup[] = variants.flatMap((variant) =>
  states.map((state) => ({
    label: `${variant}, ${state.name}`,
    example: (
      <Link href="#link" variant={variant} style={state.style}>
        Link
      </Link>
    ),
    tokens: tokensFor(state.name),
  })),
);

export function LinkPage() {
  return (
    <Stack gap={1.5} id="link">
      <h1>Link</h1>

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
                        <Link href="#link" variant={variant} style={state.style}>
                          Link
                        </Link>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </PreviewTable>
          </div>
        ))}
      </div>

      <ComponentTokenTable groups={groups} />
    </Stack>
  );
}
