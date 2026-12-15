import CrossStep from "./CrossStep";
import LessonPage from "./LessonPage";

export default function CrossLesson() {
  return (
    <LessonPage
      stage={0}
      title="Solving the Cross"
      intro="Master the foundational step of solving the Rubik's Cube: the white cross."
    >
      <CrossStep />
    </LessonPage>
  );
}
