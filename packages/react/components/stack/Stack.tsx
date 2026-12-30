import "./Stack.css";
import type { ComponentPropsWithRef, CSSProperties } from "react";

export type StackDirection = "row" | "column";
export type StackAlign = "stretch" | "start" | "center" | "end" | "baseline";
export type StackJustify = "start" | "center" | "end" | "space-between" | "space-around" | "space-evenly";

export interface StackProps extends ComponentPropsWithRef<"div"> {
  /** Which way the children flow. Defaults to column. */
  direction?: StackDirection;
  /** Space between the children, in rem: gap={1} → 1rem. Defaults to 0. */
  gap?: number;
  /** Where the children sit across the direction: up and down in a row, left and right in a column. Defaults to stretch. */
  align?: StackAlign;
  /** Where the children sit along the direction: left and right in a row, up and down in a column. Defaults to start. */
  justify?: StackJustify;
}

/**
 * Lays its children out in a column or a row, with even space between them.
 * direction, align and justify become data attributes, which Stack.css reads.
 * gap goes into the --stack-gap variable, so any value works without a class per size.
 * Every stack sets its own, so a stack inside another one keeps its own gap.
 */
export function Stack({
  direction = "column",
  gap = 0,
  align = "stretch",
  justify = "start",
  className,
  style,
  ...props
}: StackProps) {
  return (
    <div
      className={className ? `stack ${className}` : "stack"}
      data-direction={direction}
      data-align={align}
      data-justify={justify}
      style={{ "--stack-gap": `${gap}rem`, ...style } as CSSProperties}
      {...props}
    />
  );
}
