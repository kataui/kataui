import type { ComponentPropsWithRef } from "react";
import "./Logo.css";

export type LogoProps = Omit<ComponentPropsWithRef<"span">, "children"> & {
  size?: number;
};

/** Pick the master by display size so the gaps stay clear at small sizes. */
export function Logo({ size = 32, className, style, ...props }: LogoProps) {
  const master = size <= 20 ? 16 : size <= 48 ? 32 : 64;

  return (
    <span
      role="img"
      aria-label="Kata UI"
      className={className ? `kata-logo ${className}` : "kata-logo"}
      style={{
        width: size,
        height: size,
        maskImage: `url(/brand/kata-ui-${master}.svg)`,
        ...style,
      }}
      {...props}
    />
  );
}
