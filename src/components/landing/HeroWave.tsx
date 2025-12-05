"use client";

import { WavyBackground } from "@/components/ui/wavy-background";
import { Button } from "@/components/ui/button";
import {
  PhoneCall,
  ShieldCheck,
  Globe2,
  Headphones,
  Cloud,
  Sparkles,
  Building2,
  CircuitBoard,
} from "lucide-react";

const trustedBrands = [
  { name: "NovaCall Labs", icon: <PhoneCall className="h-4 w-4" /> },
  { name: "Skyline Finance", icon: <Building2 className="h-4 w-4" /> },
  { name: "Cloudshift Health", icon: <Cloud className="h-4 w-4" /> },
  { name: "SparkFlow Studio", icon: <Sparkles className="h-4 w-4" /> },
  { name: "GlobeLink Logistics", icon: <Globe2 className="h-4 w-4" /> },
  { name: "Circuit Retail", icon: <CircuitBoard className="h-4 w-4" /> },
  { name: "ShieldPoint Support", icon: <ShieldCheck className="h-4 w-4" /> },
  { name: "EchoDesk Contact", icon: <Headphones className="h-4 w-4" /> },
];

export default function HeroWave() {
  return (
    <section className="relative pt-20 md:pt-24 h-[100vh]">
      <WavyBackground
        className="pb-24 text-center"
        containerClassName="mx-auto flex h-full max-w-6xl items-center justify-center"
        colors={["#c7d2fe", "#a5b4fc", "#818cf8", "#6366f1", "#4f46e5"]}
        speed="slow"
        waveOpacity={0.4}
        waveWidth={60}
        blur={14}
        backgroundFill="#ffffff"
      >
        <div className="space-y-7">
          <h1 className="mx-auto max-w-5xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Supercharge your{" "}
            <span className="block">
              <span className="bg-[linear-gradient(90deg,#93c5fd,#4f46e5)] bg-clip-text text-transparent">
                Call Operations{" "}
              </span>
              with Voice AI
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-gray-600 md:text-xl">
            Discover the new way to build, test, deploy and monitor
            production-ready AI voice agents at scale.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
            <Button
              className="w-full max-w-xs bg-black px-5 text-base font-semibold text-white hover:bg-neutral-800 ease-linear sm:w-auto"
              size="lg"
            >
              Try for free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full max-w-xs border-gray-300 text-base font-medium text-neutral-700 hover:text-neutral-900 sm:w-auto"
            >
              Contact sales
            </Button>
          </div>
        </div>
      </WavyBackground>

      {/* <div className="mx-auto -mt-16 max-w-5xl px-4 pb-16 !z-10000">
        <p className="mb-4 text-center text-[11px] font-semibold tracking-[0.25em] text-neutral-400">
          TRUSTED BY
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs sm:text-sm md:text-base">
          {trustedBrands.map((brand) => (
            <div
              key={brand.name}
              className="group flex items-center gap-2 whitespace-nowrap text-neutral-400/80 transition-colors hover:text-neutral-700"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-neutral-400 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600">
                {brand.icon}
              </span>
              <span className="font-semibold tracking-wide">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div> */}
    </section>
  );
}
