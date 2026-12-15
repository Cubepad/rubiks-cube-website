import { Button } from "@mantine/core";
import { Link } from "react-router";
import CubeOnPad from "./CubeOnPad";
import Section from "./Section";
import { scramble } from "./stages";
import { useCubePlayer } from "./useCubePlayer";
import classes from "./WhyLearn.module.css";

function NotFoundPage() {
  const { containerRef, player, ready } = useCubePlayer({ setupAlg: scramble });

  return (
    <div className={classes.hero}>
      <Section
        main
        title="Page not found"
        intro="There's nothing at this address. The link may be old, or have a typo in it."
      >
        <Button component={Link} to="/" size="md" radius={11} mt="xl">
          Go to the home page
        </Button>
      </Section>
      <div className={classes.cube}>
        <CubeOnPad containerRef={containerRef} player={player} ready={ready} />
      </div>
    </div>
  );
}

export default NotFoundPage;
