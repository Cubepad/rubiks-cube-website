import { useEffect, useLayoutEffect, useRef } from "react";
import {
  ActionIcon,
  Burger,
  Button,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { IconMoonFilled, IconSunFilled } from "@tabler/icons-react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useLocation } from "react-router";
import Glow from "./Glow";
import { stages, twoByTwo } from "./stages";
import { ThemeLogo } from "./ThemeLogo";
import classes from "./HeaderSimple.module.css";

const links = [
  { link: "/", label: "Home" },
  { link: "/cube-basics", label: "Cube Basics" },
  { link: "/tutorials", label: "Tutorials" },
  { link: "/practice", label: "Practice" },
  { link: "/timer", label: "Timer" },
];

function ThemeButton() {
  const { toggleColorScheme } = useMantineColorScheme();
  const dark = useComputedColorScheme("light") === "dark";
  const Icon = dark ? IconSunFilled : IconMoonFilled;

  return (
    <ActionIcon
      variant="default"
      size={36}
      radius={10}
      aria-label={dark ? "Use light mode" : "Use dark mode"}
      onClick={toggleColorScheme}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={dark ? "sun" : "moon"}
          className={classes.themeIcon}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
        >
          <Icon size={17} />
        </motion.span>
      </AnimatePresence>
    </ActionIcon>
  );
}

// The highlight behind the current page's link. It is placed within the menu, so
// scrolling the page has no effect on it.
function ActiveMarker({ pathname }: { pathname: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const marker = ref.current;
    const menu = marker?.parentElement;
    if (!marker || !menu) return;

    const place = () => {
      const link = menu.querySelector<HTMLElement>("[aria-current]");
      marker.style.opacity = link ? "1" : "0";
      if (!link) return;
      marker.style.width = `${link.offsetWidth}px`;
      marker.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();

    // The links change size once the font has loaded
    const observer = new ResizeObserver(place);
    observer.observe(menu);
    return () => observer.disconnect();
  }, [pathname]);

  return <span ref={ref} className={classes.marker} />;
}

export function HeaderSimple() {
  const [menuOpened, { toggle, close }] = useDisclosure(false);
  const isMobile = useMediaQuery("(max-width: 48em)");
  const opened = menuOpened && isMobile;
  const { pathname } = useLocation();
  const colorScheme = useComputedColorScheme("light");
  // Practice is about the last layer, so it shares its color
  const stage =
    pathname === "/practice"
      ? stages[2]
      : [...stages, twoByTwo].find(({ link }) => link === pathname);

  const isActive = (link: string) =>
    pathname === link ||
    (link === "/tutorials" && /^\/(2x2|3x3)(\/|$)/.test(pathname));

  useEffect(() => {
    if (!opened) return;
    const root = document.documentElement;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    // The page stays still behind the open menu
    root.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [opened, close]);

  return (
    <>
      {/* The home page has its own glow, which follows the solve */}
      {pathname !== "/" && <Glow soft color={stage?.glow[colorScheme]} />}

      <header className={classes.header}>
        <div className={classes.bar} data-opened={opened || undefined}>
          <div className={classes.row}>
            <Link
              to="/"
              className={classes.logo}
              aria-label="Cubepad home"
              onClick={close}
            >
              <ThemeLogo />
            </Link>

            <nav className={classes.links} aria-label="Main">
              <ActiveMarker pathname={pathname} />
              {links.map(({ link, label }) => (
                <Link
                  key={link}
                  to={link}
                  className={classes.link}
                  aria-current={isActive(link) ? "page" : undefined}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className={classes.actions}>
              <ThemeButton />
              <Button
                component={Link}
                to="/cube-basics"
                radius={10}
                visibleFrom="md"
              >
                Start Learning
              </Button>
              <Burger
                hiddenFrom="sm"
                opened={opened}
                onClick={toggle}
                size="sm"
                aria-label={opened ? "Close menu" : "Open menu"}
                aria-expanded={opened}
              />
            </div>
          </div>

          {/* On a phone the bar itself grows to show these */}
          <nav className={classes.menu} aria-label="Menu" inert={!opened}>
            {links.map(({ link, label }) => (
              <Link
                key={link}
                to={link}
                onClick={close}
                className={classes.menuLink}
                aria-current={isActive(link) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
            {/* Wrapped, as buttons have transitions of their own */}
            <div>
              <Button
                component={Link}
                to="/cube-basics"
                onClick={close}
                size="lg"
                radius={12}
                mt="md"
              >
                Start Learning
              </Button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

export default HeaderSimple;
