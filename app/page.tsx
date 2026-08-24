import Link from "next/link";
import { JUDGES } from "@/lib/judges";
import Image from "next/image";
import logo from "@/assets/images/logo1.png"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(224,26,43,0.28), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 py-20 text-center">
        <span className="mb-6 rounded-full border border-latent-red/40 bg-latent-red/10 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-latent-ember">
          Season 2
        </span>

        <h1 className="font-display text-6xl leading-[0.95] sm:text-8xl">
          <Image height={1000} width={800} alt="logo" src={logo} className="h-56 w-full" ></Image>
          {/* INDIA&apos;S
          <br />
          <span className="text-outline">GOT LATENT</span> */}
        </h1>

        <p className="mt-6 max-w-lg text-base text-chalk/65 sm:text-lg">
          Call your score. Step under the lights. Perform for ninety seconds.
          Find out if the panel saw what you saw.
        </p>

        <Link
          href="/perform"
          className="focus-ring mt-10 rounded-full bg-latent-red px-12 py-5 font-display text-xl tracking-wide shadow-glow transition hover:bg-latent-ember active:scale-95"
        >
          Start your performance
        </Link>

        <div className="mt-20 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          {JUDGES.map((judge) => (
            <div
              key={judge.id}
              className="rounded-2xl border border-chalk/10 bg-stage-card px-5 py-6"
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-centerfont-display"
               
              >
             <Image
  src={judge.image}
  alt={judge.name}
  width={300}
  height={300}
  className="rounded-full h-14"
/>
              </div>
              <p className="mt-3 font-display text-base">{judge.name}</p>
              <p className="text-xs text-chalk/50">{judge.role}</p>
            </div>
          ))}
        </div>

        <p className="mt-16 max-w-md text-xs text-chalk/35">
          Judge scores are generated at random for this simulator and aren&apos;t
          real reactions from the people named above. Made by a fan, not
          affiliated with the show.
        </p>
      </div>
    </main>
  );
}
