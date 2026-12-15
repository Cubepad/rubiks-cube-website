import { useState, type ReactNode } from "react";
import { Accordion, Button, Switch } from "@mantine/core";
import LessonPlayer from "./LessonPlayer";
import Section from "./Section";
import section from "./Section.module.css";
import classes from "./LessonSection.module.css";

export interface LessonCase {
  alg: string;
  setupAlg: string;
  description: string;
  detailedExplanation: string[];
  /** Which pieces keep their colors, to hide the ones that don't matter yet */
  mask?: string;
}

interface LessonSectionProps {
  id?: string;
  /** The color of the pad, when it isn't the same for the whole page */
  color?: string;
  size?: 2 | 3;
  title: string;
  intro: ReactNode;
  cases: LessonCase[];
  /** The cases follow on from each other, so offer the next one */
  inOrder?: boolean;
  speed?: number;
  /** Lets people hide the pieces that don't matter yet */
  focus?: { label: string; stickering?: string; mask?: string };
  note?: string;
}

function LessonSection({
  id,
  color,
  size,
  title,
  intro,
  cases,
  inOrder = false,
  speed,
  focus,
  note,
}: LessonSectionProps) {
  const [selected, setSelected] = useState(0);
  const [focused, setFocused] = useState(false);
  const { alg, setupAlg, mask } = cases[selected];

  return (
    <Section id={id} color={color} title={title} intro={intro}>
      <div className={section.split}>
        <div className={section.panel}>
          <LessonPlayer
            size={size}
            alg={alg}
            setupAlg={setupAlg}
            mask={focused && focus?.mask ? focus.mask : mask}
            speed={speed}
            stickering={focused ? focus?.stickering : undefined}
          />
          {focus && (
            <div className={classes.focus}>
              <Switch
                label={focus.label}
                labelPosition="left"
                checked={focused}
                onChange={(event) => setFocused(event.currentTarget.checked)}
              />
            </div>
          )}
        </div>

        <div>
          <Accordion
            order={3}
            value={String(selected)}
            // One case is always open, since the cube shows it
            onChange={(value) => value !== null && setSelected(Number(value))}
            classNames={{
              item: classes.item,
              control: classes.control,
              label: classes.label,
              content: classes.content,
            }}
            chevron={cases.length > 1 ? undefined : <span />}
          >
            {cases.map((item, index) => (
              <Accordion.Item key={item.description} value={String(index)}>
                <Accordion.Control>
                  {inOrder && (
                    <span className={classes.number}>{index + 1}</span>
                  )}
                  {item.description}
                </Accordion.Control>
                <Accordion.Panel>
                  <ol className={classes.steps}>
                    {item.detailedExplanation.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  {inOrder && index < cases.length - 1 && (
                    <Button
                      variant="default"
                      radius={10}
                      mt="lg"
                      onClick={() => setSelected(index + 1)}
                    >
                      Next step
                    </Button>
                  )}
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
          {note && <p className={classes.note}>{note}</p>}
        </div>
      </div>
    </Section>
  );
}

export default LessonSection;
