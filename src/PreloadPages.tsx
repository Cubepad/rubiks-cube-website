import { useEffect } from "react";
import { preloadPage } from "./pageLoaders";

// Gets a page ready as soon as someone points at, touches or tabs to its link
function PreloadPages() {
  useEffect(() => {
    const preload = ({ target }: Event) => {
      const link = target instanceof Element ? target.closest("a") : null;
      if (link?.origin === window.location.origin) preloadPage(link.pathname);
    };

    document.addEventListener("pointerover", preload, { passive: true });
    document.addEventListener("focusin", preload);
    return () => {
      document.removeEventListener("pointerover", preload);
      document.removeEventListener("focusin", preload);
    };
  }, []);

  return null;
}

export default PreloadPages;
