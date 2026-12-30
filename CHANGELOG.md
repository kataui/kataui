# Changelog

## 0.4.0 (2026-12-30)

### Breaking changes

- Card: `variant` is removed. Use `background` and `border`.
  - `variant="outline"` → remove the prop. A border and a transparent background are now the defaults.
  - `variant="solid"` → `background="raised" border={0}`
  - No `variant` → the default changed (it was solid). To keep the old look, add `background="raised" border={0}`.
  - The `CardVariant` type is replaced by `CardBackground`.
- Card tokens renamed:
  - `--card-color-solid-background` → `--card-color-background-raised`
  - `--card-color-outline-border` → `--card-color-border-default`
  - `--card-color-heading` → `--card-color-foreground-strong`
  - `--card-color-foreground` → `--card-color-foreground-default`

### Added

- Icon component: 70 Tabler icons by name, or any icon component. `@tabler/icons-react` is now a dependency of `@kataui/react`.
- Card: `background` (raised, default, sunken, transparent), `border` and `inverse` props. `border` is a width in pixels (default 1, `0` for none). `border` on its own means 1 and `border={false}` means 0.
- Stack: `align` (stretch, start, center, end, baseline) and `justify` (start, center, end, space-between, space-around, space-evenly) props. The defaults, stretch and start, look the same as before.
- Tokens: `--card-color-background-default`, `--card-color-background-sunken`.
- Tokens: inverse colors (`--color-background-inverse-*`, `--color-foreground-inverse-*`, `--color-border-inverse-default`, `--color-focus-ring-inverse-default`).
- Tokens: `--kata-color-scheme` and `--kata-color-scheme-inverse`.

### Changed

- Button, Card and Input use the font size and line height tokens instead of fixed values. On small screens, their text is now 15px instead of 16px.
- Button has a 0.5rem gap between an icon and its text.
- Button, Card, Input, Textarea and the Link focus ring have a 0.25rem border radius (was 0.1875rem).
- Fonts: Onest and Martian Mono are updated to Fontsource 6. Martian Mono now has its own `→`, which used to come from a system font.

### Fixed

- Card: a card inside another card no longer picks up the outer card's background or border.
- Stack: a stack inside another stack no longer picks up the outer stack's gap. If you relied on that, give the inner stack its own `gap`.
- Changing a token on `:root` now works even when your CSS loads before Kata UI's, as it does in new Vite and Next apps. A change that did nothing before may start to show.
- Your own class on a component now works in places where it was ignored, as long as your CSS loads after Kata UI's. A class that did nothing before may start to show:
  - Stack: `flex-direction`
  - Link: `text-decoration`
  - Button, Input and Textarea: `:hover` styles, such as `.my-button:hover`. Button's `:active` too.

## 0.3.0 (2026-12-17)

### Breaking changes

- Neutral colors rebuilt. washi and sumi are replaced by sand and slate. neutral-warm and neutral-cool are replaced by neutral and neutral-alternate, with new steps (20 to 99).
- The light and dark semantic tokens are removed (`--color-background-light-*`, `--color-foreground-dark-*` and so on). Use the mode-aware tokens (`--color-background-raised` and so on).
- `--color-focus-ring` → `--color-focus-ring-default`

## 0.2.0 (2026-12-13)

### Breaking changes

- Button: `variant` defaults to `outline` (was `solid`).
- Fonts: Onest and Martian Mono replace Inter, Spline Sans and Spline Sans Mono (`--font-family-onest`, `--font-family-martian-mono`).
- global.css resets margin and padding on every element.
- Higher browser minimums: Chrome and Edge 131, Firefox 133 (were 123 and 128). Safari stays at 18.

### Added

- Link component (`nav`, `inline`).
- Tokens: font sizes (`xsmall` to `xlarge`), line heights (`default`, `heading`), `--color-focus-ring`.

### Changed

- Input and Textarea side padding: 0.75rem (was 1rem).
- Textarea inherits its font instead of setting it.
- Button and Input focus rings use `--color-focus-ring`.

## 0.1.1 (2026-12-09)

### Added

- Textarea component, with its tokens.

## 0.1.0 (2026-12-08)

First release: tokens (primitive, semantic, theme), light and dark mode, and Button, Card, Input and Stack.
