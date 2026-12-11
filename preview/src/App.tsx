import { ButtonSection } from "./components/ButtonSection.tsx";
import { CardSection } from "./components/CardSection.tsx";
import { ColorTokenSection } from "./components/ColorTokenSection.tsx";
import { FontTokenSection } from "./components/FontTokenSection.tsx";
import { InputSection } from "./components/InputSection.tsx";
import { SideMenu } from "./components/SideMenu.tsx";
import { StackSection } from "./components/StackSection.tsx";
import { TextareaSection } from "./components/TextareaSection.tsx";

/** Same groups and order as the side menu. */
export function App() {
  return (
    <div className="layout">
      <SideMenu />
      <main className="page">
        <h1>Kata UI</h1>
        <p>
          Kata UI is an open-source design system foundation by Aster Lab: a black-and-white base of
          CSS tokens, React components built on them, and a Figma library that matches the code
          1-to-1. You theme it by overriding the tokens. This page shows every token and component
          in light and dark mode.
        </p>

        <section id="tokens">
          <h2>Tokens</h2>
          <ColorTokenSection />
          <FontTokenSection />
        </section>

        <section id="components">
          <h2>Components</h2>
          <ButtonSection />
          <CardSection />
          <InputSection />
          <StackSection />
          <TextareaSection />
        </section>
      </main>
    </div>
  );
}
