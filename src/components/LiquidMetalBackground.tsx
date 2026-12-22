"use client";

import React from "react";

export function LiquidMetalBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 w-screen h-screen overflow-hidden pointer-events-none select-none bg-[#F1F0E5] dark:bg-[#2d2521] transition-colors duration-300"
    >
      {/* Subtle static warm Mocha Mousse ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(228,199,184,0.45)_0%,_rgba(241,240,229,0)_65%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(195,158,136,0.14)_0%,_rgba(45,37,33,0)_65%)]" />
    </div>
  );
}

export default LiquidMetalBackground;
