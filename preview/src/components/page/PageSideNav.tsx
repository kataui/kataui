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

export function PageSideNav() {
  const sidebar = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const [currentId, setCurrentId] = useState<string>();

  useEffect(() => {
    const element = sidebar.current!;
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
      // Let the whole page scroll if the last link would be out of reach.
      element.toggleAttribute("data-sticky", element.offsetHeight <= window.innerHeight);
      // The desktop sidebar becomes visible again when the mobile layout ends.
      if (element.offsetWidth && drawer.current?.open) drawer.current.close();
      // Match native anchor jumps, allowing for fractional pixels at the landing position.
      top = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 1;
      updateSection();
    }

    const observer = new ResizeObserver(updateLayout);
    observer.observe(element);
    observer.observe(document.body);
    window.addEventListener("resize", updateLayout);
    window.addEventListener("scroll", updateSection, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateLayout);
      window.removeEventListener("scroll", updateSection);
    };
  }, []);

  function open() {
    const menu = drawer.current!;
    menu.showModal();
    // On short screens the current link may be below the fold.
    menu.querySelector('[aria-current="location"]')?.scrollIntoView({ block: "nearest" });
  }

  function close() {
    drawer.current?.close();
  }

  const logo = (
    <a className="page-side-nav-logo" href="#">
      <Logo />
    </a>
  );

  return (
    <>
      <aside className="page-sidebar" ref={sidebar}>
        {logo}
        <SectionLinks currentId={currentId} />
      </aside>

      <header className="page-mobile-bar">
        <button aria-haspopup="dialog" aria-label="Open menu" onClick={open} type="button">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        {logo}
      </header>

      <dialog
        aria-label="Preview navigation"
        className="page-drawer"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        ref={drawer}
      >
        <div className="page-drawer-panel">
          <div className="page-mobile-bar">
            <button aria-label="Close menu" onClick={close} type="button">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
            <Logo className="page-side-nav-logo" />
          </div>
          <SectionLinks currentId={currentId} onNavigate={close} />
        </div>
      </dialog>
    </>
  );
}
