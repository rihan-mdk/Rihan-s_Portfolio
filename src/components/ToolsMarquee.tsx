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
          <linearGradient id="ag-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="45%" stopColor="#34A853" />
            <stop offset="75%" stopColor="#FBBC05" />
            <stop offset="100%" stopColor="#EA4335" />
          </linearGradient>
        </defs>
        <path
          fill="url(#ag-grad)"
          d="M12 2.5L3 20.5h4.1l4.9-10.2 4.9 10.2H21L12 2.5zm0 9.8l-2.5 5.2h5L12 12.3z"
        />
      </svg>
    ),
  },
  {
    name: "Stitch",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <defs>
          <linearGradient id="stitch-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect x="3" y="4" width="18" height="16" rx="4" fill="url(#stitch-grad)" fillOpacity="0.18" stroke="url(#stitch-grad)" strokeWidth="1.8" />
        <path
          d="M7.5 8.5h4M12.5 8.5h4M9.5 8.5v7M14.5 8.5v7M7.5 15.5h4M12.5 15.5h4"
          stroke="url(#stitch-grad)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#FFFFFF]" aria-hidden="true">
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
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#FFFFFF]" aria-hidden="true">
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
                className="flex items-center gap-3 text-[#F4F4F4]/80 hover:text-[#F4F4F4] transition-colors duration-200 whitespace-nowrap"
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
