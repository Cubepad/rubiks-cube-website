import { Anchor, Button, CopyButton, Text } from "@mantine/core";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { Link } from "react-router";
import { ThemeLogo } from "./ThemeLogo";
import classes from "./Footer.module.css";

const groups = [
  {
    title: "Lessons",
    links: [
      { label: "White cross", link: "/3x3/cross" },
      { label: "First two layers", link: "/3x3/lbl" },
      { label: "Last layer", link: "/3x3/last-layer" },
      { label: "The 2x2", link: "/2x2" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Cube basics", link: "/cube-basics" },
      { label: "Practice", link: "/practice" },
      { label: "Solve timer", link: "/timer" },
      { label: "Why learn", link: "/why-learn" },
    ],
  },
];

export function Footer() {
  return (
    <footer className={classes.footer}>
      <div className={classes.inner}>
        <div className={classes.about}>
          <ThemeLogo />
          <Text size="sm" c="dimmed" mt="sm">
            Free lessons that take you from a scrambled cube to your first
            solve.
          </Text>
        </div>

        <nav className={classes.groups} aria-label="Footer">
          {groups.map((group) => (
            <div key={group.title}>
              <Text className={classes.title}>{group.title}</Text>
              {group.links.map(({ link, label }) => (
                <Link key={link} to={link} className={classes.link}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className={classes.bottom}>
        <Text c="dimmed" size="sm">
          © 2026{" "}
          <Anchor href="https://davidolaniyan.com" target="_blank" inherit>
            David Olaniyan
          </Anchor>
          . All rights reserved.
        </Text>

        <CopyButton value="davideniola108@gmail.com" timeout={2000}>
          {({ copied, copy }) => (
            <Button
              variant="subtle"
              size="compact-sm"
              color={copied ? "teal" : "blue"}
              leftSection={
                copied ? <IconCheck size={14} /> : <IconCopy size={14} />
              }
              onClick={copy}
            >
              {copied ? "Copied" : "davideniola108@gmail.com"}
            </Button>
          )}
        </CopyButton>
      </div>
    </footer>
  );
}
