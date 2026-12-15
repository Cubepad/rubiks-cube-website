import {
  ActionIcon,
  Button,
  createTheme,
  type CSSVariablesResolver,
} from "@mantine/core";
import gloss from "./Gloss.module.css";

const inter =
  "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji";

export const theme = createTheme({
  fontFamily: inter,
  headings: {
    fontFamily: inter,
    fontWeight: "600",
  },
  black: "#111113",
  primaryColor: "blue",
  primaryShade: 8,
  respectReducedMotion: true,
  colors: {
    // Between the two blues in the logo
    blue: [
      "#ebf3ff",
      "#d7e6ff",
      "#b3cdff",
      "#87affe",
      "#6798fa",
      "#4e86f7",
      "#3e78f0",
      "#356ce4",
      "#3062d3",
      "#2c56be",
    ],
    // Neutral greys for dark mode: 7 is the page, 6 is a card on it
    dark: [
      "#d6d6da",
      "#a6a6ad",
      "#8b8b93",
      "#5f5f67",
      "#2c2c31",
      "#242428",
      "#19191c",
      "#101012",
      "#0a0a0b",
      "#060607",
    ],
  },
  components: {
    Button: Button.extend({
      // Named here so the gloss styles can tell which variant it is
      defaultProps: { variant: "filled" },
      classNames: { root: gloss.gloss },
    }),
    ActionIcon: ActionIcon.extend({
      defaultProps: { variant: "filled" },
      classNames: { root: gloss.gloss },
    }),
  },
});

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    // How far the floating header reaches down the page
    "--header-height": "6rem",
    "--page-radius": "1.75rem",
  },
  light: {
    "--mantine-color-body": "#fcfcfd",
    "--line": "rgb(0 0 0 / 0.09)",
  },
  dark: {
    "--line": "rgb(255 255 255 / 0.09)",
  },
});
