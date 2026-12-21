import { Button, Icon, type IconName, Stack } from "@kataui/react";
// The list itself isn't exported by @kataui/react, so the preview reads it from the source.
import { icons } from "../../../packages/react/components/icon/icons.ts";
import "./IconSection.css";

// Already alphabetical, as in Figma.
const names = Object.keys(icons) as IconName[];

/** Icon has no colors, so it has no tokens table. */
export function IconSection() {
  return (
    <Stack gap={1.5} id="icon">
      <h3>Icon</h3>

      <Stack gap={1}>
        <h4>Next to text</h4>
        <Stack direction="row" gap={0.5}>
          <Button>
            <Icon icon="plus" />
            Add
          </Button>
          <Button variant="solid">
            Next
            <Icon icon="arrow-right" />
          </Button>
          <Button aria-label="More" variant="ghost">
            <Icon icon="dots" />
          </Button>
        </Stack>
        <p>
          <Icon icon="calendar" /> Icons follow the size of the text around them.
        </p>
        <p className="icon-section-small">
          <Icon icon="calendar" /> Smaller text gets a smaller icon, with a thinner stroke.
        </p>
      </Stack>

      <Stack gap={1}>
        <h4>All icons ({names.length})</h4>
        <ul className="icon-section-grid">
          {names.map((name) => (
            <li className="icon-section-tile" key={name}>
              <Icon icon={name} />
              <code>{name}</code>
            </li>
          ))}
        </ul>
      </Stack>
    </Stack>
  );
}
