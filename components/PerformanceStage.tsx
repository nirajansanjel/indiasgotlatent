"use client";

import { useEffect, useRef, useState } from "react";
import { paintStageBackdrop, paintMicOverlay } from "@/lib/stageArt";

const TOTAL_SECONDS = 90;
const QUIT_UNLOCKS_AT = 30;
const SEGMENTATION_SRC =
  "https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/selfie_segmentation.js";

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[data-src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.dataset.src = src;
    script.crossOrigin = "anonymous";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

export default function PerformanceStage({
  stream,
  onFinish,
}: {
  stream: MediaStream | null;
  onFinish: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
const personCanvasRef = useRef<HTMLCanvasElement | null>(null);

function getOffscreen(ref: React.MutableRefObject<HTMLCanvasElement | null>) {
  if (!ref.current) ref.current = document.createElement("canvas");
  return ref.current;
}
  const backdropOnRef = useRef(true);
  const [backdropOn, setBackdropOn] = useState(true);
  const [segmentationReady, setSegmentationReady] = useState(false);
  const [segmentationFailed, setSegmentationFailed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const finishedRef = useRef(false);

  useEffect(() => {
    backdropOnRef.current = backdropOn;
  }, [backdropOn]);

  // Attach the raw camera feed to a hidden <video>; it's the source frames
  // for both segmentation and the plain fallback path.
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch(() => {});
    }
  }, [stream]);

  // Set up MediaPipe Selfie Segmentation + a render loop that composites
  // the segmented person over the stage backdrop, Meet-style.
  useEffect(() => {
    if (!stream) return;
    let cancelled = false;
    let rafId = 0;
    let processing = false;
    let segmenter: any = null;

    async function setup() {
      try {
        await loadScriptOnce(SEGMENTATION_SRC);
        if (cancelled) return;
        const SelfieSegmentation = (window as any).SelfieSegmentation;
        segmenter = new SelfieSegmentation({
          locateFile: (file: string) =>
            `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${file}`,
        });
        segmenter.setOptions({ modelSelection: 1, selfieMode: true });
        segmenter.onResults(onResults);
        if (!cancelled) setSegmentationReady(true);
        renderLoop();
      } catch (err) {
        if (!cancelled) setSegmentationFailed(true);
      }
    }

   function onResults(results: any) {
  const canvas = canvasRef.current;
  if (!canvas) return;
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, w, h);

  if (!backdropOnRef.current) {
    // Backdrop off: plain camera, no segmentation work needed.
    ctx.drawImage(results.image, 0, 0, w, h);
    paintMicOverlay(ctx, w, h);
    return;
  }

  // Draw the stage backdrop first — the person gets cut out on top of it.
  paintStageBackdrop(ctx, w, h);

  // Read the mask's grayscale value ourselves and use it as real alpha,
  // instead of relying on drawImage() to carry alpha through (it doesn't,
  // reliably, across browsers).
  const maskCanvas = getOffscreen(maskCanvasRef);
  maskCanvas.width = w;
  maskCanvas.height = h;
  const maskCtx = maskCanvas.getContext("2d")!;
  maskCtx.drawImage(results.segmentationMask, 0, 0, w, h);
  const maskData = maskCtx.getImageData(0, 0, w, h);

  const personCanvas = getOffscreen(personCanvasRef);
  personCanvas.width = w;
  personCanvas.height = h;
  const personCtx = personCanvas.getContext("2d")!;
  personCtx.drawImage(results.image, 0, 0, w, h);
  const personData = personCtx.getImageData(0, 0, w, h);

  for (let i = 0; i < personData.data.length; i += 4) {
    // Mask is white where the person is (per MediaPipe docs): use the red
    // channel as the confidence value and apply it as this pixel's alpha.
    personData.data[i + 3] = maskData.data[i];
  }
  personCtx.putImageData(personData, 0, 0);

  ctx.drawImage(personCanvas, 0, 0);
  paintMicOverlay(ctx, w, h);
}

    async function renderLoop() {
      if (cancelled) return;
      const video = videoRef.current;
      if (video && video.readyState >= 2 && !processing && segmenter) {
        processing = true;
        try {
          await segmenter.send({ image: video });
        } catch {
          // ignore a dropped frame
        }
        processing = false;
      }
      rafId = requestAnimationFrame(renderLoop);
    }

    setup();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      segmenter?.close?.();
    };
  }, [stream]);

  // Fallback render loop if segmentation failed to load: just mirror the
  // raw camera frame + mic overlay onto the canvas.
  useEffect(() => {
    if (!stream || !segmentationFailed) return;
    let rafId = 0;
    function loop() {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      if (canvas && video && video.readyState >= 2) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          paintMicOverlay(ctx, canvas.width, canvas.height);
        }
      }
      rafId = requestAnimationFrame(loop);
    }
    loop();
    return () => cancelAnimationFrame(rafId);
  }, [stream, segmentationFailed]);

  // Size the canvas to the video's real dimensions once known.
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    function setSize() {
      canvas.width = video.videoWidth || 720;
      canvas.height = video.videoHeight || 1280;
    }
    video.addEventListener("loadedmetadata", setSize);
    return () => video.removeEventListener("loadedmetadata", setSize);
  }, [stream]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(interval);
          finishPerformance();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const elapsed = TOTAL_SECONDS - secondsLeft;
  const canQuit = elapsed >= QUIT_UNLOCKS_AT;
  const progress = (elapsed / TOTAL_SECONDS) * 100;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  function finishPerformance() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stream?.getTracks().forEach((t) => t.stop());
    onFinish();
  }

  function handleQuit() {
    finishPerformance();
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-stage-black">
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-between px-4 py-8">
        <div className="flex w-full max-w-xl items-center justify-between">
          <span className="rounded-full bg-black/50 px-4 py-1.5 font-mono text-sm tracking-widest text-latent-ember">
            &#9679; LIVE
          </span>
          <span className="font-mono text-3xl tabular-nums text-chalk">
            {mm}:{ss}
          </span>
        </div>

        <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border-2 border-chalk/15 bg-black shadow-2xl sm:aspect-video sm:max-w-2xl">
          {stream ? (
            <>
              {/* Hidden source feed — the canvas is what's actually shown */}
              <video ref={videoRef} autoPlay playsInline muted className="hidden" />
              <canvas
                ref={canvasRef}
                className="h-full w-full -scale-x-100 object-cover"
              />
              {!segmentationReady && !segmentationFailed && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-sm text-chalk/60">
                  Loading background effect…
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-chalk/40">
              No camera feed — performing audio-only
            </div>
          )}
        </div>

        <div className="w-full max-w-xl">
          <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-chalk/10">
            <div
              className="h-full bg-latent-red transition-[width] duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setBackdropOn((b) => !b)}
              disabled={segmentationFailed}
              title={
                segmentationFailed
                  ? "Background effect unavailable offline"
                  : undefined
              }
              className="focus-ring rounded-full border border-chalk/25 px-5 py-2.5 text-sm text-chalk/80 transition hover:border-chalk/50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {backdropOn ? "Remove stage backdrop" : "Show stage backdrop"}
            </button>

            <button
              onClick={handleQuit}
              disabled={!canQuit}
              title={
                canQuit
                  ? "End your performance now"
                  : `Available after ${QUIT_UNLOCKS_AT}s`
              }
              className="focus-ring rounded-full bg-chalk/10 px-6 py-2.5 text-sm font-semibold text-chalk transition enabled:hover:bg-latent-red enabled:hover:text-chalk disabled:cursor-not-allowed disabled:opacity-40"
            >
              {canQuit
                ? "Quit performance"
                : `Quit unlocks in ${QUIT_UNLOCKS_AT - elapsed}s`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}