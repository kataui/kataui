import type { ReactNode } from "react";
import { ButtonPage } from "./components/ButtonPage.tsx";
import { CardPage } from "./components/CardPage.tsx";
import { IconPage } from "./components/IconPage.tsx";
import { InputPage } from "./components/InputPage.tsx";
import { LinkPage } from "./components/LinkPage.tsx";
import { StackPage } from "./components/StackPage.tsx";
import { TextareaPage } from "./components/TextareaPage.tsx";
import { ColorsPage } from "./foundations/ColorsPage.tsx";
import { IconographyPage } from "./foundations/IconographyPage.tsx";
import { TypographyPage } from "./foundations/TypographyPage.tsx";

export interface Page {
  label: string;
  path: string;
  element: ReactNode;
}

/**
 * Every page except the home page, in groups. App's routes and the side nav both use this,
 * so adding a page here adds its route and its link.
 */
export const pageGroups: { heading: string; pages: Page[] }[] = [
  {
    heading: "Foundations",
    pages: [
      { label: "Colors", path: "/foundations/colors", element: <ColorsPage /> },
      { label: "Typography", path: "/foundations/typography", element: <TypographyPage /> },
      { label: "Iconography", path: "/foundations/iconography", element: <IconographyPage /> },
    ],
  },
  {
    heading: "Components",
    pages: [
      { label: "Button", path: "/components/button", element: <ButtonPage /> },
      { label: "Card", path: "/components/card", element: <CardPage /> },
      { label: "Icon", path: "/components/icon", element: <IconPage /> },
      { label: "Input", path: "/components/input", element: <InputPage /> },
      { label: "Link", path: "/components/link", element: <LinkPage /> },
      { label: "Stack", path: "/components/stack", element: <StackPage /> },
      { label: "Textarea", path: "/components/textarea", element: <TextareaPage /> },
    ],
  },
];
