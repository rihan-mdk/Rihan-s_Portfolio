"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

interface ScrollHeadingProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Adds a subtle scroll-scrubbed vertical parallax and opacity settle
 * to major section headings, inspired by editorial agency choreography.
 */
export function ScrollHeading({
  children,
  className = "",
}: ScrollHeadingProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [28, 0, -18]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.85, 1], [0.25, 1, 1, 0.6]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface StaggerScrollItemProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
}

/**
 * Staggered viewport entrance for cards and editorial blocks without
 * interfering with child transform springs.
 */
export function StaggerScrollItem({
  children,
  index = 0,
  className = "",
}: StaggerScrollItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.8,
        delay: Math.min(index * 0.12, 0.36),
        ease: [0.16, 1, 0.3, 1] as const,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollStatementRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Scroll-scrubbed scale and focus settle for large closing editorial statements.
 */
export function ScrollStatementReveal({
  children,
  className = "",
}: ScrollStatementRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.15, 0.7, 1]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ scale, y, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
