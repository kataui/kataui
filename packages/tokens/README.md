# @kataui/tokens

Kata UI's design tokens: colors and fonts as plain CSS variables. `@kataui/react` installs this package for you.

## Files

| File                      | What it holds                                                                   |
| ------------------------- | ------------------------------------------------------------------------------- |
| `styles/base/colors.css`  | Colors in three layers: primitive, semantic and theme                           |
| `styles/base/fonts.css`   | Loads the fonts, and sets the text styles of `body`, headings, `code` and `pre` |
| `styles/base/global.css`  | Removes the default margins and padding from every element                      |
| `styles/components/*.css` | Each component's color tokens, such as `card.css`                               |
| `styles/index.css`        | Imports all the files above                                                     |

## Using it without React

```css
@import "@kataui/tokens";

body {
  background: var(--color-background-default);
  color: var(--color-foreground-default);
}
```

## Changing colors

Kata UI uses Sand (`--color-sand`) for the neutral scale and Slate (`--color-slate`)
for the alternate neutral scale. Each of the 17 steps keeps its base color's hue
and chroma and sets the OKLCH lightness. For example, `--color-neutral-96` has
96.5% lightness and `--color-neutral-alternate-24` has 24.5%.

To customize both scales, override their base colors on `:root`. This works whether your CSS loads before or after Kata UI's.

```css
:root {
  --color-neutral: oklch(0.965 0.01 60);
  --color-neutral-alternate: oklch(0.245 0.01 250);
}
```

Each base now controls its own scale. To use one neutral for both, point the
alternate at `--color-neutral`.

```css
:root {
  --color-neutral: oklch(0.965 0.005 250);
  --color-neutral-alternate: var(--color-neutral);
}
```

### One component's colors

Each component has its own color tokens, named after it, like `--card-color-border-default`. They're all in [`styles/components`](https://github.com/kataui/kataui/tree/main/packages/tokens/styles/components).

To change one in your whole app, override it on `:root`. This makes every card's border red:

```css
:root {
  --card-color-border-default: red;
}
```

To change it in one part of a page, override it on a class there:

```css
.pricing {
  --card-color-border-default: red;
}
```

In one part of a page, use the component's own token, as above. A general token like `--color-border-default` only reaches components from `:root`, because that's where their tokens copy it.

## Fonts

Kata UI uses [Onest](https://fonts.google.com/specimen/Onest) for text and headings (weights 100 to 900), and [Martian Mono](https://fonts.google.com/specimen/Martian+Mono) for code (100 to 800). Both are variable fonts.

They come with this package. npm installs them from [Fontsource](https://fontsource.org), and your build tool (Vite, Next…) copies the font files into your app. They're served from your own site, with no requests to Google or anyone else.

### Using your own fonts

Load your fonts however you like, then override the font tokens on `:root`:

```css
:root {
  --font-family-default: "Your Font", sans-serif;
  --font-family-heading: "Your Font", sans-serif;
  --font-family-monospace: "Your Mono", monospace;
}
```

A browser only downloads a font file when text on the page uses it, so Onest and Martian Mono are then never downloaded.

### Build tools

`fonts.css` imports the Fontsource packages by name, so it needs a build tool that finds npm packages in CSS. Vite, Next and webpack all do.

## Light and dark mode

Set `data-color-scheme="light"` or `"dark"` on `<html>` (or any element). Without it, colors follow the system setting.

Tokens named for their role, like `--color-background-default` and `--card-color-border-default`, change with the mode. They use `light-dark()`, so they follow the CSS `color-scheme` of the element that uses them. That's how part of a page can be in the other mode, components included. The steps of a scale, like `--color-neutral-96`, are the same in both modes.

Alongside the mode, `colors.css` sets `--kata-color-scheme` to it and `--kata-color-scheme-inverse` to its opposite. Card's `inverse` uses them to switch to the opposite mode. They aren't tokens, so don't override them.

## Browser support

Chrome 131, Edge 131, Firefox 133 and Safari 18, or newer. Kata UI's colors use relative colors (`oklch(from …)`), including ones based on the text color (`currentColor`), and `light-dark()`, which older browsers don't have.

Your app needs no setup for this. By default, build tools like Next and Vite rewrite CSS for older browsers too, which adds fallbacks Kata UI doesn't use. The colors still work. If your app only supports the browsers above, you can say so in your app's `package.json`, and your CSS ships as written, and smaller:

```json
"browserslist": ["chrome 131", "edge 131", "firefox 133", "safari 18"]
```
