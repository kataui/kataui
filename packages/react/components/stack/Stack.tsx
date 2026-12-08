import "./Stack.css";
import type { ComponentPropsWithRef, CSSProperties } from "react";

export type StackDirection = "row" | "column";

export interface StackProps extends ComponentPropsWithRef<"div"> {
  /** Which way the children flow. Defaults to column. */
  direction?: StackDirection;
  /** Space between the children, in rem: gap={1} → 1rem. */
  gap?: number;
}

/**
 * Lays its children out in a column or a row, with even space between them.
 * direction becomes data-direction, which Stack.css reads.
 * gap goes into the --stack-gap variable, so any value works without a class per size.
 */
export function Stack({ direction = "column", gap, className, style, ...props }: StackProps) {
  return (
    <div
      className={className ? `stack ${className}` : "stack"}
      data-direction={direction}
      style={
        gap === undefined ? style : ({ "--stack-gap": `${gap}rem`, ...style } as CSSProperties)
      }
      {...props}
    />
  );
}
