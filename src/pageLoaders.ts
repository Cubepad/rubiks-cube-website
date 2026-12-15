import { lazy, type ComponentType } from "react";
import { loadOrRefresh } from "./loadOrRefresh";

type Load = () => Promise<{ default: ComponentType }>;

// Each page's code is only downloaded once it is needed
const loaders: Record<string, Load> = {
  "/": () => import("./Home"),
  "/cube-basics": () => import("./CubeBasics"),
  "/tutorials": () => import("./Tutorials"),
  "/3x3/cross": () => import("./CrossLesson"),
  "/3x3/lbl": () => import("./FirstTwoLayersLesson"),
  "/3x3/last-layer": () => import("./LastLayerLesson"),
  "/2x2": () => import("./TwoByTwoLesson"),
  "/practice": () => import("./Practice"),
  "/timer": () => import("./Timer"),
  "/why-learn": () => import("./WhyLearn"),
  "*": () => import("./404Page"),
};

export const pages = Object.entries(loaders).map(([path, load]) => ({
  path,
  Page: lazy(loadOrRefresh(load)),
}));

/** Downloads a page before it is opened */
export function preloadPage(path: string) {
  loaders[path]?.().catch(() => {
    // It is tried again when the page is opened
  });
}
