import samay from "@/assets/images/judges/samay_raina.jpg";
import balraj from "@/assets/images/judges/balraj_ghai.jpg";
import ranveer from "@/assets/images/judges/ranveeer_allahbadiya.jpg";
import { StaticImageData } from "next/image";


export type Judge = {
  id: string;
  name: string;
  role: string;
  initials: string;
  accent: string;
  image: StaticImageData;
};

export const JUDGES: Judge[] = [
  {
    id: "samay",
    name: "Samay Raina",
    role: "kashmiri Pandit",
    initials: "SR",
    accent: "#e01a2b",
    image:samay,
  },
  {
    id: "balraj",
    name: "Balraj Ghai",
    role: "Irresponsible father",
    initials: "BG",
    accent: "#d4af37",
    image:balraj,
  },
  {
    id: "ranveer",
    name: "Ranveer Allahbadia",
    role: "Teri maaki",
    initials: "RA",
    accent: "#ff4d3d",
    image:ranveer,
  },
];

/** Random integer score between 0 and 10 inclusive. */
export function randomJudgeScore(): number {
  return Math.floor(Math.random() * 11);
}

/** Average of judge scores, rounded to nearest whole number (0-10). */
export function averageScore(scores: number[]): number {
  const sum = scores.reduce((a, b) => a + b, 0);
  return Math.round(sum / scores.length);
}
