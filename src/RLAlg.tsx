import {
  Box,
  Title,
  Text,
  Card,
  Container,
  List,
  Flex,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import LessonPlayer from "./LessonPlayer";
import classes from "./CrossStep.module.css";

interface Step {
  alg: string;
  description: string;
  detailedExplanation: string[];
}

const scramble = "z2";

const steps: Step[] = [
  {
    alg: "R U R' U'",
    description: "Right Algorithm",
    detailedExplanation: [
      "Turn the right face clockwise (R).",
      "Turn the top face clockwise (U).",
      "Turn the right face counterclockwise (R').",
      "Turn the top face counterclockwise (U').",
      "This helps position a corner piece correctly into its place.",
    ],
  },
  {
    alg: "L' U' L U",
    description: "Left Algorithm",
    detailedExplanation: [
      "Turn the left face counterclockwise (L').",
      "Turn the top face counterclockwise (U').",
      "Turn the left face clockwise (L).",
      "Turn the top face clockwise (U).",
      "This is for placing a corner piece correctly on the left side.",
    ],
  },
];

const RLAlg = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Container size="xl">
      <Title
        order={2}
        mb="xs"
        mt="3rem"
        style={{ fontSize: isMobile ? "2rem" : "2.75rem" }}
        className={classes.title}
        ta="center"
        lts="-0.05em"
      >
        Solving the First Two Layers, Layer by Layer (LBL)
      </Title>
      <Text ta="center" mb="xl">
        Before solving the rest of the cube, you need to learn these two important algorithms.
      </Text>
      <Flex
        gap="xl"
        direction={isMobile ? "column" : "row"}
        justify="space-between"
        align="stretch"
        style={{ maxWidth: "980px", margin: "0 auto" }}
      >
        {steps.map((step, index) => (
          <Flex
            key={index}
            gap="xl"
            direction="column"
            align={isMobile ? "center" : "flex-start"}
            style={{ flex: 1 }}
          >
            <Card shadow="sm" radius="lg" withBorder style={{ width: "100%", justifyContent: "center", alignItems: "center"  }}>
              <LessonPlayer alg={step.alg} setupAlg={scramble} />
            </Card>

            <Box>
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

export default RLAlg;
