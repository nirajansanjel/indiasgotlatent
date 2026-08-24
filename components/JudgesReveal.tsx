"use client";

import { useEffect, useState } from "react";
import { JUDGES, randomJudgeScore, averageScore } from "@/lib/judges";
import ScoreDial from "./ScoreDial";

export default function JudgesReveal({
  onDone,
}: {
  onDone: (finalScore: number) => void;
}) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [scores] = useState(() => JUDGES.map(() => randomJudgeScore()));

  useEffect(() => {
    if (revealedCount >= JUDGES.length) {
      const t = setTimeout(() => onDone(averageScore(scores)), 1400);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setRevealedCount((c) => c + 1), 1200);
    return () => clearTimeout(t);
  }, [revealedCount, scores, onDone]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <p className="mb-2 text-xs uppercase tracking-[0.3em] text-latent-ember">
        The panel is scoring you
      </p>
      <h1 className="font-display text-4xl leading-tight sm:text-5xl">
        Judges&apos; verdict
      </h1>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
        {JUDGES.map((judge, i) => {
          const revealed = i < revealedCount;
          return (
            <div
              key={judge.id}
              className={`flex flex-col items-center rounded-2xl border border-chalk/10 bg-stage-card px-6 py-8 transition-opacity duration-500 ${
                revealed ? "opacity-100" : "opacity-40"
              }`}
            >
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full font-display text-xl"
                style={{
                  backgroundColor: `${judge.accent}22`,
                  color: judge.accent,
                }}
              >
                {judge.initials}
              </div>
              <p className="mt-4 font-display text-lg">{judge.name}</p>
              <p className="text-xs text-chalk/50">{judge.role}</p>
              <div className="mt-4">
                {revealed ? (
                  <ScoreDial
                    value={scores[i]}
                    size={140}
                    color={judge.accent}
                  />
                ) : (
                  <div className="flex h-[140px] w-[140px] items-center justify-center">
                    <span className="font-display text-3xl text-chalk/20">
                      ?
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
