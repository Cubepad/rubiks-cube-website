import { Suspense, ViewTransition } from "react";
import { Route, Routes, useLocation } from "react-router";
import { pages } from "./pageLoaders";

// Fades from one page to the next. App.module.css has the animations.
function PageRoutes() {
  const { pathname } = useLocation();

  return (
    // Only empty on the first visit: after that, the page you are on stays up
    // until the next one is ready
    <Suspense fallback={null}>
      <ViewTransition
        key={pathname}
        enter="page-enter"
        exit="page-exit"
        default="none"
      >
        <Routes>
          {pages.map(({ path, Page }) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
        </Routes>
      </ViewTransition>
    </Suspense>
  );
}

export default PageRoutes;
