import { Button, Icon, Stack } from "@kataui/react";
import "./IconPage.css";

/**
 * Examples of using Icon. All the icons are listed under Foundations: Iconography.
 * Icon has no colors, so it has no tokens table.
 */
export function IconPage() {
  return (
    <Stack gap={1.5} id="icon">
      <h1>Icon</h1>

      <Stack gap={1}>
        <h2>Next to text</h2>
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
        <p className="icon-page-small">
          <Icon icon="calendar" /> Smaller text gets a smaller icon, with a thinner stroke.
        </p>
      </Stack>
    </Stack>
  );
}
