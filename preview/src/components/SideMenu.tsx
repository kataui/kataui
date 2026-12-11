import "./SideMenu.css";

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
      { id: "stack", label: "Stack" },
      { id: "textarea", label: "Textarea" },
    ],
  },
];

/** The menu on the left. It stays in view while the page scrolls. */
export function SideMenu() {
  return (
    <nav aria-label="Sections" className="side-menu">
      {/* Text for now. A logo replaces it later. "#" scrolls back to the top. */}
      <a className="side-menu-home" href="#">
        Kata UI
      </a>
      {groups.map((group) => (
        <div key={group.heading}>
          <p className="side-menu-heading">{group.heading}</p>
          <ul className="side-menu-list">
            {group.links.map((link) => (
              <li key={link.id}>
                <a className="side-menu-link" href={`#${link.id}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
