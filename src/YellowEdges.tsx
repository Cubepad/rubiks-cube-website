import { useState } from "react";
import {Box, Button, Card, Container, Flex, Group, List, Text, Title,} from "@mantine/core";
import {useMediaQuery} from "@mantine/hooks";
import LessonPlayer from "./LessonPlayer";
import classes from "./CrossStep.module.css";

interface EdgeStep {
  alg: string;
  setupAlg: string;
  description: string;
  detailedExplanation: string[];
}

const edgeScrambleSune = "z2 F R U R' U' R U R' U' R U R' U' F'";
const edgeScrambleCase1 =
  "z2 R U' R' U' R U R D R' U' R D' R' U2 R' U' R U2 R' U' R U' R' U2";
const edgeScrambleCase2 =
  "z2 R U' R' U' R U R D R' U' R D' R' U2 R' U' R U2 R' U' R U' R' U2 R U R' U R U2 R' y2 U2";

const edgeSteps: EdgeStep[] = [
  {
    alg: "R U R' U R U2' R'",
    setupAlg: edgeScrambleSune,
    description: "Sune Algorithm",
    detailedExplanation: [
      "Lift the pair into the top layer (R U R').",
      "Rotate the top layer clockwise (U).",
      "Place the pair back in a new position (R U2' R').",
    ],
  },
  {
    alg: "R U R' U R U2' R' U' R U R' U R U2' R'",
    setupAlg: edgeScrambleCase1,
    description: "Case 1: Two correct edges are across from each other",
    detailedExplanation: [
      "Perform Sune from any starting position.",
      "Check the edges again — now two matching edges should be side by side.",
      "Follow the steps for Case 2",
    ],
  },
  {
    alg: "U' R U R' U R U2' R' U2",
    setupAlg: edgeScrambleCase2,
    description: "Case 2: Two edges in correct order are next to each other",
    detailedExplanation: [
      "Hold the cube so that the matching edges are at the back and right.",
      "Perform the Sune Algorithm.",
      "This should align all four edges with their centers.",
    ],
  },
];

const YellowEdges = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [stickeringMode, setStickeringMode] = useState<"full" | "Cross">(
    "full"
  );

  return (
    <Container size="lg">
      <Title
        order={3}
        mb="xs"
        mt="3rem"
        style={{ fontSize: isMobile ? "1.75rem" : "2.5rem" }}
        className={classes.title}
        ta="center"
        lts="-0.05em"
      >
        Solving the Yellow Edges
      </Title>
      <Group justify="center" mb="xl">
        <Text
          className={classes.description}
          ta="center"
          style={{ maxWidth: "800px" }}
        >
          Our goal is to place the yellow edge pieces in their correct positions
          so they match the center colors. To do this, we'll use an algorithm
          called "Sune," which helps reposition the edges.
        </Text>
      </Group>

      <Flex
        direction={isMobile ? "column" : "row-reverse"}
        gap="xl"
        justify="center"
        mb="xl"
      >
        <Card
          shadow="sm"
          radius="lg"
          withBorder
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Button
            radius="md"
            size="xs"
            variant="light"
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              zIndex: 10,
            }}
            onClick={() =>
              setStickeringMode((prev) => (prev === "full" ? "Cross" : "full"))
            }
          >
            {stickeringMode === "full" ? "Yellow Edges" : "Full"}
          </Button>
          <LessonPlayer
            alg={edgeSteps[0].alg}
            setupAlg={edgeSteps[0].setupAlg}
            stickering={stickeringMode}
          />
        </Card>
        <Box style={{ maxWidth: "600px" }}>
          <Text fw={700} size="xl" ta={isMobile ? "left" : "right"}>
            {edgeSteps[0].description}
          </Text>
          <List type="ordered" spacing="md" ta={isMobile ? "left" : "right"}>
            {edgeSteps[0].detailedExplanation.map((point, pointIndex) => (
              <List.Item key={pointIndex}>{point}</List.Item>
            ))}
          </List>
        </Box>
      </Flex>
      {/* Sune Algorithm Card */}

      {/* Two Cases Below */}
      <Flex
        gap="xl"
        direction={isMobile ? "column" : "row"}
        justify="space-between"
        align="stretch"
        style={{ maxWidth: "100%", margin: "0 auto" }}
      >
        {edgeSteps.slice(1).map((step, index) => (
          <Flex
            key={index + 1}
            gap="xl"
            direction="column"
            align={isMobile ? "center" : "flex-start"}
            style={{ flex: 1 }}
          >
            <Card
              shadow="sm"
              radius="lg"
              withBorder
              style={{
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button
                radius="md"
                size="xs"
                variant="light"
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  zIndex: 10,
                }}
                onClick={() =>
                  setStickeringMode((prev) =>
                    prev === "full" ? "Cross" : "full"
                  )
                }
              >
                {stickeringMode === "full" ? "Yellow Edges" : "Full"}
              </Button>
              <LessonPlayer
                alg={step.alg}
                setupAlg={step.setupAlg}
                stickering={stickeringMode}
              />
            </Card>

            <Box style={{maxWidth: "90%",}}>
              <Text fw={700} size="xl" mb="md">
                {step.description}
              </Text>
              <List type="ordered" mb="xl" spacing="md">
                {step.detailedExplanation.map((point, pointIndex) => (
                  <List.Item key={pointIndex}>{point}</List.Item>
                ))}
              </List>
            </Box>
          </Flex>
        ))}
      </Flex>
    </Container>
  );
};

export default YellowEdges;
