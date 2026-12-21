import { Button, Icon } from "@kataui/react";
import { useSyncExternalStore } from "react";
import { type ColorScheme, colorSchemeKey } from "./colorScheme.ts";
import "./PageHeaderThemeSwitcher.css";

const nextScheme: Record<ColorScheme, ColorScheme> = {
  system: "light",
  light: "dark",
  dark: "system",
};

const labels: Record<ColorScheme, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

// The attribute on <html> is the one source of truth: the script in index.html sets it
// on load, and a click changes it. React re-renders when it changes.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-color-scheme"] });
  return () => observer.disconnect();
}

function getSnapshot(): ColorScheme {
  const scheme = document.documentElement.dataset.colorScheme;
  return scheme === "light" || scheme === "dark" ? scheme : "system";
}

/**
 * Cycles the theme: System → Light → Dark. Works the same as kataui-website's.
 * The light and dark example panels keep their own mode.
 */
export function PageHeaderThemeSwitcher() {
  const scheme = useSyncExternalStore(subscribe, getSnapshot);

  function handleClick() {
    const next = nextScheme[scheme];
    const root = document.documentElement;
    if (next === "system") {
      delete root.dataset.colorScheme;
      localStorage.removeItem(colorSchemeKey);
    } else {
      root.dataset.colorScheme = next;
      localStorage.setItem(colorSchemeKey, next);
    }
  }

  return (
    <Button className="page-header-theme-switcher" onClick={handleClick} variant="outline">
      <Icon icon="brightness" />
      Theme: {labels[scheme]}
    </Button>
  );
}
