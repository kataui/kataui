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

## Publishing version 0.1.0

Publish from a clean, committed state, so each npm version matches a commit.

1. Check everything passes. `build` matters: `@kataui/react` publishes its `dist` folder, and nothing rebuilds it at publish time.

   ```bash
   npm run typecheck && npm run format:check && npm run colors:check && npm run build
   ```

2. For a new release, bump `version` in `packages/tokens/package.json` and `packages/react/package.json`, plus the `@kataui/tokens` dependency inside react's. Skip this for the first release (0.1.0).

3. Commit and push.

   ```bash
   git add -A && git commit -m "Release 0.1.0"
   git push
   ```

4. Tag the release (optional, but it marks which commit each version came from).

   ```bash
   git tag v0.1.0 && git push origin v0.1.0
   ```

5. Log in to npm, if `npm whoami` doesn't show your user.

   ```bash
   npm login
   ```

6. Publish tokens first, because react depends on it. With two-factor authentication, npm asks for a code each time.

   ```bash
   npm publish --workspace @kataui/tokens
   npm publish --workspace @kataui/react
   ```

7. Check it worked.

   ```bash
   npm view @kataui/react
   ```

## Releasing version 0.1.1

Run these from the repo root. Step 4 commits the Textarea work along with the version bump.

1. Bump both packages to 0.1.1.

   ```bash
   npm version 0.1.1 --workspace @kataui/tokens --workspace @kataui/react --no-git-tag-version
   ```

2. Point react at the new tokens version. Textarea needs the tokens in `textarea.css`, so react 0.1.1 must not install with tokens 0.1.0.

   ```bash
   npm pkg set 'dependencies.@kataui/tokens=^0.1.1' --workspace @kataui/react && npm install
   ```

3. Check everything passes, and build.

   ```bash
   npm run typecheck && npm run format:check && npm run colors:check && npm run build
   ```

4. Commit, push and tag.

   ```bash
   git add -A && git commit -m "Release 0.1.1: Textarea"
   git push && git tag v0.1.1 && git push origin v0.1.1
   ```

5. Publish tokens first, then react.

   ```bash
   npm publish --workspace @kataui/tokens
   npm publish --workspace @kataui/react
   ```

6. Check it worked.

   ```bash
   npm view @kataui/react version
   ```
