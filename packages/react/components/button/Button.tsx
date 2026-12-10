import "@kataui/tokens";
import "./Button.css";
import type { ComponentPropsWithRef } from "react";

/** Only neutral for now. Primary and secondary come later. */
export type ButtonColor = "neutral";

export type ButtonVariant = "solid" | "outline" | "ghost";

export interface ButtonProps extends Omit<ComponentPropsWithRef<"button">, "color"> {
  /** Color family. Defaults to neutral. */
  color?: ButtonColor;
  /** How the button looks. Defaults to outline. */
  variant?: ButtonVariant;
}

/**
 * A button. Each prop becomes a data attribute with the same name,
 * which Button.css reads: variant="solid" → data-variant="solid".
 * type defaults to "button", so a Button inside a form doesn't submit it unless asked to.
 */
export function Button({
  color = "neutral",
  variant = "outline",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={className ? `button ${className}` : "button"}
      data-color={color}
      data-variant={variant}
      {...props}
    />
  );
}
