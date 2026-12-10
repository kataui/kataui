import type { CSSProperties } from "react";
import {
  Button,
  Card,
  Input,
  Stack,
  Textarea,
  type ButtonVariant,
  type CardVariant,
} from "@kataui/react";
import { ColorTokenSection } from "./components/ColorTokenSection.tsx";
import { FontTokenSection } from "./components/FontTokenSection.tsx";
import { SideMenu } from "./components/SideMenu.tsx";

const variants: ButtonVariant[] = ["solid", "outline", "ghost"];
const schemes = ["light", "dark"] as const;

// CSS can't switch :hover, :active or :focus-visible on by itself, so the preview
// shows those states by applying each state's own Button variable directly.
// Button itself is unchanged.
const states: { name: string; style?: CSSProperties; disabled?: boolean }[] = [
  { name: "default" },
  { name: "hover", style: { background: "var(--button-background-hover)" } },
  { name: "active", style: { background: "var(--button-background-active)" } },
  {
    name: "focus",
    style: { outline: "2px solid var(--button-focus-ring)", outlineOffset: "2px" },
  },
  { name: "disabled", disabled: true },
];

// Same idea for Input: hover and focus are shown with Input's own tokens.
const inputStates: { name: string; style?: CSSProperties; disabled?: boolean }[] = [
  { name: "default" },
  { name: "hover", style: { borderColor: "var(--input-color-border-hover)" } },
  {
    name: "focus",
    style: { outline: "2px solid var(--input-color-focus-ring)", outlineOffset: "2px" },
  },
  { name: "disabled", disabled: true },
];

// Textarea shows its states the same way, with Textarea's own tokens.
const textareaStates: { name: string; style?: CSSProperties; disabled?: boolean }[] = [
  { name: "default" },
  { name: "hover", style: { borderColor: "var(--textarea-color-border-hover)" } },
  {
    name: "focus",
    style: { outline: "2px solid var(--textarea-color-focus-ring)", outlineOffset: "2px" },
  },
  { name: "disabled", disabled: true },
];

const cardVariants: CardVariant[] = ["solid", "outline"];

// Blank cards for the Stack example: only the spacing between them matters.
const stackItem: CSSProperties = { height: "4rem", width: "6rem" };

export function App() {
  return (
    <div className="layout">
      <SideMenu />
      <main className="page">
        <h1>Kata UI preview</h1>

        <ColorTokenSection />

        <FontTokenSection />

        <section id="button">
          <h2>Button</h2>
          <p className="note">
            color="neutral". Each column shows one state. The default column also responds to hover,
            press and tab.
          </p>

          <div className="panels">
            {schemes.map((scheme) => (
              <div key={scheme} className="panel" data-color-scheme={scheme}>
                <h3>{scheme === "light" ? "Light mode" : "Dark mode"}</h3>
                <table>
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
                </table>
              </div>
            ))}
          </div>
        </section>

        <section id="input">
          <h2>Input</h2>
          <p className="note">
            Each column shows one state. The default column also responds to hover, click and
            typing.
          </p>

          <div className="panels">
            {schemes.map((scheme) => (
              <div key={scheme} className="panel" data-color-scheme={scheme}>
                <h3>{scheme === "light" ? "Light mode" : "Dark mode"}</h3>
                <table>
                  <thead>
                    <tr>
                      <th>content</th>
                      {inputStates.map((state) => (
                        <th key={state.name}>{state.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {["empty", "filled"].map((content) => (
                      <tr key={content}>
                        <td>
                          <code>{content}</code>
                        </td>
                        {inputStates.map((state) => (
                          <td key={state.name}>
                            <Input
                              placeholder="Placeholder"
                              defaultValue={content === "filled" ? "Value" : undefined}
                              disabled={state.disabled}
                              style={state.style}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </section>

        <section id="textarea">
          <h2>Textarea</h2>
          <p className="note">
            rows=&#123;3&#125;. Each column shows one state. The default column also responds to
            hover, click, typing and resizing.
          </p>

          <div className="panels">
            {schemes.map((scheme) => (
              <div key={scheme} className="panel" data-color-scheme={scheme}>
                <h3>{scheme === "light" ? "Light mode" : "Dark mode"}</h3>
                <table>
                  <thead>
                    <tr>
                      <th>content</th>
                      {textareaStates.map((state) => (
                        <th key={state.name}>{state.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {["empty", "filled"].map((content) => (
                      <tr key={content}>
                        <td>
                          <code>{content}</code>
                        </td>
                        {textareaStates.map((state) => (
                          <td key={state.name}>
                            <Textarea
                              placeholder="Placeholder"
                              defaultValue={content === "filled" ? "Value" : undefined}
                              disabled={state.disabled}
                              style={state.style}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </section>

        <section id="card">
          <h2>Card</h2>
          <p className="note">
            solid and outline, each with a heading, text, and an Input and Button row.
          </p>

          <div className="panels">
            {schemes.map((scheme) => (
              <div key={scheme} className="panel" data-color-scheme={scheme}>
                <h3>{scheme === "light" ? "Light mode" : "Dark mode"}</h3>
                <Stack direction="row" gap={1.5}>
                  {cardVariants.map((variant) => (
                    <Card key={variant} variant={variant} style={{ flex: 1 }}>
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
                  ))}
                </Stack>
              </div>
            ))}
          </div>
        </section>

        <section id="stack">
          <h2>Stack</h2>
          <p className="note">
            A column with gap=&#123;1&#125;, holding two rows with gap=&#123;0.5&#125;.
          </p>

          <Stack gap={1}>
            <Stack direction="row" gap={0.5}>
              <Card style={stackItem} variant="outline" />
              <Card style={stackItem} variant="outline" />
              <Card style={stackItem} variant="outline" />
            </Stack>
            <Stack direction="row" gap={0.5}>
              <Card style={stackItem} variant="outline" />
              <Card style={stackItem} variant="outline" />
              <Card style={stackItem} variant="outline" />
            </Stack>
          </Stack>
        </section>
      </main>
    </div>
  );
}
