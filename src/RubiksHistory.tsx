import { Text } from "@mantine/core";
import Section from "./Section";
import classes from "./RubiksHistory.module.css";

const events = [
  {
    year: "1974",
    title: "Invention",
    text: "The Rubik's Cube was invented by Hungarian architect Ernő Rubik to teach spatial relationships to his students.",
  },
  {
    year: "1980",
    title: "Global Success",
    text: "The Rubik's Cube became an international sensation, with over 100 million cubes sold worldwide by 1982.",
  },
  {
    year: "1982",
    title: "First World Championship",
    text: "The first Rubik's Cube World Championship was held in Budapest, Hungary. Minh Thai won with a time of 22.95 seconds.",
  },
  {
    year: "1985",
    title: "In Space",
    text: "Astronauts took a Rubik's Cube to space, making it one of the first puzzles ever solved in zero gravity.",
  },
  {
    year: "2003",
    title: "Speedcubes Emerge",
    text: "The first speedcubes designed for competition started to appear, revolutionizing the sport.",
  },
  {
    year: "2016",
    title: "Magnetic Cubes",
    text: "The first magnetic speedcubes were introduced, further improving solve times.",
  },
  {
    year: "2018",
    title: "Sub-4 Second Solve",
    text: "Yusheng Du set a world record of 3.47 seconds on November 24th, 2018, breaking the 4-second barrier.",
  },
  {
    year: "2026",
    title: "Current World Record",
    text: "Teodor Zajder set the current world record for single solve at 2.76 seconds on February 8th, 2026.",
  },
];

export function RubiksHistory() {
  return (
    <Section title="History of the Rubik's Cube">
      <ol className={classes.events}>
        {events.map(({ year, title, text }) => (
          <li key={year} className={classes.event}>
            <span className={classes.year}>{year}</span>
            <h3 className={classes.title}>{title}</h3>
            <Text className={classes.text}>{text}</Text>
          </li>
        ))}
      </ol>
    </Section>
  );
}
