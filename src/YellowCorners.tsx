import {Box, Card, Container, Flex, Group, List, Text, Title,} from "@mantine/core";
import {useMediaQuery} from "@mantine/hooks";
import LessonPlayer from "./LessonPlayer";
import classes from "./CrossStep.module.css";

interface CornerStep {
  alg: string;
  setupAlg: string;
  description: string;
  detailedExplanation: string[];
}

const cornerScrambleNiklas = "z2 r U R' U' r' F R F'  r U R' U' r' F R F'";
const cornerScrambleCase1 =
  "z2 R U' R' U' R U R D R' U' R D' R' U2 R' U' R U2 R' U' R U' R' U2 R U R' U R U2' R' U' R U R' U R U2' R' x R' U R' D2 R U' R' D2 R2 x' ";
const cornerScrambleCase2 =
  "z2 R U' R' U' R U R D R' U' R D' R' U2 R' U' R U2 R' U' R U' R' U2 R U R' U R U2' R' U' R U R' U R U2' R'";

const cornerSteps: CornerStep[] = [
  {
    alg: "R U' L' U R' U' L U",
    setupAlg: cornerScrambleNiklas,
    description: "Niklas Algorithm",
    detailedExplanation: [
      "Move the right pair to the top and back (R U').",
      "Move the left pair to the top and back (L' U).",
      "Return the right pair to its place (R' U').",
      "Return the left pair to its place (L U).",
    ],
  },
  {
    alg: "R U' L' U R' U' L U U2 R U' L' U R' U' L U'",
    setupAlg: cornerScrambleCase1,
    description: "Case 1: No corners are correct",
    detailedExplanation: [
      "Perform the Niklas algorithm from any orientation.",
      "This should position one corner correctly.",
      "Follow the setps for Case 2",
    ],
  },
  {
    alg: "U2 R U' L' U R' U' L U R U' L' U R' U' L U'",
    setupAlg: cornerScrambleCase2,
    description: "Case 2: One corner is correct",
    detailedExplanation: [
      "Hold the cube so the correct corner is at the front left.",
      "Perform the Niklas algorithm.",
      "If needed, repeat until all corners are correctly positioned.",
    ],
  },
];

const YellowCorners = () => {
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
        Solving the Yellow Corners
      </Title>
      <Group mb="xl" justify="center">
        <Text ta="center" style={{ maxWidth: "600px" }}>
          Now, we need to place the yellow corners in their correct positions.
          To adjust the corners, we’ll use an algorithm called "Niklas."
        </Text>
      </Group>
      <Flex
        gap="xl"
        direction={isMobile ? "column" : "row"}
        justify="center"
        mb="xl"
      >
        <Flex gap="xl" direction={isMobile ? "column" : "row"} align="center">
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
            <LessonPlayer
              alg={cornerSteps[0].alg}
              setupAlg={cornerSteps[0].setupAlg}
            />
          </Card>
          <Box>
            <Text fw={700} size="xl">
              {cornerSteps[0].description}
            </Text>
            <List type="ordered" mb="xl" spacing="md">
              {cornerSteps[0].detailedExplanation.map((point, pointIndex) => (
                <List.Item key={pointIndex}>{point}</List.Item>
              ))}
            </List>
          </Box>
        </Flex>
      </Flex>
      <Flex
        gap="xl"
        direction={isMobile ? "column" : "row"}
        justify="space-between"
        align="stretch"
        style={{ maxWidth: "100%", margin: "0 auto" }}
      >
        {cornerSteps.slice(1).map((step, index) => (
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

export default YellowCorners;
