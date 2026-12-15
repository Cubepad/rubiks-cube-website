import {
  Box,
  Title,
  Text,
  Card,
  Container,
  Button,
  Flex,
} from "@mantine/core";
import { useNavigate } from 'react-router';
import { useMediaQuery } from "@mantine/hooks";
import Cube from "./Cube";
import classes from "./CrossStep.module.css";

const Tutorials = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const navigate = useNavigate();

  return (
    <Container size="lg">
      <Title
        order={2}
        mb="xs"
        mt="3rem"
        style={{ fontSize: isMobile ? "2rem" : "2.75rem" }}
        className={classes.title}
        ta="center"
        lts="-0.05em"
      >
        Tutorials
      </Title>
      <Flex
        gap="xl"
        direction="column"
        align="center"
        justify="center"
        style={{ maxWidth: "600px", margin: "0 auto" }}
      >
        <Card shadow="sm" radius="lg" withBorder style={{ width: "100%", justifyContent: "center", alignItems: "center" }}>
          <Cube
            setupAlg="z2"
            dragInput="none"
            style={{
              width: "300px",
              display: "flex",
              justifyContent: "center",
            }}
          />
          <Box mt="md" ta="center">
            <Text fw={700} size="xl" mb="md">
              3x3
            </Text>
            <Button
              radius="md"
              variant="light"
              onClick={() => navigate('/3x3/cross')}
            >
              Learn Now
            </Button>
          </Box>
        </Card>
      </Flex>
    </Container>
  );
};

export default Tutorials;
