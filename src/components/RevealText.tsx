"use client";

import { motion, useReducedMotion } from "framer-motion";
import React from "react";

interface RevealTextProps {
  lines: string[];
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  trigger?: "mount" | "inView";
}

export function RevealText({
  lines,
  className = "",
  delay = 0,
  as: Component = "h1",
  trigger = "mount",
}: RevealTextProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: prefersReducedMotion ? 0 : delay,
      },
    },
  };

  const lineVariants = {
    hidden: prefersReducedMotion
      ? { y: 0, opacity: 1 }
      : {
          y: "105%",
          opacity: 0,
        },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.85,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const triggerProps =
    trigger === "inView"
      ? {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, amount: 0.25 },
        }
      : {
          initial: "hidden" as const,
          animate: "visible" as const,
        };

  return (
    <Component className={className}>
      <motion.span className="block" variants={containerVariants} {...triggerProps}>
        {lines.map((line, idx) => (
          <span key={idx} className="block overflow-hidden py-[0.05em]">
            <motion.span
              variants={lineVariants}
              className="block will-change-transform"
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Component>
  );
}
