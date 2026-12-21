import "@kataui/tokens";
import "./Card.css";
import type { ComponentPropsWithRef, CSSProperties } from "react";

export type CardBackground = "raised" | "default" | "sunken" | "transparent";

export interface CardProps extends ComponentPropsWithRef<"div"> {
  /** The card's background: one of the three background tokens, or none. Defaults to transparent. */
  background?: CardBackground;
  /**
   * The border width in pixels. Defaults to 1. 0 removes the border (the card keeps a
   * transparent 1px one, so it stays the same size). Wider borders, like 1.5 or 2, make
   * the card grow by the extra width. `border` on its own means 1, `border={false}` means 0,
   * but prefer numbers.
   */
  border?: number | boolean;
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
  border = 1,
  inverse = false,
  className,
  style,
  children,
  ...props
}: CardProps) {
  // true and false are shorthands for 1 and 0. Negative widths mean no border.
  const width = border === true ? 1 : border === false ? 0 : Math.max(0, border);
  // 1px is Card.css's default, so only other widths need the variable.
  const widthStyle = width > 0 && width !== 1 ? ({ "--card-border-width": `${width}px` } as CSSProperties) : null;

  return (
    <div
      className={className ? `card ${className}` : "card"}
      data-background={background}
      data-border={width}
      data-inverse={inverse || undefined}
      style={widthStyle ? { ...widthStyle, ...style } : style}
      {...props}
    >
      {/* Passes the opposite mode on to what's inside. Takes no space: see Card.css. */}
      {inverse ? <div className="card-inverse-content">{children}</div> : children}
    </div>
  );
}
