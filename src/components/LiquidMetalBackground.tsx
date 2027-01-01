"use client";

import React from "react";

export function LiquidMetalBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 w-screen h-screen overflow-hidden pointer-events-none select-none bg-[#f2140c] transition-colors duration-300"
    >
      {/* Subtle static ambient glow matching Helix palette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(247,243,238,0.08)_0%,_rgba(242,20,12,0)_65%)]" />
    </div>
  );
}

export default LiquidMetalBackground;
