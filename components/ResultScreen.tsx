"use client";

import { useMemo } from "react";

const CONFETTI_COLORS = ["#e01a2b", "#d4af37", "#ff4d3d", "#f3ede1"];

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        duration: 2.4 + Math.random() * 1.6,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: 6 + Math.random() * 8,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 animate-confetti rounded-sm"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.5,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function ResultScreen({
  predictedScore,
  finalScore,
  onReplay,
}: {
  predictedScore: number;
  finalScore: number;
  onReplay: () => void;
}) {
  const isMatch = predictedScore === finalScore;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      {isMatch && <Confetti />}

      <div className="relative z-10 animate-popIn">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-latent-ember">
          {isMatch ? "Self-awareness confirmed" : "Not quite matched"}
        </p>
        <h1 className="font-display text-5xl leading-tight sm:text-6xl">
          {isMatch ? "Congratulations!" : "Sorry, that's a mismatch"}
        </h1>

        <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-10">
          <div className="text-center">
            <p className="font-display text-5xl text-chalk">
              {predictedScore}
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-chalk/50">
              You called
            </p>
          </div>
          <span className="font-display text-2xl text-chalk/30">vs</span>
          <div className="text-center">
            <p
              className={`font-display text-5xl ${
                isMatch ? "text-gold" : "text-latent-ember"
              }`}
            >
              {finalScore}
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-chalk/50">
              Panel gave
            </p>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-md text-sm text-chalk/60">
          {isMatch
            ? "You read the room exactly right — the panel landed on your number. That's the whole game."
            : "The panel didn't land on your number this time. Study the tape, recalibrate, and come back for another set."}
        </p>

        <button
          onClick={onReplay}
          className="focus-ring mt-10 rounded-full bg-latent-red px-10 py-4 font-display text-lg tracking-wide shadow-glow transition hover:bg-latent-ember active:scale-95"
        >
          Perform again
        </button>
      </div>
    </div>
  );
}
