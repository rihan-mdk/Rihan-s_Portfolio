"use client";

import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";

type CharacterProps = {
  char: string;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
  className?: string;
};

const CharacterV1 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
  className,
}: CharacterProps) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0, 0.75], [distanceFromCenter * 36, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.75], [distanceFromCenter * 40, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0.25, 1]);

  return (
    <motion.span
      className={cn("inline-block text-white", isSpace && "w-3 sm:w-4", className)}
      style={{ x, rotateX, opacity }}
    >
      {char}
    </motion.span>
  );
};

const SkillBadgeScroll = ({
  label,
  index,
  centerIndex,
  scrollYProgress,
}: {
  label: string;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
}) => {
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0.05, 0.85], [distanceFromCenter * 55, 0]);
  const scale = useTransform(scrollYProgress, [0.05, 0.85], [0.75, 1]);
  const y = useTransform(scrollYProgress, [0.05, 0.85], [Math.abs(distanceFromCenter) * 35 + 24, 0]);
  const opacity = useTransform(scrollYProgress, [0.05, 0.65], [0, 1]);

  return (
    <motion.div
      style={{ x, scale, y, opacity, transformOrigin: "center" }}
      className="px-5 py-2.5 rounded-full border border-white/30 bg-[#141414]/85 text-white font-mono text-xs sm:text-sm uppercase tracking-wider shadow-lg will-change-transform"
    >
      {label}
    </motion.div>
  );
};

const Bracket = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 27 78"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"
      />
    </svg>
  );
};

export interface SkillScrollSectionProps {
  index: number;
  title: string;
  subtitle: string;
  items: string[];
}

export function SkillScrollSection({
  index,
  title,
  subtitle,
  items,
}: SkillScrollSectionProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "center 0.45"],
  });

  const characters = title.split("");
  const centerIndex = Math.floor(characters.length / 2);
  const itemCenterIndex = (items.length - 1) / 2;

  return (
    <div
      ref={targetRef}
      className="relative w-full py-20 sm:py-28 border-t border-white/20 flex flex-col items-center justify-center gap-8 sm:gap-10 overflow-hidden"
    >
      <span className="text-xs font-mono uppercase tracking-[0.25em] text-white/65">
        0{index + 1} / {subtitle}
      </span>

      {/* Converging Character Scroll Reveal */}
      {prefersReducedMotion ? (
        <h2 className="text-center text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white">
          {title}
        </h2>
      ) : (
        <h2
          aria-label={title}
          className="w-full max-w-5xl text-center text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white"
          style={{ perspective: "500px" }}
        >
          {characters.map((char, i) => (
            <CharacterV1
              key={i}
              char={char}
              index={i}
              centerIndex={centerIndex}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </h2>
      )}

      {/* Bracketed Items Converging on Scroll */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 text-white">
        <Bracket className="h-10 sm:h-12 text-white/80 shrink-0" />
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {items.map((item, i) =>
            prefersReducedMotion ? (
              <div
                key={item}
                className="px-5 py-2.5 rounded-full border border-white/30 bg-[#141414]/85 text-white font-mono text-xs sm:text-sm uppercase tracking-wider"
              >
                {item}
              </div>
            ) : (
              <SkillBadgeScroll
                key={item}
                label={item}
                index={i}
                centerIndex={itemCenterIndex}
                scrollYProgress={scrollYProgress}
              />
            )
          )}
        </div>
        <Bracket className="h-10 sm:h-12 scale-x-[-1] text-white/80 shrink-0" />
      </div>
    </div>
  );
}

export { CharacterV1, Bracket };
