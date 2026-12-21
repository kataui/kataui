import "./Icon.css";
import type { ComponentPropsWithRef, ComponentType, SVGProps } from "react";
import { icons } from "./icons.js";

/** The name of an icon in Kata UI's list, such as "arrow-right". */
export type IconName = keyof typeof icons;

export interface IconProps extends ComponentPropsWithRef<"svg"> {
  /**
   * A name from Kata UI's list, such as "arrow-right",
   * or any other icon component, such as one from Tabler or Lucide.
   */
  icon: IconName | ComponentType<SVGProps<SVGSVGElement>>;
  /**
   * What the icon means, for screen readers. Leave it out when text next to the icon
   * already says it: the icon is then hidden from screen readers.
   */
  label?: string;
}

/**
 * An icon that sizes itself to the text around it.
 * Its size, stroke width and line ends are set in Icon.css, which wins over the icon's
 * own attributes. So icons passed in with icon={…} look the same as the built-in ones.
 */
export function Icon({ icon, label, className, ...props }: IconProps) {
  const Svg = typeof icon === "string" ? icons[icon] : icon;
  return (
    <Svg
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={className ? `icon ${className}` : "icon"}
      role={label ? "img" : undefined}
      {...props}
    />
  );
}
