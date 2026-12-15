import {
  Box,
  Title,
  Text,
  Card,
  Container,
  List,
  Flex,
  Group,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import LessonPlayer from "./LessonPlayer";
import classes from "./CrossStep.module.css";

interface FinalStep {
  alg: string;
  description: string;
  detailedExplanation: string[];
}

const finalScramble =
  "z2 y x' R U' R' D R U R' D' R U R' D R U' R' D' x U F R U R' U' R U R' U' R U R' U' F'";

const finalSteps: FinalStep[] = [
  {
    alg: "z2 R U R' U' R U R' U' R U R' U' R U R' U' D R U R' U' R U R' U' D R U R' U' R U R' U' R U R' U' R U R' U' D R U R' U' R U R' U'",
    description: "Righty Algorithm",
    detailedExplanation: [
      "Flip the cube over so the yellow face is at the bottom.",
      "Position an unsolved yellow corner in the bottom-right slot.",
      "Perform the Righty Algorithm (either 2 or 4 times) until that yellow corner is correctly oriented.",
      "Turn the bottom layer (not the entire cube!) to bring the next unsolved yellow corner to the bottom-right position.",
      "Repeat this process for all four corners until the yellow face is complete.",
    ],
  },
];

const FinalStep = () => {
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
        Final Step: Solving the Yellow Corners
      </Title>
      <Group mb="xl" justify="center">
        <Text ta="center" style={{ maxWidth: "800px", textWrap: "balance" }}>
          The last step is to fix the corners and complete the cube! This part
          requires attention to detail—just follow each move carefully, and
          don’t worry if the cube appears messy during the process. As long as
          you focus on one corner at a time, everything will fall into place.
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
            style={{ justifyContent: "center", alignItems: "center" }}
          >
            <LessonPlayer
              alg={finalSteps[0].alg}
              setupAlg={finalScramble}
              speed={1.2}
            />
          </Card>
          <Box style={{ maxWidth: "500px" }}>
            <Text fw={700} size="xl">
              {finalSteps[0].description}
            </Text>
            <List type="ordered" mb="xl" spacing="md">
              {finalSteps[0].detailedExplanation.map((point, pointIndex) => (
                <List.Item key={pointIndex}>{point}</List.Item>
              ))}
            </List>
          </Box>
        </Flex>
      </Flex>
    </Container>
  );
};

export default FinalStep;
