import "@kataui/tokens";
import "./Input.css";
import type { ComponentPropsWithRef } from "react";

/** Every <input> prop works: value, placeholder, disabled, onChange… */
export type InputProps = ComponentPropsWithRef<"input">;

/**
 * A text field. One look for now: an inset background with a border.
 * type defaults to "text".
 */
export function Input({ type = "text", className, ...props }: InputProps) {
  return <input type={type} className={className ? `input ${className}` : "input"} {...props} />;
}
