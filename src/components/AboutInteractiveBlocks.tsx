"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RandomLetterSwap } from "@/components/ui/random-letter-swap";
import { playClickSound } from "@/lib/sound";

const FOCUS_ITEMS = [
  "Web Development",
  "AI & Prompt Engineering",
  "UI/UX & Minimal Design",
];

export function AcademicHighlight({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="inline-flex items-center gap-3 pt-2 group"
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
      </span>
      <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-white border-b border-white/40 pb-0.5 group-hover:border-white transition-colors">
        {text}
      </span>
    </motion.div>
  );
}

export function InteractiveFocusList() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className="w-full divide-y divide-white/20 border-t border-b border-white/20">
      {FOCUS_ITEMS.map((title, idx) => {
        const isActive = activeIndex === idx;
        return (
          <div
            key={title}
            onMouseEnter={() => setActiveIndex(idx)}
            onClick={() => {
              playClickSound();
              setActiveIndex(isActive ? null : idx);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                playClickSound();
                setActiveIndex(isActive ? null : idx);
              }
            }}
            className="group relative py-6 sm:py-7 cursor-pointer select-none transition-colors"
          >
            {/* Active sliding background highlight */}
            {isActive && (
              <motion.div
                layoutId="about-focus-highlight"
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                className="absolute inset-0 -mx-4 px-4 rounded-lg bg-white/[0.08] pointer-events-none"
              />
            )}

            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="text-xs font-mono text-white/55">
                  0{idx + 1}
                </span>
                <span
                  className={`text-xl sm:text-2xl font-light tracking-tight transition-transform duration-300 ${
                    isActive
                      ? "translate-x-2 text-white"
                      : "text-white/85 group-hover:translate-x-1"
                  }`}
                >
                  {title}
                </span>
              </div>

              <ArrowUpRight
                className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                  isActive
                    ? "text-white rotate-45 scale-110"
                    : "text-white/50 group-hover:text-white"
                }`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function InteractiveInterests({ items }: { items: string[] }) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
      {items.map((interest) => {
        const isSelected = selected === interest;
        return (
          <motion.button
            key={interest}
            type="button"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            onClick={() => {
              playClickSound();
              setSelected(isSelected ? null : interest);
            }}
            className={`px-5 py-2.5 rounded-full border text-xs sm:text-sm font-mono tracking-wide transition-colors duration-200 cursor-pointer select-none ${
              isSelected
                ? "border-white bg-white text-[#f2140c] font-semibold"
                : "border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#f2140c]"
            }`}
          >
            <RandomLetterSwap label={interest} />
          </motion.button>
        );
      })}
    </div>
  );
}
