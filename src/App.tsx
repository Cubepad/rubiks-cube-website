import "@mantine/core/styles.css";

import { BrowserRouter as Router } from "react-router";
import { MantineProvider } from "@mantine/core";
import { MotionConfig } from "motion/react";
import { Footer } from "./Footer";
import { HeaderSimple } from "./HeaderSimple";
import PageRoutes from "./PageRoutes";
import PageTitle from "./PageTitle";
import PreloadPages from "./PreloadPages";
import ScrollToTop from "./ScrollToTop";
import { cssVariablesResolver, theme } from "./theme";
import classes from "./App.module.css";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

export default function App() {
  return (
    <MantineProvider
      theme={theme}
      cssVariablesResolver={cssVariablesResolver}
      defaultColorScheme="auto"
    >
      <MotionConfig reducedMotion="user">
        <Router>
          <ScrollToTop />
          <PageTitle />
          <PreloadPages />
          <div className={classes.page}>
            <HeaderSimple />
            <main className={classes.main}>
              <PageRoutes />
            </main>
          </div>
          <Footer />
        </Router>
      </MotionConfig>
    </MantineProvider>
  );
}
