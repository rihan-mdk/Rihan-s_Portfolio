"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { NextjsShopButton } from "@/components/ui/nextjsshop-button";
import { TextRoll } from "@/components/ui/text-roll";

const TARGET_WORD = "PORTFOLIO";
const SCRAMBLE_SET = ["H", "A", "S", "P", "O", "R", "I", "B", "U", "L"];

const loopingLines = [
  "FROM THOUGHT TO THING.",
  "INTELLIGENCE, BUILT",
  "INTELLIGENCE, IN MOTION.",
  "IMAGINE. THEN BUILD.",
];

export function KineticHero() {
  const [phase, setPhase] = useState<"waiting" | "dot" | "morph" | "settled">("waiting");
  const [letters, setLetters] = useState<string[]>(TARGET_WORD.split(""));
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  // Sync start with GreetingPreloader curtain lift, or start immediately on client nav
  useEffect(() => {
    const hasPreloader = Boolean(
      document.querySelector('[data-preloader-overlay="true"]')
    );

    const startSequence = () => {
      setPhase("dot");
    };

    if (!hasPreloader) {
      const t = setTimeout(startSequence, 80);
      return () => clearTimeout(t);
    }

    const onPreloaderComplete = () => {
      // Trigger right as curtain sweeps up to reveal hero
      setTimeout(startSequence, 320);
    };

    window.addEventListener("preloader:complete", onPreloaderComplete, {
      once: true,
    });

    // Safety fallback in case preloader already finished
    const fallback = setTimeout(startSequence, 3000);

    return () => {
      window.removeEventListener("preloader:complete", onPreloaderComplete);
      clearTimeout(fallback);
    };
  }, []);

  // Dot -> Kinetic Morph -> Settled sequence
  useEffect(() => {
    if (phase === "dot") {
      const t = setTimeout(() => setPhase("morph"), 520);
      return () => clearTimeout(t);
    }

    if (phase === "morph") {
      let step = 0;
      const totalSteps = 10;

      const interval = setInterval(() => {
        step++;
        setLetters(
          TARGET_WORD.split("").map((targetChar, idx) => {
            const settleThreshold = Math.floor((idx / TARGET_WORD.length) * (totalSteps - 2)) + 2;
            if (step >= settleThreshold) return targetChar;
            return SCRAMBLE_SET[(step + idx * 3) % SCRAMBLE_SET.length];
          })
        );

        if (step >= totalSteps) {
          clearInterval(interval);
          setLetters(TARGET_WORD.split(""));
          setPhase("settled");
        }
      }, 65);

      return () => clearInterval(interval);
    }
  }, [phase]);

  // Rotating editorial tagline
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentLineIndex((prev) => (prev + 1) % loopingLines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const showWordmark = phase === "morph" || phase === "settled";
  const showDetails = phase === "settled";

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-screen flex flex-col items-center justify-center px-6 sm:px-8 md:px-12 max-w-7xl mx-auto overflow-hidden select-none"
    >
      <div className="relative z-10 w-full flex flex-col items-center justify-center text-center">
        {/* Stage 1: Glowing Bouncing Dot */}
        <AnimatePresence>
          {phase === "dot" && (
            <motion.div
              key="hero-dot"
              initial={{ scale: 0, y: -28, opacity: 0 }}
              animate={{
                scale: [0, 1.25, 0.92, 1],
                y: [-28, 6, -4, 0],
                opacity: 1,
              }}
              exit={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white shadow-[0_0_28px_rgba(255,255,255,0.8)]"
            />
          )}
        </AnimatePresence>

        {/* Stage 2: Kinetic Metallic Wordmark */}
        {showWordmark && (
          <div className="relative flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center font-sans font-bold uppercase tracking-[-0.04em] text-5xl sm:text-7xl md:text-8xl lg:text-[7.75rem] leading-none"
              aria-label="Portfolio — Mohammad Rihan MR"
            >
              {letters.map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={{
                    opacity: 0,
                    y: idx % 2 === 0 ? -36 : 36,
                    rotate: idx % 2 === 0 ? -16 : 16,
                    scale: 0.72,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    scale: 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 18,
                    delay: idx * 0.035,
                  }}
                  className="inline-block bg-gradient-to-b from-white via-[#E5E7EB] to-[#6B7280] bg-clip-text text-transparent drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 16,
                  delay: 0.36,
                }}
                className="inline-block w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-white ml-1.5 sm:ml-2 self-end mb-2 sm:mb-3.5 shadow-[0_0_16px_rgba(255,255,255,0.65)]"
                aria-hidden="true"
              />
            </motion.h1>

            {/* Stage 3: Clean Identity, Rotating Tagline & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={showDetails ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-7 flex flex-col items-center gap-3 sm:gap-4 max-w-2xl"
            >
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#F4F4F4]/80">
                <span className="text-white font-medium">Hi, I&apos;m Rihan.</span>
                <span className="text-[#F4F4F4]/30">•</span>
                <span>AI &amp; ML Student · Web Developer</span>
              </div>

              <div className="min-h-[1.5em] flex items-center justify-center overflow-hidden">
                <span className="text-base sm:text-lg md:text-xl font-normal tracking-widest text-[#F4F4F4]/70 uppercase leading-none font-mono">
                  <TextRoll
                    key={currentLineIndex}
                    duration={0.4}
                    getEnterDelay={(i) => i * 0.03}
                    getExitDelay={(i) => i * 0.03 + 0.1}
                  >
                    {loopingLines[currentLineIndex]}
                  </TextRoll>
                </span>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-[#F4F4F4]/60 font-light leading-relaxed max-w-xl tracking-wide">
                Exploring ideas through technology, designing meaningful experiences, and building things that make a difference.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mt-5">
                <NextjsShopButton
                  href="/work"
                  variant="primary"
                  className="px-7 py-3.5 font-mono text-xs uppercase tracking-widest font-medium"
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Explore My Projects
                </NextjsShopButton>
                <NextjsShopButton
                  href="/contact"
                  variant="secondary"
                  className="px-7 py-3.5 font-mono text-xs uppercase tracking-widest font-medium"
                  icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                >
                  Contact
                </NextjsShopButton>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
