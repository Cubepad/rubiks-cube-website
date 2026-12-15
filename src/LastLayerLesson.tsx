import FinalStep from "./FinalStep";
import LessonPage from "./LessonPage";
import SolveVideo from "./SolveVideo";
import YellowCorners from "./YellowCorners";
import YellowCross from "./YellowCross";
import YellowEdges from "./YellowEdges";

export default function LastLayerLesson() {
  return (
    <LessonPage
      stage={2}
      title="Solving the Last Layer"
      intro="Four short steps finish the cube: a yellow cross, its edges, its corners, then one last twist of each corner."
    >
      <YellowCross />
      <YellowEdges />
      <YellowCorners />
      <FinalStep />
      <SolveVideo />
    </LessonPage>
  );
}
