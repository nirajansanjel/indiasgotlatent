import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "India's Got Latent — Play Your Set",
  description:
    "Call your score, step on stage, and see if the judges agree. A fan-made performance simulator inspired by India's Got Latent.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-stage-black text-chalk font-body antialiased">
        {children}
      </body>
    </html>
  );
}
