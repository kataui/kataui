import type { ReactNode } from "react";
import "./PageMain.css";

/** The page's main content, to the right of the side nav. */
export function PageMain({ children }: { children: ReactNode }) {
  return <main className="page-main">{children}</main>;
}
