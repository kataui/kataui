# @kataui/react

Kata UI's React components. Each component brings its own CSS and Kata UI's tokens (`@kataui/tokens`, installed for you).

## Install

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
    <Input placeholder="Placeholder" />
    <Button>Button</Button>
  </Stack>
</Card>
```

| Prop      | Values                 | Default   |
| --------- | ---------------------- | --------- |
| `variant` | `"solid"`, `"outline"` | `"solid"` |

`solid` has a raised background and no border. `outline` has a border and no background. Every other `<div>` prop works too.

## Input

A text field.

```tsx
<Input placeholder="name@company.com" />
```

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
    <Button>Save</Button>
    <Button variant="outline">Cancel</Button>
  </Stack>
</Stack>
```

| Prop        | Values              | Default    |
| ----------- | ------------------- | ---------- |
| `direction` | `"column"`, `"row"` | `"column"` |
| `gap`       | a number, in rem    | no gap     |

Every other `<div>` prop works too (`className`, `style`…).

## Textarea

A multi-line text field. It looks like Input.

```tsx
<Textarea placeholder="Write a message" />
```

Every `<textarea>` prop works (`value`, `placeholder`, `disabled`, `onChange`…). `rows` defaults to `3`. The user can drag it taller.

## Light and dark mode

Set `data-color-scheme="light"` or `"dark"` on `<html>` (or any element). Without it, colors follow the system setting.

## Browser support

Chrome 131, Edge 131, Firefox 133 and Safari 18, or newer. Kata UI's colors use relative colors (`oklch(from …)`), including ones based on the text color (`currentColor`), and `light-dark()`, which older browsers don't have.

Your app needs no setup for this. By default, build tools like Next and Vite rewrite CSS for older browsers too, which adds fallbacks Kata UI doesn't use. The colors still work. If your app only supports the browsers above, you can say so in your app's `package.json`, and your CSS ships as written, and smaller:

```json
"browserslist": ["chrome 131", "edge 131", "firefox 133", "safari 18"]
```
