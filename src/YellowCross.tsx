import {Box, Card, Container, Flex, Group, List, Text, Title,} from "@mantine/core";
import {useMediaQuery} from "@mantine/hooks";
import LessonPlayer from "./LessonPlayer";
import classes from "./CrossStep.module.css";

interface CrossStep {
  alg: string;
  setupAlg: string;
  description: string;
  detailedExplanation: string[];
}

const crossScrambleLine = "z2 R U R' U R' U' R2 U' R' U R' U R U2 R U R' F' R U R' U' R' F R2 U' R' F R U R' U' R U R' U' F'";
const crossScrambleLShape = "z2 R U R' U R' U' R2 U' R' U R' U R U2 R U R' F' R U R' U' R' F R2 U' R' f U R U' R' f' U2";
const crossScrambleDot = "z2 R U R' U R' U' R2 U' R' U R' U R U2 R U R' F' R U R' U' R' F R2 U' R'  F R U R' U' F' f R U R' U' f' U";

const crossSteps: CrossStep[] = [
  {
    alg: "F R U R' U' F'",
    setupAlg: crossScrambleLine,
    description: "Line",
    detailedExplanation: [
      "Rotate the front face clockwise (F).",
      "Perform the righty algorithm (R U R' U').",
      "Rotate the front face counterclockwise (F').",
    ],
  },
  {
    alg: "F R U R' U' R U R' U' F'",
    setupAlg: crossScrambleLShape,
    description: "L Shape",
    detailedExplanation: [
      "Rotate the front face clockwise (F).",
      "Perform the righty algorithm twice (R U R' U' R U R' U').",
      "Rotate the front face counterclockwise (F').",
    ],
  },
  {
    alg: "F R U R' U' F' U2 F R U R' U' R U R' U' F'",
    setupAlg: crossScrambleDot,
    description: "Dot",
    detailedExplanation: [
      "Follow the steps for the 'Line' scenario first.",
      "Then follow the steps for the 'L Shape' scenario.",
    ],
  },
];

const YellowCross = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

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
        Creating the Yellow Cross
      </Title>
      <Group justify="center" mb="xl">
        <Text ta="center" style={{ maxWidth: "800px", }}>
          The next goal is to form a yellow cross on the top face. If you already have a yellow cross, you can move on to the next step. Otherwise, focus only on the yellow edge pieces and follow one of these scenarios:
        </Text>
      </Group>
      <Flex
        gap="xl"
        direction={isMobile ? "column" : "row"}
        justify="space-between"
        align="stretch"
        wrap="wrap"
        style={{ maxWidth: "100%", margin: "0 auto" }}
      >
        {crossSteps.map((step, index) => (
          <Flex
            key={index}
            gap="xl"
            direction="column"
            align={isMobile ? "center" : "flex-start"}
            style={{ flex: 1 }}
          >
            <Card shadow="sm" radius="lg" withBorder style={{ width: "100%", justifyContent: "center", alignItems: "center" }}>
              <LessonPlayer alg={step.alg} setupAlg={step.setupAlg} />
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

export default YellowCross;
