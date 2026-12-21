import "@kataui/tokens";
import "./Card.css";
import type { ComponentPropsWithRef } from "react";

export type CardBackground = "raised" | "default" | "sunken" | "transparent";

export interface CardProps extends ComponentPropsWithRef<"div"> {
  /** The card's background: one of the three background tokens, or none. Defaults to transparent. */
  background?: CardBackground;
  /** A 1px border. Defaults to true. */
  border?: boolean;
  /**
   * Switches the card, and everything inside it, to the opposite of the light or dark
   * mode around it. Use it with a background: with transparent, the text flips but the
   * page behind it doesn't.
   */
  inverse?: boolean;
}

/**
 * A surface that groups related content. Put anything inside: headings get
 * Card's heading color and font, everything else its text color.
 * The props become data attributes, which Card.css reads.
 */
export function Card({
  background = "transparent",
  border = true,
  inverse = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={className ? `card ${className}` : "card"}
      data-background={background}
      data-border={border || undefined}
      data-inverse={inverse || undefined}
      {...props}
    >
      {/* Passes the opposite mode on to what's inside. Takes no space: see Card.css. */}
      {inverse ? <div className="card-inverse-content">{children}</div> : children}
    </div>
  );
}
