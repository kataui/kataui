import { Stack } from "@kataui/react";
import { useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { pageGroups } from "../../pages/navigation.tsx";
import { Logo } from "../Logo.tsx";
import "./PageSideNav.css";

/** One link per page, in the groups from pages/navigation.tsx. The page you're on is highlighted. */
function PageLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Pages" className="page-side-nav">
      {pageGroups.map((group) => (
        <Stack gap={0.75} key={group.heading}>
          <h6 className="page-side-nav-section-heading">{group.heading}</h6>
          <ul className="page-side-nav-list">
            {group.pages.map((page) => (
              <li key={page.path}>
                {/* NavLink sets aria-current="page" on the page you're on. */}
                <NavLink className="page-side-nav-link" end onClick={onNavigate} to={page.path}>
                  {page.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </Stack>
      ))}
    </nav>
  );
}

/**
 * The desktop sidebar, or with `mobile`, the menu button and drawer for PageHeader.
 * CSS shows one or the other, depending on the screen width.
 */
export function PageSideNav({ mobile = false }: { mobile?: boolean }) {
  return mobile ? <MenuDrawer /> : <Sidebar />;
}

function Sidebar() {
  const sidebar = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = sidebar.current!;

    // Let the whole page scroll if the last link would be out of reach below the header.
    function update() {
      const top = parseFloat(getComputedStyle(element).top) || 0;
      element.toggleAttribute("data-sticky", element.offsetHeight + top <= window.innerHeight);
    }

    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside className="page-sidebar" ref={sidebar}>
      <PageLinks />
    </aside>
  );
}

function MenuDrawer() {
  const drawer = useRef<HTMLDialogElement>(null);

  function open() {
    const menu = drawer.current!;
    menu.showModal();
    // On short screens the current link may be below the fold.
    menu.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" });
  }

  function close() {
    drawer.current?.close();
  }

  // The desktop sidebar takes over when the mobile layout ends.
  useEffect(() => {
    const screen = window.matchMedia("(max-width: 54rem)");
    screen.addEventListener("change", close);
    return () => screen.removeEventListener("change", close);
  }, []);

  return (
    <>
      <button
        aria-haspopup="dialog"
        aria-label="Open menu"
        className="page-side-nav-open"
        onClick={open}
        type="button"
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      <dialog
        aria-label="Preview navigation"
        className="page-drawer"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        ref={drawer}
      >
        <div className="page-drawer-panel">
          <div className="page-drawer-bar">
            <button aria-label="Close menu" onClick={close} type="button">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
            <Logo className="page-drawer-logo" />
          </div>
          <PageLinks onNavigate={close} />
        </div>
      </dialog>
    </>
  );
}
