# Kata UI

Kata UI is an open-source design system foundation with matching component libraries in Figma
and React. Built on CSS variables, it lets you customize everything from colors and
typography to individual component styles, with light and dark modes built in.

**npm**

[![@kataui/react version on npm](https://img.shields.io/npm/v/%40kataui%2Freact?label=%40kataui%2Freact&color=1f2121)](https://www.npmjs.com/package/@kataui/react) [![@kataui/tokens version on npm](https://img.shields.io/npm/v/%40kataui%2Ftokens?label=%40kataui%2Ftokens&color=1f2121)](https://www.npmjs.com/package/@kataui/tokens)

**Documentation**

[React components](packages/react/README.md) · [Design tokens](packages/tokens/README.md) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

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
  react/                        @kataui/react: React components
    components/
      button/
        Button.css              Button's layout and states
        Button.tsx              the component
    index.ts                    exports every component
  tokens/                       @kataui/tokens: the theme as plain CSS variables
    scripts/
      colors.ts                 writes the OKLCH · HSL · hex comments in colors.css
    styles/
      base/
        colors.css              colors: primitive, semantic, theme
        fonts.css               loads the fonts (Fontsource), sets the text styles
        global.css              removes the default margins and padding
      components/
        button.css              Button's color tokens
      index.css                 imports the files above
    tokens/                     the color tokens as JSON, one file per mode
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
| `npm run format:check` | Fails if any file isn't formatted                               |
