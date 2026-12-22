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
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <defs>
          <linearGradient id="ag-top" x1="15%" y1="0%" x2="85%" y2="55%">
            <stop offset="0%" stopColor="#FBBC05" />
            <stop offset="50%" stopColor="#EA4335" />
            <stop offset="100%" stopColor="#4285F4" />
          </linearGradient>
          <linearGradient id="ag-left" x1="40%" y1="15%" x2="10%" y2="85%">
            <stop offset="0%" stopColor="#34A853" />
            <stop offset="65%" stopColor="#4285F4" />
          </linearGradient>
          <radialGradient id="ag-blue" cx="50%" cy="75%" r="60%">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          fill="url(#ag-top)"
          d="M12 3.2c-1.7 0-2.9 1.3-4.1 4.1C6.5 10.6 5.1 15.8 3.3 18.7c-.4.7.1 1.5.9 1.5 1.8 0 3.3-1.4 4.5-3.4.9-1.5 2-2.4 3.3-2.4s2.4.9 3.3 2.4c1.2 2 2.7 3.4 4.5 3.4.8 0 1.3-.8.9-1.5-1.8-2.9-3.2-8.1-4.6-11.4C14.9 4.5 13.7 3.2 12 3.2z"
        />
        <path
          fill="url(#ag-left)"
          fillOpacity="0.65"
          d="M12 3.2c-1.7 0-2.9 1.3-4.1 4.1C6.5 10.6 5.1 15.8 3.3 18.7c-.4.7.1 1.5.9 1.5 1.8 0 3.3-1.4 4.5-3.4.9-1.5 2-2.4 3.3-2.4V3.2z"
        />
        <path
          fill="url(#ag-blue)"
          d="M12 3.2c-1.7 0-2.9 1.3-4.1 4.1C6.5 10.6 5.1 15.8 3.3 18.7c-.4.7.1 1.5.9 1.5 1.8 0 3.3-1.4 4.5-3.4.9-1.5 2-2.4 3.3-2.4s2.4.9 3.3 2.4c1.2 2 2.7 3.4 4.5 3.4.8 0 1.3-.8.9-1.5-1.8-2.9-3.2-8.1-4.6-11.4C14.9 4.5 13.7 3.2 12 3.2z"
        />
      </svg>
    ),
  },
  {
    name: "Stitch",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <defs>
          <linearGradient id="stitch-bg-glow" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#6366F1" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#09090B" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <rect x="2" y="2" width="20" height="20" rx="4.5" fill="url(#stitch-bg-glow)" />
        <rect x="6" y="8.5" width="12" height="7" rx="3.5" fill="#FFFFFF" />
        <circle cx="9.8" cy="12" r="1.15" fill="#09090B" />
        <circle cx="14.2" cy="12" r="1.15" fill="#09090B" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#24292F] dark:fill-[#F1F0E5]" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <defs>
          <linearGradient id="supa-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#249361" />
            <stop offset="100%" stopColor="#3ECF8E" />
          </linearGradient>
        </defs>
        <path
          fill="url(#supa-a)"
          d="M13.3 21.6c-.5.63-1.5.28-1.52-.52l-.18-8.08h8.1c1.47 0 2.29 1.69 1.38 2.84l-7.78 5.76z"
        />
        <path
          fill="#3ECF8E"
          d="M10.7 2.4c.5-.63 1.5-.28 1.52.52l.18 8.08H4.3c-1.47 0-2.29-1.69-1.38-2.84L10.7 2.4z"
        />
      </svg>
    ),
  },
  {
    name: "Vercel",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#181717] dark:fill-[#F1F0E5]" aria-hidden="true">
        <path d="M12 3L22 20H2L12 3z" />
      </svg>
    ),
  },
  {
    name: "Figma",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <path fill="#F24E1E" d="M8.5 3H12v6H8.5a3 3 0 1 1 0-6z" />
        <path fill="#FF7262" d="M12 3h3.5a3 3 0 1 1 0 6H12V3z" />
        <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6z" />
        <path fill="#1ABCFE" d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0z" />
        <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" />
      </svg>
    ),
  },
  {
    name: "Canva",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <defs>
          <linearGradient id="canva-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00C4CC" />
            <stop offset="50%" stopColor="#5A32FA" />
            <stop offset="100%" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" fill="url(#canva-grad)" />
        <path
          d="M15.1 9.4a3.9 3.9 0 1 0 .1 5.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Excel",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="6" y="3" width="15" height="18" rx="1.8" fill="#185C37" />
        <path fill="#21A366" d="M6 3h15v4.5H6z" />
        <path fill="#107C41" d="M6 7.5h15V12H6z" />
        <path fill="#33C481" d="M13.5 3H21v4.5h-7.5z" />
        <rect x="2" y="6.5" width="11" height="11" rx="1.6" fill="#107C41" />
        <path
          d="M5.2 9.4l4.6 5.2M9.8 9.4l-4.6 5.2"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export function ToolsMarquee() {
  return (
    <section
      aria-label="Tools I use"
      className="relative w-full overflow-hidden border-t border-b border-[#BAAB92]/55 dark:border-[#56453F]/60 bg-[#E4C7B8]/35 dark:bg-[#2d2521]/85 py-7 sm:py-9 select-none"
    >
      {/* Left & Right Smooth Fade Masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#F1F0E5] dark:from-[#2d2521] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#F1F0E5] dark:from-[#2d2521] to-transparent"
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
                className="flex items-center gap-3 text-[#56453F] dark:text-[#F1F0E5]/85 hover:text-[#A37764] dark:hover:text-[#C39E88] transition-colors duration-200 whitespace-nowrap"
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
