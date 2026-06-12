"use client";

import dynamic from "next/dynamic";

// WebGL is client-only — load the scene without SSR and show a soft
// gradient orb placeholder while three.js initialises.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-56 w-56 animate-pulse rounded-full bg-gradient-to-br from-brand-400/40 to-eco-500/30 blur-2xl" />
    </div>
  ),
});

export default function HeroCanvas() {
  return <HeroScene />;
}
