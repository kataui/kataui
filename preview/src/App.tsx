import { useEffect, useRef } from "react";
import { Route, Routes, useLocation, useNavigationType } from "react-router";
import { PageHeader } from "./components/page/PageHeader.tsx";
import { PageMain } from "./components/page/PageMain.tsx";
import { PageSideNav } from "./components/page/PageSideNav.tsx";
import { pageGroups } from "./pages/navigation.tsx";
import { HomePage } from "./pages/HomePage.tsx";

/**
 * Moves the window when a link changes the page or its #section, since the router
 * stops the browser from doing it. A new page starts at once, at its top or its section.
 * On the same page it glides, like before (scroll-behavior in global.css).
 * Back, forward and reload are left to the browser, which restores where you were.
 */
function ScrollToLocation() {
  const { hash, key, pathname } = useLocation();
  const navigationType = useNavigationType();
  const lastPathname = useRef<string>(undefined);

  useEffect(() => {
    const samePage = lastPathname.current === pathname;
    const firstRender = lastPathname.current === undefined;
    lastPathname.current = pathname;
    if (firstRender || navigationType === "POP") return;

    const behavior = samePage ? "auto" : "instant";
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView({ behavior });
    else window.scrollTo({ behavior, top: 0 });
  }, [hash, key, navigationType, pathname]);

  return null;
}

/** The home page, then every page in pages/navigation.tsx, which the side nav lists too. */
export function App() {
  return (
    <>
      <ScrollToLocation />
      <PageHeader />
      <div className="layout">
        <PageSideNav />
        <PageMain>
          <Routes>
            <Route path="/" element={<HomePage />} />
            {pageGroups.flatMap((group) =>
              group.pages.map((page) => (
                <Route element={page.element} key={page.path} path={page.path} />
              )),
            )}
          </Routes>
        </PageMain>
      </div>
    </>
  );
}
