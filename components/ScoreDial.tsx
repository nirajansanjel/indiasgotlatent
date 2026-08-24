"use client";

import { useMemo } from "react";
import { Liu_Jian_Mao_Cao } from "next/font/google";

const liuJianMaoCao = Liu_Jian_Mao_Cao({
  subsets: ["latin"],
  weight: "400",
});


type ScoreDialProps = {
  value: number; // 0-10
  size?: number;
  color?: string;
  label?: string;
  sublabel?: string;
  animate?: boolean;
};

const MIN_ANGLE = -125;
const MAX_ANGLE = 125;

function angleForValue(value: number) {
  const clamped = Math.max(0, Math.min(10, value));
  return MIN_ANGLE + (clamped / 10) * (MAX_ANGLE - MIN_ANGLE);
}

export default function ScoreDial({
  value,
  size = 220,
  color = "#e01a2b",
  label,
  sublabel,
  animate = true,
}: ScoreDialProps) {
  const angle = angleForValue(value);
  const ticks = useMemo(() => Array.from({ length: 11 }, (_, i) => i), []);
  const radius = size / 2;
  const tickRadius = radius - 14;
  const needleLength = radius - 34;

  return (
    <div className="h-56 w-72 bg-white ">
      <div  className={`${liuJianMaoCao.className} opacity-80`}>
<div className="text-black flex justify-center text-center text-9xl pt-6">
{value}
</div>
      </div>

    </div>
    // <div
    //   className="relative flex items-center justify-center"
    //   style={{ width: size, height: size }}
    // >
    //   <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
    //     <circle
    //       cx={radius}
    //       cy={radius}
    //       r={radius - 4}
    //       fill="#1f1919"
    //       stroke="rgba(243,237,225,0.08)"
    //       strokeWidth={2}
    //     />
    //     {ticks.map((t) => {
    //       const a = angleForValue(t);
    //       const rad = (a * Math.PI) / 180;
    //       const x1 = radius + Math.sin(rad) * tickRadius;
    //       const y1 = radius - Math.cos(rad) * tickRadius;
    //       const x2 = radius + Math.sin(rad) * (tickRadius - 10);
    //       const y2 = radius - Math.cos(rad) * (tickRadius - 10);
    //       const passed = t <= value;
    //       return (
    //         <line
    //           key={t}
    //           x1={x1}
    //           y1={y1}
    //           x2={x2}
    //           y2={y2}
    //           stroke={passed ? color : "rgba(243,237,225,0.25)"}
    //           strokeWidth={t % 5 === 0 ? 4 : 2}
    //           strokeLinecap="round"
    //         />
    //       );
    //     })}
    //     <g
    //       style={{
    //         transformOrigin: `${radius}px ${radius}px`,
    //         transform: `rotate(${angle}deg)`,
    //         transition: animate ? "transform 1.1s cubic-bezier(.2,.8,.25,1)" : "none",
    //       }}
    //     >
    //       <line
    //         x1={radius}
    //         y1={radius}
    //         x2={radius}
    //         y2={radius - needleLength}
    //         stroke={color}
    //         strokeWidth={4}
    //         strokeLinecap="round"
    //       />
    //     </g>
    //     <circle cx={radius} cy={radius} r={10} fill={color} />
    //   </svg>
    //   <div className="absolute flex flex-col items-center justify-center text-center top-[58%]">
    //     <span className="font-display text-4xl leading-none" style={{ color }}>
    //       {value}
    //     </span>
    //     {label && (
    //       <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-chalk/60">
    //         {label}
    //       </span>
    //     )}
    //     {sublabel && (
    //       <span className="text-[10px] text-chalk/40">{sublabel}</span>
    //     )}
    //   </div>
    // </div>
  );
}
