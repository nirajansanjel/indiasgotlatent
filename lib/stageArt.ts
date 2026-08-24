// Canvas drawing helpers for the stage look. Drawn procedurally so no
// external image asset is needed, and so it scales to any canvas size.

export function paintStageBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number
) {
  const bg = ctx.createRadialGradient(w / 2, h * 0.35, h * 0.05, w / 2, h * 0.35, h * 0.75);
  bg.addColorStop(0, "#b3121f");
  bg.addColorStop(0.55, "#6e0014");
  bg.addColorStop(1, "#1a0006");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Ring badge (original mark, not a copy of any real logo)
  const cx = w / 2;
  const cy = h * 0.3;
  const r = Math.min(w, h) * 0.15;

  ctx.save();
  ctx.strokeStyle = "rgba(243,237,225,0.9)";
  ctx.lineWidth = Math.max(3, r * 0.06);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(243,237,225,0.95)";
  ctx.font = `700 ${r * 1.1}px "Arial Narrow", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("L", cx, cy + r * 0.05);
  ctx.restore();

  // Edge vignette
  const edge = ctx.createRadialGradient(w / 2, h / 2, h * 0.4, w / 2, h / 2, h * 0.85);
  edge.addColorStop(0, "rgba(0,0,0,0)");
  edge.addColorStop(1, "rgba(0,0,0,0.65)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, w, h);
}

export function paintMicOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number
) {
  const cx = w / 2;
  const standTopY = h * 0.55;
  const standBottomY = h * 0.98;

  ctx.save();

  // Stand pole
  ctx.strokeStyle = "rgba(215,215,215,0.9)";
  ctx.lineWidth = Math.max(2, w * 0.008);
  ctx.beginPath();
  ctx.moveTo(cx, standTopY);
  ctx.lineTo(cx, standBottomY);
  ctx.stroke();

  // Base
  ctx.fillStyle = "rgba(190,190,190,0.85)";
  ctx.beginPath();
  ctx.ellipse(cx, standBottomY, w * 0.045, h * 0.01, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mic head
  const micR = w * 0.085;
  const micCY = standTopY - micR * 0.6;
  const grad = ctx.createLinearGradient(cx - micR, micCY - micR, cx + micR, micCY + micR);
  grad.addColorStop(0, "#eaeaea");
  grad.addColorStop(1, "#8a8a8a");
  ctx.fillStyle = grad;
  const rw = micR * 1.2;
  const rh = micR * 1.9;
  const rr = micR * 0.55;
  const x = cx - rw / 2;
  const y = micCY - rh / 2;
  ctx.beginPath();
  ctx.roundRect(x, y, rw, rh, rr);
  ctx.fill();

  // Mesh lines
  ctx.strokeStyle = "rgba(60,60,60,0.55)";
  ctx.lineWidth = 1;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - rw * 0.42, micCY + i * micR * 0.32);
    ctx.lineTo(cx + rw * 0.42, micCY + i * micR * 0.32);
    ctx.stroke();
  }

  ctx.restore();
}