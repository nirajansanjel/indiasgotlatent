# India's Got Latent — Performance Simulator

A fan-made Next.js app inspired by *India's Got Latent*. Call your own
score, step on camera, do a 90-second bit, and see if the panel lands on
the same number.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom "stage" theme: near-black background, Latent red,
  gold accent)
- No external services — the camera stream never leaves the browser tab,
  and judge scores are generated client-side with `Math.random()`.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Flow

1. **`/` — Landing**: wordmark, judge lineup, "Start your performance" CTA.
2. **`/perform` — Score Picker**: contestant dials in a self-rating from 0–10.
3. **Camera permission**: requests `getUserMedia`; contestant can skip and
   perform audio-only if they decline.
4. **Performance stage**: live camera preview, red "stage backdrop" (toggle
   on/off), 90-second countdown. The **Quit** button stays disabled for the
   first 30 seconds, then unlocks. If it's never pressed, the set ends
   automatically at 90 seconds.
5. **Judges' verdict**: Samay Raina, Balraj Ghai, and Ranveer Allahbadia
   each reveal a random score (0–10) in sequence; the app averages the
   three and rounds to the nearest whole number.
6. **Result**: confetti + "Congratulations!" if the average matches the
   contestant's called score, otherwise a "Sorry, that's a mismatch" screen.
   Either way, there's a "Perform again" button that resets the whole flow.

## Notes & things you may want to change next

- Judge names are used as playful labels only — no real quotes or likeness
  are attributed to them, and the landing page carries a small disclaimer
  that this is an unofficial fan project with randomly generated scores.
- The "stage backdrop" is an original tiled wordmark pattern in the show's
  red palette, not a reproduction of the real broadcast graphics/logo —
  swap in your own logo asset in `components/StageBackdrop.tsx` if you have
  rights to one.
- Camera video is never recorded or uploaded; it's just a live `<video>`
  preview tied to the local `MediaStream`.
- Fonts use local system font stacks (no Google Fonts network call at
  build time) — see `tailwind.config.ts` if you'd like to swap in real
  webfonts like Anton/Bebas Neue + Inter.

## Project structure

```
app/
  page.tsx            landing page
  perform/page.tsx     state machine wiring the whole performance flow
  layout.tsx, globals.css
components/
  ScoreDial.tsx        shared circular gauge (self-rating + judge reveal)
  ScorePicker.tsx       step 1: contestant calls their score
  CameraPermission.tsx  step 2: getUserMedia request
  PerformanceStage.tsx  step 3: live stage, timer, quit control, backdrop toggle
  StageBackdrop.tsx     red themed backdrop pattern
  JudgesReveal.tsx      step 4: judges reveal scores in sequence
  ResultScreen.tsx      step 5: match/mismatch + confetti
lib/
  judges.ts             judge roster + scoring helpers
```
