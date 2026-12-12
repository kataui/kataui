import { ButtonSection } from "./components/ButtonSection.tsx";
import { CardSection } from "./components/CardSection.tsx";
import { ColorTokenSection } from "./components/ColorTokenSection.tsx";
import { FontTokenSection } from "./components/FontTokenSection.tsx";
import { InputSection } from "./components/InputSection.tsx";
import { PageMain } from "./components/page/PageMain.tsx";
import { PageSideNav } from "./components/page/PageSideNav.tsx";
import { StackSection } from "./components/StackSection.tsx";
import { TextareaSection } from "./components/TextareaSection.tsx";

/** Same groups and order as the side nav. */
export function App() {
  return (
    <div className="layout">
      <PageSideNav />
      <PageMain>
        <h1>Kata UI</h1>
        <p>
          Kata UI is a design system foundation with a comprehensive React library
          and a corresponding Figma component library for easy transition between
          design and code. Kata's set of structured tokens allow for easy theming
          of everything from colors, fonts, and spacing, to component-specific
          properties.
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
      </PageMain>
    </div>
  );
}
