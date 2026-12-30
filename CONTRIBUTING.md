# Contributing to Kata UI

## Getting started

You'll need Git, Node.js 26 or later, and npm 11 or later.

Clone the repository and switch to its directory.

```bash
git clone https://github.com/kataui/kataui.git
cd kataui
```

If you use nvm, run `nvm install` to install and select the Node.js version in [`.nvmrc`](.nvmrc).

Install dependencies for both packages and the preview app from the repository root.

```bash
npm install
```

## Project structure

Kata UI has three npm workspaces.

| Workspace                              | What you'll find there                                           |
| -------------------------------------- | ---------------------------------------------------------------- |
| [`packages/tokens/`](packages/tokens/) | CSS variables for colors, typography, and individual components. |
| [`packages/react/`](packages/react/)   | React components, their TypeScript types, and their styles.      |
| [`preview/`](preview/)                 | A local Vite app with component examples and token tables.       |

For example, to change a button's props, edit [Button.tsx](packages/react/components/button/Button.tsx).
Its layout and interaction states live in [Button.css](packages/react/components/button/Button.css),
and its colors come from [the button tokens](packages/tokens/styles/components/button.css).

## Local preview

From the repository root, run the preview server.

```bash
npm run preview
```

Open [localhost:2703](http://localhost:2703) and choose a component in the sidebar to compare
its light and dark modes. The preview reads directly from the source files, so you can see
changes as you save without running a build.

Press Ctrl+C in the terminal to stop the server.

## Design tokens

Kata UI defines its tokens as CSS variables on `:where(:root)`. That's weaker than `:root`, so
an app's own values win, even when its CSS loads first. Shared colors live in
[colors.css](packages/tokens/styles/base/colors.css) and typography in
[fonts.css](packages/tokens/styles/base/fonts.css).

Colors have three layers. Here's how an outline button gets its text color in light mode.

| Layer     | What it does                                | Example                        |
| --------- | ------------------------------------------- | ------------------------------ |
| Primitive | Defines a named color.                      | `--color-slate`                |
| Semantic  | Defines a step on the neutral scale.        | `--color-neutral-alternate-20` |
| Theme     | Picks the right color for the current mode. | `--color-foreground-strong`    |

The semantic token `--color-neutral-alternate` defaults to Slate. Its 17 steps
keep Slate's chroma and hue. In light mode, `--color-foreground-strong` uses
`--color-neutral-alternate-20` (20.5% lightness). In dark mode, it uses
`--color-neutral-99` (99.5% lightness).

Component tokens belong to the theme layer. In [button.css](packages/tokens/styles/components/button.css),
`--button-color-neutral-outline-foreground` points to `--color-foreground-strong`. This lets an
app change the outline button's text color without changing every other use of strong text.

Reuse an existing token when it serves the same purpose. If a component needs its own tokens,
define them in `packages/tokens/styles/components/<name>.css` and import the file in
[styles/index.css](packages/tokens/styles/index.css). Use `light-dark()` when you need to
choose between two values by mode.

Keep each primitive, neutral alias and scale step on one line. After editing these
colors, run `npm run colors` from the repository root to refresh the OKLCH, HSL, and hex comments.

## Components

Use [Button](packages/react/components/button/) as a reference for a component with variants
and [Stack](packages/react/components/stack/) for a layout component.

1. Create a lowercase folder under [packages/react/components/](packages/react/components/).
   Put the component and its styles together, as in `button/Button.tsx` and `button/Button.css`.
2. Start with the native HTML element that fits the interaction. Use `ComponentPropsWithRef`
   for its props, pass through the ref and native attributes, and preserve the caller's
   `className` and `style`.
3. Define the supported variants and defaults in TypeScript. Expose styling choices as data
   attributes so CSS can select them. For example, `variant="solid"` becomes `data-variant="solid"`.
4. Import `@kataui/tokens` if the component uses tokens, then import the component's CSS.
   Keep layout and interaction styles in that CSS file. Use `:focus-visible` for keyboard focus
   and the native `disabled` attribute where supported.
5. Export the component and its public types from [packages/react/index.ts](packages/react/index.ts).
   Use the `.js` extension in the export path so it matches the compiled file.

## Figma alignment

Keep variant names, values, and defaults consistent between Figma and React. Figma can show
hover and focus as variants. In React, let the browser handle those states through CSS.

Keep the parts of each token name in the same order across Figma, the preview, and CSS.

| Where            | Outline button text color                   |
| ---------------- | ------------------------------------------- |
| Figma            | `button/color/neutral/outline/foreground`   |
| Preview and docs | `button.color.neutral.outline.foreground`   |
| CSS              | `--button-color-neutral-outline-foreground` |

Compare the preview with the Figma component in both modes. Check spacing, typography,
and the tokens behind each state. If a design change is still pending, describe the difference
in your pull request so the next person knows what to update.

## Documentation

Update the documentation alongside the code.

- In the [React README](packages/react/README.md), show how to use the component, list its
  props and defaults, and explain any behavior callers need to know about. For form controls,
  show how to provide a label.
- In the [tokens README](packages/tokens/README.md), document changes to shared tokens and
  show how an app can override them. Update the [root README](README.md) if setup changes.
- In the preview, add or update the component's page in `preview/src/pages/components/`.
  Follow [ButtonPage.tsx](preview/src/pages/components/ButtonPage.tsx) for variants, states,
  and token tables. Add new pages to [navigation.tsx](preview/src/pages/navigation.tsx), which
  gives each page its route and its link in the side nav.

## Validation

Run these checks from the repository root before opening a pull request.

```bash
npm run typecheck
npm run format:check
npm run colors:check
npm run build
```

If formatting fails, `npm run format` formats the whole repository. Review the diff before
committing. If color comments are out of date, run `npm run colors` and check them again.

For visual changes, try the component in the [local preview](#local-preview) in both modes.
Some preview columns simulate states with inline styles. Use the default example to test
the actual interaction with a mouse and keyboard. Check that focus is visible and that
disabled controls stay inactive.

## Releasing

These steps are for maintainers publishing both packages to npm. Run them from the repository
root. The preview app is private.

### Update the versions

Replace `0.2.0` with the chosen version. These commands update both packages and set the
minimum version of `@kataui/tokens` that `@kataui/react` needs. This keeps apps from installing
an older theme that's missing tokens the components use.

```bash
release_version=0.2.0
npm pkg set "version=$release_version" --workspace @kataui/tokens
npm pkg set "version=$release_version" "dependencies.@kataui/tokens=^$release_version" --workspace @kataui/react
npm install
```

Review both package manifests and the updated `package-lock.json`.

### Check the packages

Run all the [validation steps](#validation), including the build. The preview reads source
files directly, but npm publishes the contents of `packages/react/dist/`. Publishing doesn't
rebuild that folder.

```bash
npm pack --dry-run --workspace @kataui/tokens --workspace @kataui/react
```

Check that the tokens package includes the new styles and the React package includes the
expected JavaScript, type declarations, and CSS. Commit and push the release changes.
If you tag the release, use `v` followed by the version, such as `v0.2.0`.

### Publish and verify

Start from a clean working tree at the release commit. Check your npm account with
`npm whoami` and sign in with `npm login` if needed. Publish the tokens first because the
React package depends on them.

```bash
npm publish --workspace @kataui/tokens
npm publish --workspace @kataui/react
```

Confirm that npm reports the intended version for both packages.

```bash
npm view @kataui/tokens version
npm view @kataui/react version
```
