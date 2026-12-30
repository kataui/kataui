# Kata UI

Kata UI is a themeable design system with matching component libraries in Figma and React.
Built on a foundation of CSS variables, it lets you customize everything from colors and
typography to individual component styles, with light and dark modes built in.

[React components](packages/react/README.md) · [Design tokens](packages/tokens/README.md) · [Contributing](CONTRIBUTING.md)

## Installation

### React components

In a React 19 project, install [`@kataui/react`](https://www.npmjs.com/package/@kataui/react).

```bash
npm install @kataui/react
```

This also installs `@kataui/tokens`. Components load their own styles and fonts, so you can use
them without a separate CSS import.

### Design tokens only

To use Kata UI's colors and typography without React, install
[`@kataui/tokens`](https://www.npmjs.com/package/@kataui/tokens) on its own.

```bash
npm install @kataui/tokens
```

Import the tokens at the top of your stylesheet. Your build tool needs to support imports from
npm packages in CSS.

```css
@import "@kataui/tokens";
```

## Preview

The preview page shows Kata UI's components in light and dark mode while you work on them. It isn't published.

First time only:

```bash
nvm use        # switches to the Node version in .nvmrc (26)
npm install
```

Then:

```bash
npm run preview
```

Open http://localhost:2703. Edits to components and tokens show right away, without building anything. Stop it with Ctrl+C.

## Folders

```
packages/
  tokens/                       @kataui/tokens: the theme as plain CSS variables
    styles/
      index.css                 imports the files below
      base/
        colors.css              colors: primitive, semantic, theme
        fonts.css               loads the fonts (Fontsource), says what each is for
      components/
        button.css              Button's color tokens
    scripts/colors.ts           writes the OKLCH · HSL · hex comments in colors.css
  react/                        @kataui/react: React components
    index.ts                    exports every component
    components/
      button/
        Button.tsx              the component
        Button.css              its layout and states
preview/                        the preview page (not published)
```

## Scripts

| Command                | What it does                                                    |
| ---------------------- | --------------------------------------------------------------- |
| `npm run preview`      | Starts the preview page at http://localhost:2703                |
| `npm run build`        | Builds `@kataui/react` into `packages/react/dist`               |
| `npm run colors`       | Rewrites the color comments in `colors.css` (OKLCH · HSL · hex) |
| `npm run colors:check` | Checks color comments and references in token styles            |
| `npm run typecheck`    | Checks all TypeScript                                           |
| `npm run format`       | Formats every file with Prettier                                |
