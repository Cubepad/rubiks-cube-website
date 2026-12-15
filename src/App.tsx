import "@mantine/core/styles.css";
import "@mantine/charts/styles.css";

import { BrowserRouter as Router, Route, Routes, Outlet } from "react-router";
import { HeaderSimple } from "./HeaderSimple";
import { MantineProvider } from "@mantine/core";
import { MotionConfig } from "motion/react";
import { cssVariablesResolver, theme } from "./theme";
import Home from "./Home";
import classes from "./App.module.css";
import { Footer } from "./Footer";
import WhyLearnExtended from "./WhyLearnExtended";
import { RubiksHistory } from "./RubiksHistory";
import Timer from "./Timer";

import CubeNotations from "./CubeNotation";
import CubeStructure from "./CubeStructure";

import Tutorials from "./Tutorials.tsx";
import LessonPage from "./LessonPage.tsx";
import CrossStep from "./CrossStep.tsx";

import RLAlg from "./RLAlg.tsx";
import RLExplanation from "./RLExplanation.tsx";
import F2lEdges from "./F2LEdges.tsx";

import YellowCross from "./YellowCross.tsx";
import YellowEdges from "./YellowEdges.tsx";
import YellowCorners from "./YellowCorners.tsx";
import FinalStep from "./FinalStep.tsx";
import SolveVideo from "./SolveVideo.tsx";

import ScrollToTop from "./ScrollToTop";
import PageTitle from "./PageTitle";
import NotFoundPage from "./404Page.tsx"; // Import the 404 page component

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
          <div className={classes.page}>
            <HeaderSimple />
            <main className={classes.main}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/timer" element={<Timer />} />
                <Route
                  path="/why-learn"
                  element={
                    <>
                      <WhyLearnExtended />
                      <RubiksHistory />
                    </>
                  }
                />
                <Route
                  path="/cube-basics"
                  element={
                    <>
                      <CubeStructure />
                      <CubeNotations />
                    </>
                  }
                />
                <Route path="/tutorials" element={<Tutorials />} />
                <Route path="/3x3" element={<Outlet />}>
                  <Route
                    path="cross"
                    element={
                      <LessonPage
                        stage={0}
                        title="Solving the Cross"
                        intro="Master the foundational step of solving the Rubik's Cube: the white cross."
                      >
                        <CrossStep />
                      </LessonPage>
                    }
                  />
                  <Route
                    path="lbl"
                    element={
                      <LessonPage
                        stage={1}
                        title="Solving the First Two Layers"
                        intro="You'll work layer by layer (LBL): first the white corners, then the edges around the middle."
                      >
                        <RLAlg />
                        <RLExplanation />
                        <F2lEdges />
                      </LessonPage>
                    }
                  />
                  <Route
                    path="last-layer"
                    element={
                      <LessonPage
                        stage={2}
                        title="Solving the Last Layer"
                        intro="Four short steps finish the cube: a yellow cross, its edges, its corners, then one last twist of each corner."
                      >
                        <YellowCross />
                        <YellowEdges />
                        <YellowCorners />
                        <FinalStep />
                        <SolveVideo />
                      </LessonPage>
                    }
                  />
                </Route>
                {/* 404 Page Route */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
          </div>
          <Footer />
        </Router>
      </MotionConfig>
    </MantineProvider>
  );
}
