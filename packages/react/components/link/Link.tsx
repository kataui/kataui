import "@kataui/tokens";
import "./Link.css";
import type { ComponentPropsWithRef } from "react";

export type LinkVariant = "nav" | "inline";

export interface LinkProps extends ComponentPropsWithRef<"a"> {
  /**
   * nav: underlined on hover, for menus and lists of links.
   * inline: always underlined, for links in running text. Defaults to nav.
   */
  variant?: LinkVariant;
}

/**
 * A link: an <a> that takes its font and color from the text around it.
 * variant becomes data-variant, which Link.css reads.
 * Every <a> prop works too, such as target="_blank" to open it in a new tab.
 */
export function Link({ variant = "nav", className, ...props }: LinkProps) {
  return (
    <a className={className ? `link ${className}` : "link"} data-variant={variant} {...props} />
  );
}
