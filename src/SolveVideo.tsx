import Section from "./Section";
import classes from "./SolveVideo.module.css";

function SolveVideo() {
  return (
    <Section
      title="Example Solve"
      intro="If the steps from the tutorial aren't clear, you can watch the example solve below to see how it's done."
    >
      <iframe
        className={classes.video}
        src="https://www.youtube.com/embed/q67D8J4ynkk"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
        title="Solve Video"
      />
    </Section>
  );
}

export default SolveVideo;
