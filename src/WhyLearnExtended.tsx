import { Text } from "@mantine/core";
import CubeOnPad from "./CubeOnPad";
import Section from "./Section";
import { useCubePlayer } from "./useCubePlayer";
import classes from "./WhyLearn.module.css";

const benefitDetails = [
  {
    title: "Cognitive Benefits",
    details: [
      {
        subtitle: "Develops Analytical Thinking",
        content:
          "Solving the cube requires analyzing and planning efficient moves, training your brain to see patterns and break challenges into smaller parts. By planning the first moves, the cube trains your brain to see patterns and analyze which moves would be most efficient for solving the puzzle.",
      },
      {
        subtitle: "Maps Out Steps",
        content:
          "Planning and mapping out steps to solve the puzzle quickly trains the brain in strategic thinking applicable to real-life challenges. This skill can be applied to plan steps and constructively overcome challenges in various aspects of life.",
      },
      {
        subtitle: "Enhances Brain-Hand-Eye Coordination",
        content:
          "The process improves coordination between brain, hands, and eyes, enhancing overall reflexes and dexterity. Solving the cube requires alertness, concentration, and hand movement, resulting in the brain working at a good pace, strong vision, and increased finger dexterity. These improved reflexes can even help with tasks like reading by making eye movements faster.",
      },
    ],
  },
  {
    title: "Memory Benefits",
    details: [
      {
        subtitle: "Improves Overall Memory",
        content:
          "Solving the Rubik's Cube enhances memory by requiring the memorization of complex patterns and solving methods. This improves both spatial and sequential memory, boosting your ability to recall spatial patterns and remember a series of steps in order.",
      },
      {
        subtitle: "Improves Sequential Memory",
        content:
          "The repetition of steps helps improve sequential memory, which is the ability to remember and repeat a series of steps in order. This can be beneficial in learning and performing complex tasks in various fields.",
      },
    ],
  },
  {
    title: "Problem-Solving Benefits",
    details: [
      {
        subtitle: "Builds Strategizing Abilities",
        content:
          "Solving a Rubik's Cube is more than trial and error; it requires exploring possibilities and creating strategies. This enhances overall problem-solving skills applicable to various life situations.",
      },
      {
        subtitle: "Develops Planning Skills",
        content:
          "Planning is an essential skill for solving the cube. Your mind learns to plan and execute strategies that can be applied to other areas of life, improving your ability to tackle complex problems systematically.",
      },
      {
        subtitle: "Enhances Creative Thinking",
        content:
          "The cube encourages you to think outside the box and come up with innovative solutions, fostering creativity in problem-solving approaches.",
      },
    ],
  },
  {
    title: "Other Benefits",
    details: [
      {
        subtitle: "Improves Concentration",
        content:
          "The puzzle requires focus and attention to solve it quickly. Solving the cube trains your brain to filter out distractions and maintain attention on a single task, a skill that's valuable in many areas of life.",
      },
      {
        subtitle: "Builds Patience and Perseverance",
        content:
          "You never know how long it will take to solve the puzzle, and will face many challenges along the way. This process teaches patience and perseverance, preparing your mind to not give up when faced with difficult tasks.",
      },
      {
        subtitle: "Stress Reduction",
        content:
          "Solving the cube can be a meditative process, helping to reduce stress and promote relaxation. It helps declutter the mind by focusing on strategies and methods, distracting your mind from sources of stress and promoting calmness.",
      },
      {
        subtitle: "Entertainment and Boredom Relief",
        content:
          "Solving the cube can be an engaging form of entertainment, effectively eliminating boredom and providing a productive way to pass time.",
      },
    ],
  },
];

function WhyLearnExtended() {
  const { containerRef, player, ready } = useCubePlayer({});

  return (
    <>
      <div className={classes.hero}>
        <Section
          main
          title="Benefits of Solving a Rubik's Cube"
          intro="What practicing does for your head and your hands, and how a teaching tool from 1974 became a sport."
        />
        <div className={classes.cube}>
          <CubeOnPad
            containerRef={containerRef}
            player={player}
            ready={ready}
          />
        </div>
      </div>

      <div className={classes.groups}>
        {benefitDetails.map((group) => (
          <section key={group.title} className={classes.group}>
            <h2 className={classes.groupTitle}>{group.title}</h2>
            <div className={classes.details}>
              {group.details.map((detail) => (
                <div key={detail.subtitle}>
                  <h3 className={classes.subtitle}>{detail.subtitle}</h3>
                  <Text className={classes.text}>{detail.content}</Text>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

export default WhyLearnExtended;
