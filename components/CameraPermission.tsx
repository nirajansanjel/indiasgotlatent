"use client";

import { useState } from "react";

export default function CameraPermission({
  predictedScore,
  onGranted,
  onSkip,
}: {
  predictedScore: number;
  onGranted: (stream: MediaStream) => void;
  onSkip: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "requesting" | "denied">(
    "idle"
  );

  async function requestCamera() {
    setStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      onGranted(stream);
    } catch (err) {
      setStatus("denied");
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <p className="mb-2 text-xs uppercase tracking-[0.3em] text-latent-ember">
        You called it: {predictedScore}/10
      </p>
      <h1 className="font-display text-4xl leading-tight sm:text-5xl">
        Turn on your camera
      </h1>
      <p className="mt-3 max-w-md text-sm text-chalk/60">
        The panel needs to see the act. We only use your camera locally in
        this browser tab — nothing is recorded or uploaded.
      </p>

      <div className="my-10 flex h-40 w-40 items-center justify-center rounded-full border-2 border-dashed border-chalk/20">
        <svg
          width="56"
          height="56"
          viewBox="0 0 24 24"
          fill="none"
          className="text-chalk/40"
        >
          <path
            d="M4 7h3l1.5-2h7L17 7h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>

      {status === "denied" && (
        <p className="mb-6 max-w-sm text-sm text-latent-ember">
          Camera access was blocked. Allow it from your browser&apos;s address
          bar, then try again — or continue without video.
        </p>
      )}

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={requestCamera}
          disabled={status === "requesting"}
          className="focus-ring rounded-full bg-latent-red px-10 py-4 font-display text-lg tracking-wide shadow-glow transition hover:bg-latent-ember active:scale-95 disabled:opacity-60"
        >
          {status === "requesting" ? "Requesting access…" : "Allow camera"}
        </button>
        <button
          onClick={onSkip}
          className="focus-ring text-sm text-chalk/50 underline underline-offset-4 hover:text-chalk"
        >
          Continue without camera
        </button>
      </div>
    </div>
  );
}
