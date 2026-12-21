/*
  Light or dark mode. @kataui/tokens reads data-color-scheme on <html>:
  "light" or "dark", or no attribute to follow the system setting.
  The choice is kept in localStorage under this key. The script in index.html
  reads the same key before the page paints.
*/

export type ColorScheme = "system" | "light" | "dark";

export const colorSchemeKey = "kataui-color-scheme";
