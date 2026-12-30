# @kataui/react

Kata UI's React components. Each component brings its own CSS and Kata UI's tokens (`@kataui/tokens`, installed for you).

## Install

In a React 19 project:

```bash
npm install @kataui/react
```

## Use

```tsx
import { Button } from "@kataui/react";

export default function Page() {
  return <Button>Save</Button>;
}
```

No CSS import or setup needed. The fonts come with it too: Onest for text and Martian Mono for code. To use your own, see [Fonts in @kataui/tokens](https://github.com/kataui/kataui/tree/main/packages/tokens#fonts).

To change colors, for all of Kata UI or for one component, see [Changing colors in @kataui/tokens](https://github.com/kataui/kataui/tree/main/packages/tokens#changing-colors).

### The rest of your page

Kata UI also styles the page around its components. It removes the default margins and padding from every element, and sets the text styles of `body`, headings, `code` and `pre`.

It doesn't set the page's background or text color. To use Kata UI's, add this to your CSS:

```css
body {
  background: var(--color-background-default);
  color: var(--color-foreground-default);
}
```

## Button

| Prop      | Values                            | Default     |
| --------- | --------------------------------- | ----------- |
| `variant` | `"solid"`, `"outline"`, `"ghost"` | `"outline"` |
| `color`   | `"neutral"`                       | `"neutral"` |

Every other `<button>` prop works too (`onClick`, `disabled`, `type`…). `type` defaults to `"button"`, so a Button inside a form doesn't submit it unless you set `type="submit"`.

Each prop becomes a data attribute with the same name, which you can see when you inspect the page: `variant="outline"` → `data-variant="outline"`.

## Card

A surface that groups related content. Put anything inside: headings get Card's heading color and font, everything else its text color.

```tsx
<Card>
  <Stack gap={0.25}>
    <h3>Card heading</h3>
    <p>A short description of what this card is about.</p>
  </Stack>
  <Stack direction="row" gap={0.5}>
    <Input aria-label="Email" placeholder="name@company.com" />
    <Button>Button</Button>
  </Stack>
</Card>
```

| Prop         | Values                                               | Default         |
| ------------ | ---------------------------------------------------- | --------------- |
| `background` | `"raised"`, `"default"`, `"sunken"`, `"transparent"` | `"transparent"` |
| `border`     | a width in pixels: `0`, `1`, `1.5`, `2`…             | `1`             |
| `inverse`    | `true`, `false`                                      | `false`         |

`background` uses the background token with the same name: `raised` is the lightest and `sunken` the darkest, in both modes. Every other `<div>` prop works too.

`border` is the border width in pixels. `border={0}` removes it, but the card keeps a transparent 1px border, so it's the same size as with `border={1}`. A wider border, like `border={1.5}` or `border={2}`, makes the card grow by the extra width, so it sits slightly out of line with 1px cards next to it. `border` on its own means `1` and `border={false}` means `0`, but prefer numbers.

```tsx
<Card border={0}>No border</Card>
<Card border={2}>A 2px border</Card>
```

In Figma, Card's `border` property has only `0` and `1` for now. For a wider border, change the stroke weight on the instance.

`inverse` switches the card, and everything inside it, to the opposite of the light or dark mode around it. Use it with a `background`. With `transparent`, the text flips but the page behind it doesn't, so it can be hard to read.

```tsx
<Card background="raised" inverse>
  <h3>Dark on a light page, light on a dark one</h3>
  <Button>Button</Button>
</Card>
```

In Figma, Card has no `inverse` property. Instead, set the card's theme mode in Appearance to the opposite of the page's: dark on a light page, light on a dark one. In code, that's `inverse`.

## Icon

An icon from [Tabler](https://tabler.io/icons), sized to the text around it.

```tsx
<Button>
  <Icon icon="plus" />
  Add
</Button>
```

| Prop    | Values                                    | Default  |
| ------- | ----------------------------------------- | -------- |
| `icon`  | an icon name, or any other icon component | required |
| `label` | what the icon means, for screen readers   | none     |

Kata UI includes 70 Tabler icons, with Tabler's names (`"arrow-right"`, `"calendar"`, `"x"`…). Your editor suggests them as you type, and the `IconName` type lists them. To use any other Tabler icon, install `@tabler/icons-react` in your app and pass the icon's component:

```bash
npm install @tabler/icons-react
```

```tsx
import { IconCompass } from "@tabler/icons-react";

<Icon icon={IconCompass} label="Explore" />;
```

Icons from other sets, like Lucide, work the same way and get the same size and stroke.

The icon is `1.25em` (20px next to 16px text) and draws in the text color. Without `label`, screen readers skip it, which is right when text next to it already says what it means. Every other `<svg>` prop works too.

## Input

A text field.

```tsx
<label>
  Email
  <Input name="email" type="email" placeholder="name@company.com" />
</label>
```

Put each Input in a `<label>`, so everyone knows what to type, including people who use a screen reader. If there's no room for a visible label, use `aria-label` instead.

Every `<input>` prop works (`value`, `placeholder`, `disabled`, `onChange`…). `type` defaults to `"text"`. Input is the same height as Button, so the two line up in a row.

## Link

A link that takes its font and color from the text around it. On hover, it gets a little darker.

```tsx
<Link href="/docs">Docs</Link>

<p>
  Read the <Link href="/guide" variant="inline">setup guide</Link> first.
</p>
```

| Prop      | Values              | Default |
| --------- | ------------------- | ------- |
| `variant` | `"nav"`, `"inline"` | `"nav"` |

`nav` is underlined on hover, for menus and lists of links. `inline` is always underlined, for links in running text. Every other `<a>` prop works too (`href`, `target`…): `target="_blank"` opens the link in a new tab.

Link is a plain `<a>`. In Next.js or React Router, it reloads the page instead of using the router.

## Stack

Lays its children out in a column or a row, with even space between them.

```tsx
<Stack gap={1}>
  <h2>Title</h2>
  <Stack direction="row" gap={0.5}>
    <Button variant="solid">Save</Button>
    <Button variant="outline">Cancel</Button>
  </Stack>
</Stack>
```

| Prop        | Values                                                                                | Default     |
| ----------- | ------------------------------------------------------------------------------------- | ----------- |
| `direction` | `"column"`, `"row"`                                                                   | `"column"`  |
| `gap`       | a number, in rem                                                                      | no gap      |
| `align`     | `"stretch"`, `"start"`, `"center"`, `"end"`, `"baseline"`                             | `"stretch"` |
| `justify`   | `"start"`, `"center"`, `"end"`, `"space-between"`, `"space-around"`, `"space-evenly"` | `"start"`   |

`justify` places the children along the Stack's direction, and `align` places them across it. In a row, `justify` is left and right, and `align` is up and down. In a column, it's the other way around. The values work as they do in CSS, for `justify-content` and `align-items`.

```tsx
<Stack direction="row" gap={1} align="center" justify="space-between">
  <h2>Projects</h2>
  <Button>New project</Button>
</Stack>
```

`align="baseline"` lines up the text in a row, even when the sizes differ. `justify` only shows when there's room to spare, so in a column the Stack needs a height.

Every other `<div>` prop works too (`className`, `style`…).

## Textarea

A multi-line text field. It looks like Input.

```tsx
<label>
  Message
  <Textarea name="message" placeholder="Write a message" />
</label>
```

Like Input, it needs a label. Every `<textarea>` prop works (`value`, `placeholder`, `disabled`, `onChange`…). `rows` defaults to `3`. The user can drag it taller.

## Light and dark mode

Set `data-color-scheme="light"` or `"dark"` on `<html>` (or any element). Without it, colors follow the system setting.

## Browser support

Chrome 131, Edge 131, Firefox 133 and Safari 18, or newer. Kata UI's colors use relative colors (`oklch(from …)`), including ones based on the text color (`currentColor`), and `light-dark()`, which older browsers don't have.

Your app needs no setup for this. By default, build tools like Next and Vite rewrite CSS for older browsers too, which adds fallbacks Kata UI doesn't use. The colors still work. If your app only supports the browsers above, you can say so in your app's `package.json`, and your CSS ships as written, and smaller:

```json
"browserslist": ["chrome 131", "edge 131", "firefox 133", "safari 18"]
```
