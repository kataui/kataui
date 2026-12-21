import { Stack } from "@kataui/react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "../Logo.tsx";
import "./PageSideNav.css";

/** Each link jumps to the section with that id on the page. */
const groups = [
  {
    heading: "Tokens",
    links: [
      { id: "colors", label: "Colors" },
      { id: "fonts", label: "Fonts" },
    ],
  },
  {
    heading: "Components",
    links: [
      { id: "button", label: "Button" },
      { id: "card", label: "Card" },
      { id: "icon", label: "Icon" },
      { id: "input", label: "Input" },
      { id: "link", label: "Link" },
      { id: "stack", label: "Stack" },
      { id: "textarea", label: "Textarea" },
    ],
  },
];

function SectionLinks({ currentId, onNavigate }: { currentId?: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Sections" className="page-side-nav">
      {groups.map((group) => (
        <Stack gap={0.75} key={group.heading}>
          <h6 className="page-side-nav-section-heading">{group.heading}</h6>
          <ul className="page-side-nav-list">
            {group.links.map((link) => (
              <li key={link.id}>
                <a
                  aria-current={link.id === currentId ? "location" : undefined}
                  className="page-side-nav-link"
                  href={`#${link.id}`}
                  onClick={onNavigate}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Stack>
      ))}
    </nav>
  );
}

/**
 * Finds the section at the top of the window, for the link highlight.
 * The last section counts once the page is scrolled to the end.
 */
function useCurrentSection() {
  const [currentId, setCurrentId] = useState<string>();

  useEffect(() => {
    const root = document.documentElement;
    const sections = groups
      .flatMap((group) => group.links)
      .map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null);
    let top = 0;

    function updateSection() {
      const atEnd =
        window.scrollY > 0 && window.scrollY + root.clientHeight >= root.scrollHeight - 1;
      const current = atEnd
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= top);
      setCurrentId(current?.id);
    }

    function updateLayout() {
      // Match native anchor jumps, allowing for fractional pixels at the landing position.
      top = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 1;
      updateSection();
    }

    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    observer.observe(document.body);
    window.addEventListener("resize", updateLayout);
    window.addEventListener("scroll", updateSection, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateLayout);
      window.removeEventListener("scroll", updateSection);
    };
  }, []);

  return currentId;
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
  const currentId = useCurrentSection();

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
      <SectionLinks currentId={currentId} />
    </aside>
  );
}

function MenuDrawer() {
  const drawer = useRef<HTMLDialogElement>(null);
  const currentId = useCurrentSection();

  function open() {
    const menu = drawer.current!;
    menu.showModal();
    // On short screens the current link may be below the fold.
    menu.querySelector('[aria-current="location"]')?.scrollIntoView({ block: "nearest" });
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
          <SectionLinks currentId={currentId} onNavigate={close} />
        </div>
      </dialog>
    </>
  );
}
