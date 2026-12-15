import { useState } from "react";
import { Accordion, Button } from "@mantine/core";
import CubeOnPad from "./CubeOnPad";
import Section from "./Section";
import { useCubePlayer, usePlayback } from "./useCubePlayer";
import accordion from "./LessonSection.module.css";
import section from "./Section.module.css";
import classes from "./CubeBasics.module.css";

const cubeParts = [
  {
    name: "Center pieces",
    description:
      "The 6 center pieces, one on each face, determine the color of the entire face when solved.",
    mask: "EDGES:IIIIIIIIIIII,CORNERS:IIIIIIII,CENTERS:------",
  },
  {
    name: "Edge pieces",
    description:
      "The 12 edge pieces connect the centers and have two colors each.",
    mask: "EDGES:------------,CORNERS:IIIIIIII,CENTERS:IIIIII",
  },
  {
    name: "Corner pieces",
    description:
      "The 8 corner pieces are at the intersections of three faces and have three colors each.",
    mask: "EDGES:IIIIIIIIIIII,CORNERS:--------,CENTERS:IIIIII",
  },
];

function CubeStructure() {
  const [selected, setSelected] = useState(0);
  const { containerRef, player, ready } = useCubePlayer({
    alg: "y y y y x x x x",
    mask: cubeParts[selected].mask,
    speed: 1.25,
  });
  const { playing } = usePlayback(player);

  return (
    <Section
      main
      title="Rubik's Cube Structure"
      intro="A cube is built from three kinds of piece. Pick one to see where they are."
    >
      <div className={section.split}>
        <div className={section.panel}>
          <div className={classes.cube}>
            <CubeOnPad
              containerRef={containerRef}
              player={player}
              ready={ready}
            />
          </div>
          <div className={classes.footer}>
            <span>Drag the cube to look around it</span>
            <Button
              variant="default"
              radius={10}
              onClick={() => (playing ? player?.jumpToStart() : player?.play())}
            >
              {playing ? "Stop" : "Rotate"}
            </Button>
          </div>
        </div>

        <Accordion
          order={2}
          value={String(selected)}
          onChange={(value) => value !== null && setSelected(Number(value))}
          classNames={{
            item: accordion.item,
            control: accordion.control,
            label: accordion.label,
            content: accordion.content,
          }}
        >
          {cubeParts.map(({ name, description }, index) => (
            <Accordion.Item key={name} value={String(index)}>
              <Accordion.Control>{name}</Accordion.Control>
              <Accordion.Panel>
                <p className={classes.text}>{description}</p>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

export default CubeStructure;
