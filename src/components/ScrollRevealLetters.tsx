"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface ScrollRevealLettersProps {
  text: string;
  className?: string;
  progress?: MotionValue<number>;
}

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function Char({ char, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char}
    </motion.span>
  );
}

export function ScrollRevealLetters({
  text,
  className = "",
  progress: externalProgress,
}: ScrollRevealLettersProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);

  const { scrollYProgress: internalProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const activeProgress = externalProgress ?? internalProgress;

  const words = text.split(" ");
  const totalChars = text.replace(/ /g, "").length;
  let charIndex = 0;

  return (
    <h2 ref={containerRef} className={className}>
      {words.map((word, wIdx) => {
        const letters = word.split("");
        return (
          <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
            {letters.map((char, cIdx) => {
              // Complete all letters between 5% and 92% of the scroll progress
              const start = 0.05 + (charIndex / totalChars) * 0.87;
              const end = 0.05 + ((charIndex + 1) / totalChars) * 0.87;
              charIndex++;

              return (
                <Char
                  key={`${wIdx}-${cIdx}`}
                  char={char}
                  progress={activeProgress}
                  range={[start, end]}
                />
              );
            })}
          </span>
        );
      })}
    </h2>
  );
}
