"use client";

import { useState } from "react";
import ScoreDial from "./ScoreDial";

export default function ScorePicker({
  onConfirm,
}: {
  onConfirm: (score: number) => void;
}) {
  const [score, setScore] = useState(5);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <p className="mb-2 text-xs uppercase tracking-[0.3em] text-latent-ember">
        Before you go on
      </p>
      <h1 className="font-display text-4xl leading-tight sm:text-5xl">
        Call your own score
      </h1>
      <p className="mt-3 max-w-md text-sm text-chalk/60">
        Rate your act from 0 to 10. Step on stage, do your bit, and see if the
        panel lands on the same number.
      </p>

      <div className="my-10">
        <ScoreDial value={score} sublabel="your call" />
      </div>

      <div className="flex items-center gap-6">
        <button
          aria-label="Decrease score"
          onClick={() => setScore((s) => Math.max(0, s - 1))}
          className="focus-ring h-14 w-14 rounded-full border border-chalk/20 text-2xl font-display transition hover:border-latent-red hover:text-latent-ember active:scale-95"
        >
          &minus;
        </button>
        <input
          aria-label="Your predicted score"
          type="range"
          min={0}
          max={10}
          step={1}
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
          className="h-2 w-48 cursor-pointer accent-latent-red sm:w-64"
        />
        <button
          aria-label="Increase score"
          onClick={() => setScore((s) => Math.min(10, s + 1))}
          className="focus-ring h-14 w-14 rounded-full border border-chalk/20 text-2xl font-display transition hover:border-latent-red hover:text-latent-ember active:scale-95"
        >
          +
        </button>
      </div>

      <button
        onClick={() => onConfirm(score)}
        className="focus-ring mt-12 rounded-full bg-latent-red px-10 py-4 font-display text-lg tracking-wide shadow-glow transition hover:bg-latent-ember active:scale-95"
      >
        Lock in {score} &amp; continue
      </button>
    </div>
  );
}
