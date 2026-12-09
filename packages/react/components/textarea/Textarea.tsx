import "@kataui/tokens";
import "./Textarea.css";
import type { ComponentPropsWithRef } from "react";

/** Every <textarea> prop works: value, placeholder, rows, disabled, onChange… */
export type TextareaProps = ComponentPropsWithRef<"textarea">;

/**
 * A multi-line text field. Looks like Input.
 * rows defaults to 3. The user can drag it taller.
 */
export function Textarea({ rows = 3, className, ...props }: TextareaProps) {
  return (
    <textarea rows={rows} className={className ? `textarea ${className}` : "textarea"} {...props} />
  );
}
