import type { CSSProperties, ReactNode } from "react";
import { Text, Title } from "@mantine/core";
import classes from "./Section.module.css";

interface SectionProps {
  /** Lets links jump to this section */
  id?: string;
  /** Lights up the pad under the section's cube */
  color?: string;
  title: string;
  intro?: ReactNode;
  /** The page's own title, rather than one of its sections */
  main?: boolean;
  children?: ReactNode;
}

function Section({
  id,
  color,
  title,
  intro,
  main = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={classes.section}
      style={color ? ({ "--lesson-color": color } as CSSProperties) : undefined}
    >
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
