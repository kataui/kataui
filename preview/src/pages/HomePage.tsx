import { Stack } from "@kataui/react";

/** The home page: the intro. Foundations and components each have a page. */
export function HomePage() {
  return (
    <Stack gap={0.75}>
      <h1>Kata UI</h1>
      <p>
        Kata UI is a design system foundation with structured tokens, component libraries in Figma
        and React, and clear documentation written for humans and AI agents. Design tokens allow for
        easy theming, starting with color and typography foundations to individual component
        properties. Matching component libraries help with easy transition between design and code.
        And documentation supports anyone getting started and adapting Kata UI to their product.
      </p>
    </Stack>
  );
}
