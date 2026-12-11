import type { CSSProperties } from "react";
import { Textarea } from "@kataui/react";
import { ComponentTokenTable, type TokenGroup } from "./ComponentTokenTable.tsx";

const schemes = ["light", "dark"] as const;
const contents = ["empty", "filled"] as const;

type State = "default" | "hover" | "focus" | "disabled";

// CSS can't switch :hover or :focus-visible on by itself, so the preview shows
// those states with Textarea's own tokens.
const states: { name: State; style?: CSSProperties; disabled?: boolean }[] = [
  { name: "default" },
  { name: "hover", style: { borderColor: "var(--textarea-color-border-hover)" } },
  {
    name: "focus",
    style: { outline: "2px solid var(--textarea-color-focus-ring)", outlineOffset: "2px" },
  },
  { name: "disabled", disabled: true },
];

/** fill: as wide as its cell, as in Figma's token table. */
function Example({
  content,
  state,
  fill,
}: {
  content: (typeof contents)[number];
  state: State;
  fill?: boolean;
}) {
  const { style, disabled } = states.find((each) => each.name === state)!;
  return (
    <Textarea
      placeholder="Placeholder"
      defaultValue={content === "filled" ? "Value" : undefined}
      disabled={disabled}
      style={fill ? { ...style, width: "100%" } : style}
    />
  );
}

// The states Figma lists tokens for, and the tokens each one uses.
const base = "textarea.color";
const groups: TokenGroup[] = [
  {
    label: "empty, default",
    example: <Example content="empty" state="default" fill />,
    tokens: [`${base}.background`, `${base}.border.default`, `${base}.placeholder`],
  },
  {
    label: "filled, default",
    example: <Example content="filled" state="default" fill />,
    tokens: [`${base}.background`, `${base}.border.default`, `${base}.foreground`],
  },
  {
    label: "empty, hover",
    example: <Example content="empty" state="hover" fill />,
    tokens: [`${base}.background`, `${base}.border.hover`, `${base}.placeholder`],
  },
  {
    label: "filled, focus",
    example: <Example content="filled" state="focus" fill />,
    tokens: [
      `${base}.background`,
      `${base}.border.default`,
      `${base}.foreground`,
      `${base}.focus-ring`,
    ],
  },
  {
    label: "empty, disabled",
    example: <Example content="empty" state="disabled" fill />,
    tokens: [`${base}.disabled.background`, `${base}.disabled.foreground`],
  },
];

export function TextareaSection() {
  return (
    <section id="textarea">
      <h3>Textarea</h3>
      <p className="note">
        rows=&#123;3&#125;. Each column shows one state. The default column also responds to hover,
        click, typing and resizing.
      </p>

      <div className="panels">
        {schemes.map((scheme) => (
          <div key={scheme} className="panel" data-color-scheme={scheme}>
            <h5>{scheme === "light" ? "Light mode" : "Dark mode"}</h5>
            <table>
              <thead>
                <tr>
                  <th>content</th>
                  {states.map((state) => (
                    <th key={state.name}>{state.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {contents.map((content) => (
                  <tr key={content}>
                    <td>
                      <code>{content}</code>
                    </td>
                    {states.map((state) => (
                      <td key={state.name}>
                        <Example content={content} state={state.name} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      {/* Figma's Input and Textarea column widths. */}
      <ComponentTokenTable groups={groups} columns={[312, 48, 360, 300, 218]} />
    </section>
  );
}
