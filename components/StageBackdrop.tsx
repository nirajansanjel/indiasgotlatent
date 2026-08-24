"use client";

export default function StageBackdrop({ visible }: { visible: boolean }) {
  if (!visible) return null;

  const rows = Array.from({ length: 7 }, (_, i) => i);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 90% at 50% 10%, #b3121f 0%, #6e0014 55%, #380009 100%)",
      }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 opacity-[0.16]">
        {rows.map((r) => (
          <div
            key={r}
            className="absolute left-0 flex whitespace-nowrap animate-marquee"
            style={{
              top: `${r * 15}%`,
              transform: `rotate(-6deg) translateX(${r % 2 === 0 ? "0" : "-15%"})`,
              animationDuration: `${26 + r * 3}s`,
              animationDirection: r % 2 === 0 ? "normal" : "reverse",
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="font-display text-[7vw] tracking-tight text-chalk px-8"
              >
                LATENT &middot;
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 shadow-[inset_0_0_180px_60px_rgba(0,0,0,0.65)]" />
    </div>
  );
}
