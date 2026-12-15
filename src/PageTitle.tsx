import { useEffect } from "react";
import { useLocation } from "react-router";

const titles: Record<string, string> = {
  "/": "Cubepad - Learn to Solve the Rubik's Cube",
  "/why-learn": "Why Learn the Rubik's Cube | Cubepad",
  "/cube-basics": "Cube Basics and Notation | Cubepad",
  "/tutorials": "Rubik's Cube Tutorials | Cubepad",
  "/3x3/cross": "Solving the White Cross | Cubepad",
  "/3x3/lbl": "Solving the First Two Layers | Cubepad",
  "/3x3/last-layer": "Solving the Last Layer | Cubepad",
  "/2x2": "Solving the 2x2 Cube | Cubepad",
  "/practice": "Practice the Last Layer | Cubepad",
  "/timer": "Rubik's Cube Timer | Cubepad",
};

function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    document.title = titles[path] ?? "Page Not Found | Cubepad";
  }, [pathname]);

  return null;
}

export default PageTitle;
