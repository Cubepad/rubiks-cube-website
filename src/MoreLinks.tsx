import { Link } from "react-router";
import classes from "./LessonPage.module.css";

interface MoreLink {
  label: string;
  title: string;
  link: string;
}

// Where to go before and after a lesson
function MoreLinks({ previous, next }: { previous: MoreLink; next: MoreLink }) {
  return (
    <nav className={classes.more} aria-label="Next and previous">
      {[previous, next].map(({ label, title, link }) => (
        <Link key={link} to={link} className={classes.moreLink}>
          <span>{label}</span>
          <strong>{title}</strong>
        </Link>
      ))}
    </nav>
  );
}

export default MoreLinks;
