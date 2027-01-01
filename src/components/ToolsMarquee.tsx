"use client";

import React, { useRef } from "react";
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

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

const SCATTER_POSITIONS: {
  x: string;
  y: string;
  driftX: number;
  driftY: number;
}[] = [
  { x: "10%", y: "18%", driftX: 40, driftY: 20 },   // 0: Left top
  { x: "78%", y: "16%", driftX: -40, driftY: 20 },  // 1: Right top
  { x: "6%", y: "52%", driftX: 48, driftY: 0 },     // 2: Left mid
  { x: "82%", y: "48%", driftX: -48, driftY: 0 },   // 3: Right mid
  { x: "14%", y: "80%", driftX: 36, driftY: -20 },  // 4: Left bottom
  { x: "76%", y: "82%", driftX: -36, driftY: -20 }, // 5: Right bottom
  { x: "30%", y: "12%", driftX: 16, driftY: 24 },   // 6: Upper-left center
  { x: "64%", y: "86%", driftX: -16, driftY: -24 }, // 7: Lower-right center
];

function ScatteredToolLogo({
  tool,
  index,
  total,
  progress,
  reduced,
}: {
  tool: ToolItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean | null;
}) {
  const pos = SCATTER_POSITIONS[index % SCATTER_POSITIONS.length];
  const start = 0.04 + (index / total) * 0.62;
  const end = Math.min(1, start + 0.28);

  const opacity = useTransform(progress, [start, end], [0, 0.62]);
  const scale = useTransform(progress, [start, end], [0.72, 1]);
  const x = useTransform(progress, [start, end], [pos.driftX, 0]);
  const y = useTransform(progress, [start, end], [pos.driftY, 0]);

  return (
    <motion.div
      style={{
        left: pos.x,
        top: pos.y,
        opacity: reduced ? 0.5 : opacity,
        scale: reduced ? 1 : scale,
        x: reduced ? 0 : x,
        y: reduced ? 0 : y,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
    >
      <div className="flex items-center gap-3 text-[#f7f3ee]/90 scale-125 sm:scale-150 md:scale-[1.65] origin-center">
        <span className="shrink-0">{tool.icon}</span>
        <span className="text-sm sm:text-base md:text-lg font-sans font-semibold tracking-tight">
          {tool.name}
        </span>
      </div>
    </motion.div>
  );
}

export function ToolsMarquee({
  sectionRef,
}: {
  sectionRef?: React.RefObject<HTMLElement | null>;
}) {
  const internalRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const setRefs = (node: HTMLElement | null) => {
    internalRef.current = node;
    if (sectionRef) {
      sectionRef.current = node;
    }
  };

  const { scrollYProgress: wipeProgress } = useScroll({
    target: internalRef,
    offset: ["start end", "start 0.15"],
  });

  const clipPath = useTransform(wipeProgress, (p) => {
    const clamped = Math.min(1, Math.max(0, p));
    const leftY = Math.max(0, 100 - clamped * 125);
    const rightY = Math.max(0, Math.min(100, 125 - clamped * 125));
    return `polygon(0% ${leftY.toFixed(1)}%, 100% ${rightY.toFixed(1)}%, 100% 100%, 0% 100%)`;
  });

  const { scrollYProgress } = useScroll({
    target: internalRef,
    offset: ["start 0.85", "center 0.35"],
  });

  return (
    <section
      ref={setRefs}
      aria-label="Tools I work with"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-transparent py-28 sm:py-36 select-none"
    >
      {/* Diagonal Black Page Scroll-Up Wipe */}
      <motion.div
        aria-hidden="true"
        style={{
          clipPath: prefersReducedMotion
            ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
            : clipPath,
        }}
        className="absolute inset-0 z-0 bg-[#0a0a0a] pointer-events-none"
      />

      {/* Background Layer: Scattered Tool Logos Revealing Iteratively Left & Right Behind Text */}
      <div
        className="absolute inset-0 z-10 pointer-events-none max-w-6xl mx-auto"
        aria-hidden="true"
      >
        {tools.map((tool, index) => (
          <ScatteredToolLogo
            key={tool.name}
            tool={tool}
            index={index}
            total={tools.length}
            progress={scrollYProgress}
            reduced={prefersReducedMotion}
          />
        ))}
      </div>

      {/* Foreground Layer: Crisp Centered Display Statement */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 max-w-4xl mx-auto px-6 sm:px-8 text-center"
      >
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal tracking-tight text-[#f2140c] leading-[1.12] drop-shadow-[0_4px_24px_rgba(10,10,10,0.85)]">
          Crafted with Tools
          <br />
          That Turn Ideas Into
          <br />
          Real Products.
        </h2>
      </motion.div>
    </section>
  );
}
