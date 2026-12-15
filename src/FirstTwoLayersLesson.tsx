import F2lEdges from "./F2LEdges";
import LessonPage from "./LessonPage";
import RLAlg from "./RLAlg";
import RLExplanation from "./RLExplanation";

export default function FirstTwoLayersLesson() {
  return (
    <LessonPage
      stage={1}
      title="Solving the First Two Layers"
      intro="You'll work layer by layer (LBL): first the white corners, then the edges around the middle."
    >
      <RLAlg />
      <RLExplanation />
      <F2lEdges />
    </LessonPage>
  );
}
