import { Logo } from "../Logo.tsx";
import { PageHeaderThemeSwitcher } from "./PageHeaderThemeSwitcher.tsx";
import { PageSideNav } from "./PageSideNav.tsx";
import "./PageHeader.css";

/**
 * The bar at the top of the page, on every screen size:
 * the logo and "Kata UI" on the left, the theme switcher on the right.
 * On mobile the menu button comes first, and the logo shows without the text.
 */
export function PageHeader() {
  return (
    <header className="page-header">
      <div className="page-header-content">
        <div className="page-header-start">
          <PageSideNav mobile />
          <a className="page-header-logo" href="#">
            <Logo size={24} />
            <span className="page-header-logotype">Kata UI</span>
          </a>
        </div>
        <PageHeaderThemeSwitcher />
      </div>
    </header>
  );
}
