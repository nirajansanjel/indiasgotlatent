"use client";

import { useCallback, useState } from "react";
import ScorePicker from "@/components/ScorePicker";
import CameraPermission from "@/components/CameraPermission";
import PerformanceStage from "@/components/PerformanceStage";
import JudgesReveal from "@/components/JudgesReveal";
import ResultScreen from "@/components/ResultScreen";

type Stage = "predict" | "camera" | "performing" | "judging" | "result";

export default function PerformPage() {
  const [stage, setStage] = useState<Stage>("predict");
  const [predictedScore, setPredictedScore] = useState(5);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [finalScore, setFinalScore] = useState<number | null>(null);

  const handleReplay = useCallback(() => {
    setStage("predict");
    setStream(null);
    setFinalScore(null);
  }, []);

  return (
    <main>
      {stage === "predict" && (
        <ScorePicker
          onConfirm={(score) => {
            setPredictedScore(score);
            setStage("camera");
          }}
        />
      )}

      {stage === "camera" && (
        <CameraPermission
          predictedScore={predictedScore}
          onGranted={(s) => {
            setStream(s);
            setStage("performing");
          }}
          onSkip={() => setStage("performing")}
        />
      )}

      {stage === "performing" && (
        <PerformanceStage stream={stream} onFinish={() => setStage("judging")} />
      )}

      {stage === "judging" && (
        <JudgesReveal
          onDone={(score) => {
            setFinalScore(score);
            setStage("result");
          }}
        />
      )}

      {stage === "result" && finalScore !== null && (
        <ResultScreen
          predictedScore={predictedScore}
          finalScore={finalScore}
          onReplay={handleReplay}
        />
      )}
    </main>
  );
}
