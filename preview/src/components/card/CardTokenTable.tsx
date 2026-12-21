import { Stack } from "@kataui/react";
import { Fragment } from "react";
import dark from "../../../../packages/tokens/tokens/dark.tokens.json";
import light from "../../../../packages/tokens/tokens/light.tokens.json";
import "./CardTokenTable.css";

/*
  Card's tokens, laid out like the "Card tokens" frame in Figma: a light mode
  column and a dark mode column. The names come from the token JSON files.
  The swatches use the CSS variables, so they show the real colors.
*/

type Mode = "light" | "dark";

const tokens = { light, dark };
const groups = ["background", "border", "foreground"] as const;
type Group = (typeof groups)[number];

/** The card tokens in a group: card.color.background.raised, card.color.background.default… */
const cardTokens = (group: Group) =>
  Object.keys(light.card.color[group]).map((level) => `card.color.${group}.${level}`);

/** Finds a token's value by its name, such as card.color.border.default. */
function findValue(name: string, mode: Mode): unknown {
  const token = name.split(".").reduce((group: any, key) => group[key], tokens[mode]);
  return token.$value;
}

/** card.color.background.raised → color.background.raised → color.neutral.99 */
function chain(name: string, mode: Mode): string[] {
  const value = findValue(name, mode);
  // A reference looks like "{color.neutral.99}". Anything else is a real color, so the chain ends.
  return typeof value === "string" ? [name, ...chain(value.slice(1, -1), mode)] : [name];
}

/** card.color.border.default → var(--card-color-border-default) */
const cssVariable = (name: string) => `var(--${name.replaceAll(".", "-")})`;

/** One mode: BACKGROUND, BORDER, FOREGROUND, each with its tokens. */
function ModeColumn({ mode }: { mode: Mode }) {
  return (
    <section className="card-token-table-mode" data-color-scheme={mode}>
      <h3>{mode === "light" ? "Light mode" : "Dark mode"}</h3>
      {groups.map((group) => (
        <Fragment key={group}>
          <h6>{group}</h6>
          <ul>
            {cardTokens(group).map((token) => (
              <li key={token}>
                <span className="card-token-swatch" style={{ background: cssVariable(token) }} />
                <span className="card-token-chain">
                  {chain(token, mode).map((name, index) => (
                    <code key={name}>
                      {index > 0 && "→ "}
                      {name}
                    </code>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
    </section>
  );
}

/** "Card tokens", its description, then the light and dark columns. */
export function CardTokenTable() {
  return (
    <Stack gap={0.5}>
      <h2>Card tokens</h2>
      <p>
        Each card token points to a semantic token, which picks a neutral step for each mode. Override a card token in
        your CSS to change it for every card.
      </p>
      <div className="card-token-table">
        <ModeColumn mode="light" />
        <ModeColumn mode="dark" />
      </div>
    </Stack>
  );
}
