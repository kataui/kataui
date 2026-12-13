import { Stack } from "@kataui/react";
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
      { id: "input", label: "Input" },
      { id: "link", label: "Link" },
      { id: "stack", label: "Stack" },
      { id: "textarea", label: "Textarea" },
    ],
  },
];

function PageSideNav() {
  return (
    <nav aria-label="Sections" className="page-side-nav">
      <a className="page-side-nav-logo" href="#">
        Kata UI
      </a>
      {groups.map((group) => (
        <Stack gap={0.75} key={group.heading}>
          <h6 className="page-side-nav-section-heading">{group.heading}</h6>
          <ul className="page-side-nav-list">
            {group.links.map((link) => (
              <li key={link.id}>
                <a className="page-side-nav-link" href={`#${link.id}`}>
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

export { PageSideNav };
