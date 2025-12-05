/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { ReactNode, useState, MouseEvent } from "react";

type Props = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

const STARS = Array.from({ length: 120 }, (_, i) => {
  const top = (i * 7.9) % 100;
  const left = (i * 11.7) % 100;
  const size = 1.5 + (i % 4);
  const duration = 4 + (i % 5) * 0.8;
  const delay = (i * 0.41) % 14;
  const depth = 0.3 + ((i * 1.7) % 70) / 100; // 0.3–1.0, влияет на "глубину"
  return {
    top: `${top}%`,
    left: `${left}%`,
    size,
    duration: `${duration}s`,
    delay: `${delay}s`,
    depth,
  };
});

export function AuthCard({ title, subtitle, children }: Props) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: px,
      y: py,
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{
        backgroundColor: "#020617",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Индиго-небосклон / glow-фон */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 10% -10%, rgba(79,70,229,0.6) 0, transparent 45%), radial-gradient(circle at 90% -10%, rgba(129,140,248,0.55) 0, transparent 50%), radial-gradient(circle at 50% 120%, #020617 25%, #000000 70%)",
          opacity: 0.95,
        }}
      />

      {/* 3D-звёзды */}
      {STARS.map((star, i) => {
        const parallaxStrength = 40 * star.depth; // чем "ближе" звезда, тем сильнее двигается
        const translateX = parallax.x * parallaxStrength;
        const translateY = parallax.y * parallaxStrength;
        const scale = 0.8 + star.depth * 0.5;

        return (
          <span
            key={i}
            className="pointer-events-none absolute rounded-full"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              background:
                "radial-gradient(circle, rgba(191,219,254,1) 0, rgba(129,140,248,0.1) 70%)",
              boxShadow:
                "0 0 18px rgba(129,140,248,0.9), 0 0 32px rgba(79,70,229,0.85)",
              opacity: 0,
              transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
              transition: "transform 140ms ease-out",
              animation: "twinkle3d var(--twinkle-duration) ease-in-out infinite",
              animationDelay: star.delay,
              // @ts-ignore
              "--twinkle-duration": star.duration,
            }}
          />
        );
      })}

      {/* Лёгкая индиго-туманность поверх звёзд, чтобы фон был мягче */}
      <div
        className="pointer-events-none absolute inset-[-10%]"
        style={{
          background:
            "radial-gradient(circle at 50% 10%, rgba(30,64,175,0.35) 0, transparent 55%), radial-gradient(circle at 0% 60%, rgba(79,70,229,0.25) 0, transparent 45%), radial-gradient(circle at 100% 70%, rgba(129,140,248,0.25) 0, transparent 45%)",
          mixBlendMode: "screen",
        }}
      />

      <div className="relative z-10">
        <Card className="w-[380px] rounded-2xl bg-neutral-50/95 p-6 text-center shadow-[0_25px_80px_rgba(15,23,42,0.95)] backdrop-blur">
          <CardHeader>
            <div className="mb-4 flex justify-center">
              <Image
                src="/logo.png"
                alt="STARMS AI"
                width={160}
                height={40}
                className="h-16 w-auto"
                priority
              />
            </div>
            <CardTitle className="text-lg font-medium text-black">
              {title}
            </CardTitle>
            {subtitle && (
              <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>
            )}
          </CardHeader>
          <CardContent>{children}</CardContent>
        </Card>
      </div>

      <style jsx global>{`
        @keyframes twinkle3d {
          0% {
            opacity: 0;
            filter: blur(0px);
          }
          20% {
            opacity: 0.6;
            filter: blur(0.5px);
          }
          45% {
            opacity: 0.2;
            filter: blur(1px);
          }
          70% {
            opacity: 0.9;
            filter: blur(0.4px);
          }
          100% {
            opacity: 0;
            filter: blur(0.8px);
          }
        }
      `}</style>
    </div>
  );
}
