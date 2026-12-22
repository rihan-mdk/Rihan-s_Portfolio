"use client";

import { FC, ReactNode, useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";

import { cn } from "@/lib/utils";

interface TextRevealByWordProps {
  text: string;
  className?: string;
  progress?: MotionValue<number>;
}

const TextRevealByWord: FC<TextRevealByWordProps> = ({
  text,
  className,
  progress: externalProgress,
}) => {
  const targetRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: internalProgress } = useScroll({
    target: targetRef,
    offset: ["start 0.75", "end 0.35"],
  });

  const activeProgress = externalProgress ?? internalProgress;
  const words = text.split(" ");

  return (
    <div ref={targetRef} className={cn("relative z-0", className)}>
      <p className="flex flex-wrap text-2xl sm:text-3xl md:text-4xl font-light text-[#56453F]/20 dark:text-[#F1F0E5]/20 leading-relaxed tracking-editorial">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={i} progress={activeProgress} range={[start, end]}>
              {word}
            </Word>
          );
        })}
      </p>
    </div>
  );
};

interface WordProps {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}

const Word: FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative mr-[0.28em] mb-[0.12em] inline-block">
      <span className="opacity-25 text-[#56453F] dark:text-[#F1F0E5]">{children}</span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 text-[#56453F] dark:text-[#F1F0E5]"
      >
        {children}
      </motion.span>
    </span>
  );
};

export { TextRevealByWord };
