import { Icon, type IconName, Link, Stack } from "@kataui/react";
// The list itself isn't exported by @kataui/react, so the preview reads it from the source.
import { icons } from "../../../../packages/react/components/icon/icons.ts";
import "./IconographyPage.css";

// Already alphabetical, as in Figma.
const names = Object.keys(icons) as IconName[];

/** The icon set. The Icon page under Components shows how to use them. */
export function IconographyPage() {
  return (
    <Stack gap={1.5} id="iconography">
      <Stack gap={0.5}>
        <h1>Iconography</h1>
        <p>
          Kata UI uses <Link href="https://tabler.io/icons">Tabler Icons</Link>, with Tabler's own
          names.
        </p>
      </Stack>

      <Stack gap={1}>
        <h2>All icons ({names.length})</h2>
        <ul className="iconography-page-grid">
          {names.map((name) => (
            <li className="iconography-page-tile" key={name}>
              <Icon icon={name} />
              <code>{name}</code>
            </li>
          ))}
        </ul>
      </Stack>
    </Stack>
  );
}
