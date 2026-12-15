import type { CSSProperties } from "react";
import { Link } from "react-router";
import keys from "./Key.module.css";
import classes from "./HomeLinks.module.css";

const moves = ["R", "U", "R'", "U'"];

// One side of a scrambled cube, which solves itself when you point at it
const stickers = [
  "#f04a3e",
  "#4c7dff",
  "#4ccb7f",
  "#ffd84a",
  "#4ccb7f",
  "#ff9838",
  "#4ccb7f",
  "#ffffff",
  "#4c7dff",
];

function HomeLinks() {
  return (
    <section className={classes.section} aria-label="More to explore">
      <div className={classes.grid}>
        <Link to="/cube-basics" className={classes.cell}>
          <div className={classes.art} aria-hidden>
            {moves.map((move, index) => (
              <span
                key={move}
                className={`${keys.key} ${classes.key}`}
                style={{ "--index": index } as CSSProperties}
              >
                {move}
              </span>
            ))}
          </div>
          <p className={classes.text}>
            <strong>Cube basics.</strong> Learn the letters for each turn, so
            you can read any lesson.
          </p>
        </Link>

        <Link to="/timer" className={classes.cell}>
          <div className={classes.art} aria-hidden>
            <span className={classes.pad}>0.00</span>
          </div>
          <p className={classes.text}>
            <strong>Timer.</strong> Rest your hand on the pad, let go to start,
            and watch your times drop.
          </p>
        </Link>

        <Link to="/why-learn" className={classes.cell}>
          <div className={classes.art} aria-hidden>
            <span className={classes.face}>
              {stickers.map((color, index) => (
                <span
                  key={index}
                  style={
                    { "--color": color, "--index": index } as CSSProperties
                  }
                />
              ))}
            </span>
          </div>
          <p className={classes.text}>
            <strong>Why learn.</strong> What solving does for your memory and
            focus, and the story since 1974.
          </p>
        </Link>
      </div>
    </section>
  );
}

export default HomeLinks;
