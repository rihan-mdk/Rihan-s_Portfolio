"use client";

import React from "react";

interface ToolItem {
  name: string;
  icon: React.ReactNode;
}

const tools: ToolItem[] = [
  {
    name: "Antigravity",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M12 2L3 20h4.2l4.8-10.2L16.8 20H21L12 2zm0 9.6L9.4 17h5.2L12 11.6z" />
      </svg>
    ),
  },
  {
    name: "Stitch",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 7h6M14 7h6M7 7v10M17 7v10M4 17h6M14 17h6M9.5 12h5" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M13.3 21.6c-.5.63-1.5.28-1.52-.52l-.18-8.08h8.1c1.47 0 2.29 1.69 1.38 2.84l-7.78 5.76zM10.7 2.4c.5-.63 1.5-.28 1.52.52l.18 8.08H4.3c-1.47 0-2.29-1.69-1.38-2.84L10.7 2.4z" />
      </svg>
    ),
  },
  {
    name: "Vercel",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M12 3L22 20H2L12 3z" />
      </svg>
    ),
  },
  {
    name: "Figma",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
        <path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6zM12 3h3.5a3 3 0 1 1 0 6H12V3zM8.5 9H12v6H8.5a3 3 0 1 1 0-6zM12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0zM8.5 15H12v3a3 3 0 1 1-3.5-3z" />
      </svg>
    ),
  },
  {
    name: "Canva",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M15 9.5a4 4 0 1 0 0 5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Excel",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function ToolsMarquee() {
  return (
    <section
      aria-label="Tools I use"
      className="relative w-full overflow-hidden border-t border-white/[0.08] bg-[#0c0d11]/80 backdrop-blur-md py-7 sm:py-9 select-none"
    >
      {/* Left & Right Smooth Fade Masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#0c0d11] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#0c0d11] to-transparent"
        aria-hidden="true"
      />

      {/* Infinite Left-Scrolling Track */}
      <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex items-center gap-12 sm:gap-16 md:gap-20 pr-12 sm:pr-16 md:pr-20"
            aria-hidden={dup === 1}
          >
            {tools.map((tool) => (
              <div
                key={`${dup}-${tool.name}`}
                className="flex items-center gap-3 text-[#F4F4F4]/60 hover:text-[#F4F4F4] transition-colors duration-200 whitespace-nowrap"
              >
                <span className="shrink-0">{tool.icon}</span>
                <span className="text-sm sm:text-base font-mono uppercase tracking-[0.18em] font-medium">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
