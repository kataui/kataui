# @kataui/tokens

Kata UI's design tokens: colors and fonts as plain CSS variables. `@kataui/react` installs this package for you.

## Files

| File                     | What it holds                                         |
| ------------------------ | ----------------------------------------------------- |
| `styles/base/colors.css` | Colors in three layers: primitive, semantic and theme |
| `styles/base/fonts.css`  | Font names and what each one is for                   |
| `styles/index.css`       | Imports both                                          |

## Using it without React

```css
@import "@kataui/tokens";

body {
  background: var(--color-background-default);
  color: var(--color-foreground-default);
}
```

## Changing colors

To change the neutral colors, override the neutral bases on `:root` in your own CSS. Each one recolors its whole 15-step scale:

```css
:root {
  --color-neutral-warm: oklch(0.96 0.01 60);
  --color-neutral-cool: oklch(0.42 0.01 250);
}
```

Or set one neutral for both scales:

```css
:root {
  --color-neutral: oklch(0.5 0.01 250);
}
```

Leave `--color-washi` and `--color-sumi` as they are: they're Kata UI's own named colors, and the neutral bases are there so you never need to change them.

## Light and dark mode

Set `data-color-scheme="light"` or `"dark"` on `<html>` (or any element). Without it, colors follow the system setting.

## Browser support

Chrome 123, Edge 123, Firefox 128 and Safari 18, or newer. Kata UI's colors use relative colors (`oklch(from …)`) and `light-dark()`, which older browsers don't have.

Your app needs no setup for this. By default, build tools like Next and Vite rewrite CSS for older browsers too, which adds fallbacks Kata UI doesn't use. The colors still work. If your app only supports the browsers above, you can say so in your app's `package.json`, and your CSS ships as written, and smaller:

```json
"browserslist": ["chrome 123", "edge 123", "firefox 128", "safari 18"]
```
