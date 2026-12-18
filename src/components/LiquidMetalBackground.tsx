"use client";

import React from "react";
import LiquidMetalShader from "@/components/ui/liquid-metal-shader";

export function LiquidMetalBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 w-screen h-screen overflow-hidden pointer-events-none select-none"
    >
      <LiquidMetalShader
        className="w-full h-full opacity-90 transition-opacity duration-700"
        baseColor="#2d2521"
        metalColor="#6e5246"
        highlightColor="#e4c7b8"
        distortion={0.78}
        scale={0.92}
        speed={0.48}
        pixelRatio={1.4}
      />
      {/* Very subtle edge vignette to keep corners deep while letting the interactive Mocha Mousse shades shine through */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_40%,_rgba(45,37,33,0.62)_100%)] pointer-events-none" />
    </div>
  );
}

export default LiquidMetalBackground;
