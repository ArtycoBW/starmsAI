"use client";

import { SparklesCore } from "@/components/ui/sparkles";

export function StarmsSparklesHero() {
  return (
    <section className="relative flex h-[calc(100vh-4rem)] w-full items-center justify-center overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.5),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.95),_black_100%)]" />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-r from-indigo-300 via-indigo-50 to-sky-400 bg-clip-text text-transparent">
            STARMS AI
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-sm text-indigo-100/80 sm:text-base">
          Voice, chat & media agents that never miss a call, a chat or a lead.
        </p>

        <div className="mt-10 w-full max-w-3xl">
          <div className="relative h-40 w-full">
            <div className="absolute inset-x-16 top-0 h-[2px] w-3/4 bg-gradient-to-r from-transparent via-indigo-500 to-transparent blur-sm" />
            <div className="absolute inset-x-16 top-0 h-px w-3/4 bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />
            <div className="absolute inset-x-40 top-0 h-[5px] w-1/3 bg-gradient-to-r from-transparent via-sky-500 to-transparent blur-sm" />
            <div className="absolute inset-x-40 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

            <SparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1}
              particleDensity={1200}
              className="h-full w-full"
              particleColor="#a5b4fc"
            />

            <div className="pointer-events-none absolute inset-0 h-full w-full bg-black [mask-image:radial-gradient(360px_210px_at_top,transparent_20%,white)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
