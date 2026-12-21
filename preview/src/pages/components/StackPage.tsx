import type { CSSProperties } from "react";
import { Card, Stack } from "@kataui/react";

// Blank cards: only the spacing between them matters.
const stackItem: CSSProperties = { height: "4rem", width: "6rem" };

/** Stack has no colors, so it has no tokens table. */
export function StackPage() {
  return (
    <Stack gap={1.5} id="stack">
      <h1>Stack</h1>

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
    </Stack>
  );
}
