import "@kataui/tokens";
import "./Card.css";
import type { ComponentPropsWithRef } from "react";

export type CardVariant = "solid" | "outline";

export interface CardProps extends ComponentPropsWithRef<"div"> {
  /** solid: raised background, no border. outline: border, no background. Defaults to solid. */
  variant?: CardVariant;
}

/**
 * A surface that groups related content. Put anything inside: headings get
 * Card's heading color and font, everything else its text color.
 * variant becomes data-variant, which Card.css reads.
 */
export function Card({ variant = "solid", className, ...props }: CardProps) {
  return (
    <div className={className ? `card ${className}` : "card"} data-variant={variant} {...props} />
  );
}
