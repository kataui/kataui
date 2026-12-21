import { Stack } from "@kataui/react";
import { Route, Routes } from "react-router";
import { ButtonSection } from "./components/ButtonSection.tsx";
import { CardSection } from "./components/CardSection.tsx";
import { ColorTokenSection } from "./components/ColorTokenSection.tsx";
import { FontTokenSection } from "./components/FontTokenSection.tsx";
import { IconSection } from "./components/IconSection.tsx";
import { InputSection } from "./components/InputSection.tsx";
import { LinkSection } from "./components/LinkSection.tsx";
import { PageHeader } from "./components/page/PageHeader.tsx";
import { PageMain } from "./components/page/PageMain.tsx";
import { PageSideNav } from "./components/page/PageSideNav.tsx";
import { StackSection } from "./components/StackSection.tsx";
import { TextareaSection } from "./components/TextareaSection.tsx";

/**
 * One route for now: the whole page lives at "/".
 * Same groups and order as the side nav.
 */
export function App() {
  return (
    <>
      <PageHeader />
      <div className="layout">
        <PageSideNav />
        <PageMain>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Stack gap={0.75}>
                    <h1>Kata UI</h1>
                    <p>
                      Kata UI is a design system foundation with structured tokens, component
                      libraries in Figma and React, and clear documentation written for humans and
                      AI agents. Design tokens allow for easy theming, starting with color and font
                      foundations to individual component properties. Matching component libraries
                      help with easy transition between design and code. And documentation supports
                      anyone getting started and adapting Kata UI to their product.
                    </p>
                  </Stack>

                  <Stack id="tokens" gap={1.5}>
                    <h2>Tokens</h2>
                    <ColorTokenSection />
                    <FontTokenSection />
                  </Stack>

                  <Stack id="components" gap={1.5}>
                    <h2>Components</h2>
                    <ButtonSection />
                    <CardSection />
                    <IconSection />
                    <InputSection />
                    <LinkSection />
                    <StackSection />
                    <TextareaSection />
                  </Stack>
                </>
              }
            />
          </Routes>
        </PageMain>
      </div>
    </>
  );
}
