import type { ReactNode } from "react";
import { Text, Title } from "@mantine/core";
import classes from "./Section.module.css";

interface SectionProps {
  title: string;
  intro?: ReactNode;
  /** The page's own title, rather than one of its sections */
  main?: boolean;
  children?: ReactNode;
}

function Section({ title, intro, main = false, children }: SectionProps) {
  return (
    <section className={classes.section}>
      <Title
        order={main ? 1 : 2}
        className={main ? classes.mainTitle : classes.title}
      >
        {title}
      </Title>
      {intro && <Text className={classes.intro}>{intro}</Text>}
      {children}
    </section>
  );
}

export default Section;
