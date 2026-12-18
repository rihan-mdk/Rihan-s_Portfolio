"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { NextjsShopButton } from "@/components/ui/nextjsshop-button";
import { TextRoll } from "@/components/ui/text-roll";
import { InteractiveRobot } from "@/components/ui/robot-hero";

type HeroPhase =
  | "waiting"
  | "dot"
  | "ri-left"
  | "rihan-right"
  | "rihan-settled"
  | "morph"
  | "portfolio-hold"
  | "hero";

const TARGET_PORTFOLIO = "PORTFOLIO";
const SCRAMBLE_GLYPHS = ["R", "I", "H", "A", "N", "P", "O", "T", "F", "L"];

const loopingLines = [
  "FROM THOUGHT TO THING.",
  "INTELLIGENCE, BUILT",
  "INTELLIGENCE, IN MOTION.",
  "IMAGINE. THEN BUILD.",
];

const metallicTextClass =
  "inline-block bg-gradient-to-b from-[#56453F] via-[#8A655A] to-[#A37764] bg-clip-text text-transparent drop-shadow-[0_6px_18px_rgba(86,69,63,0.18)]";

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function KineticHero() {
  const [phase, setPhase] = useState<HeroPhase>("waiting");
  const [portfolioLetters, setPortfolioLetters] = useState<string[]>(
    TARGET_PORTFOLIO.split("")
  );
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  // Sync start with GreetingPreloader curtain lift, or start immediately on client nav
  useEffect(() => {
    const hasPreloader = Boolean(
      document.querySelector('[data-preloader-overlay="true"]')
    );

    const startSequence = () => {
      setPhase((prev) => (prev === "waiting" ? "dot" : prev));
    };

    if (!hasPreloader) {
      const t = setTimeout(startSequence, 100);
      return () => clearTimeout(t);
    }

    const onPreloaderComplete = () => {
      setTimeout(startSequence, 350);
    };

    window.addEventListener("preloader:complete", onPreloaderComplete, {
      once: true,
    });

    const fallback = setTimeout(startSequence, 3000);

    return () => {
      window.removeEventListener("preloader:complete", onPreloaderComplete);
      clearTimeout(fallback);
    };
  }, []);

  // Choreography timeline:
  // dot -> ri-left -> rihan-right -> rihan-settled -> morph -> portfolio-hold -> hero
  useEffect(() => {
    if (phase === "dot") {
      const t = setTimeout(() => setPhase("ri-left"), 550);
      return () => clearTimeout(t);
    }
    if (phase === "ri-left") {
      const t = setTimeout(() => setPhase("rihan-right"), 520);
      return () => clearTimeout(t);
    }
    if (phase === "rihan-right") {
      const t = setTimeout(() => setPhase("rihan-settled"), 620);
      return () => clearTimeout(t);
    }
    if (phase === "rihan-settled") {
      const t = setTimeout(() => setPhase("morph"), 480);
      return () => clearTimeout(t);
    }
    if (phase === "morph") {
      let step = 0;
      const totalSteps = 10;

      const interval = setInterval(() => {
        step++;
        setPortfolioLetters(
          TARGET_PORTFOLIO.split("").map((targetChar, idx) => {
            const settleAt =
              Math.floor((idx / TARGET_PORTFOLIO.length) * (totalSteps - 2)) + 2;
            if (step >= settleAt) return targetChar;
            return SCRAMBLE_GLYPHS[(step + idx * 3) % SCRAMBLE_GLYPHS.length];
          })
        );

        if (step >= totalSteps) {
          clearInterval(interval);
          setPortfolioLetters(TARGET_PORTFOLIO.split(""));
          setPhase("portfolio-hold");
        }
      }, 65);

      return () => clearInterval(interval);
    }
    if (phase === "portfolio-hold") {
      const t = setTimeout(() => setPhase("hero"), 750);
      return () => clearTimeout(t);
    }
  }, [phase]);

  // Rotating editorial tagline
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentLineIndex((prev) => (prev + 1) % loopingLines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const showRihan =
    phase === "ri-left" ||
    phase === "rihan-right" ||
    phase === "rihan-settled";
  const showPortfolio = phase === "morph" || phase === "portfolio-hold";
  const showHero = phase === "hero";

  // Dynamic tilt & horizontal nudge for letter "I" in RIHAN
  const iAnimate =
    phase === "ri-left"
      ? { opacity: 1, y: 0, x: -6, rotate: -14, scale: 1 }
      : phase === "rihan-right"
      ? { opacity: 1, y: 0, x: 5, rotate: 11, scale: 1 }
      : { opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Bright Warm Cream Stage Veil during intro, fading smoothly once main hero reveals */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: showHero ? 0 : 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 bg-[#F1F0E5] z-0"
      />

      {/* =====================================================================
          INTRO ANIMATION STAGE (Centered Kinetic Sequence)
      ===================================================================== */}
      <AnimatePresence mode="wait">
        {!showHero && (
          <motion.div
            key="intro-stage"
            exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 flex flex-col items-center justify-center text-center select-none"
          >
            {/* STAGE 1: Glowing White Dot Dropping Into Center */}
            <AnimatePresence>
              {phase === "dot" && (
                <motion.div
                  key="hero-dot"
                  initial={{ scale: 0.4, y: -140, opacity: 0 }}
                  animate={{
                    scale: [0.4, 1.15, 0.92, 1],
                    y: [-140, 10, -6, 0],
                    opacity: 1,
                  }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#A37764] shadow-[0_0_24px_rgba(163,119,100,0.55)]"
                />
              )}
            </AnimatePresence>

            {/* STAGE 2: RIHAN Kinetic Sequence */}
            <AnimatePresence mode="wait">
              {showRihan && (
                <motion.div
                  key="rihan-wordmark"
                  exit={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
                  transition={{ duration: 0.25, ease: "easeIn" }}
                  className="flex items-center justify-center font-sans font-bold uppercase tracking-[-0.04em] text-6xl sm:text-8xl md:text-9xl lg:text-[8.25rem] leading-none"
                >
                  <motion.span
                    initial={{ opacity: 0, x: -24, rotate: -10 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 20,
                      delay: 0.08,
                    }}
                    className={metallicTextClass}
                  >
                    R
                  </motion.span>

                  <motion.span
                    initial={{ opacity: 0, y: -26, x: -6, rotate: -14, scale: 0.85 }}
                    animate={iAnimate}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 16,
                    }}
                    className={`${metallicTextClass} origin-bottom mx-[0.02em]`}
                  >
                    I
                  </motion.span>

                  {(phase === "rihan-right" || phase === "rihan-settled") &&
                    ["H", "A", "N"].map((char, idx) => (
                      <motion.span
                        key={char}
                        initial={{ opacity: 0, y: 24, rotate: 8, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 250,
                          damping: 19,
                          delay: idx * 0.06,
                        }}
                        className={metallicTextClass}
                      >
                        {char}
                      </motion.span>
                    ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* STAGE 3: Morph into PORTFOLIO. */}
            {showPortfolio && (
              <motion.div
                key="portfolio-wordmark"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center font-sans font-bold uppercase tracking-[-0.04em] text-5xl sm:text-7xl md:text-8xl lg:text-[7.75rem] leading-none"
                aria-hidden="true"
              >
                {portfolioLetters.map((char, idx) => (
                  <motion.span
                    key={idx}
                    initial={{
                      opacity: 0,
                      y: idx % 2 === 0 ? -28 : 28,
                      rotate: idx % 2 === 0 ? -12 : 12,
                      scale: 0.78,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotate: 0,
                      scale: 1,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 19,
                      delay: idx * 0.03,
                    }}
                    className={metallicTextClass}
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
                    delay: 0.35,
                  }}
                  className="inline-block w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-[#A37764] ml-1.5 sm:ml-2 self-end mb-2 sm:mb-3.5 shadow-[0_0_16px_rgba(163,119,100,0.5)]"
                />
              </motion.div>
            )}
          </motion.div>
        )}

        {/* =====================================================================
            MAIN EDITORIAL HERO + INTERACTIVE ROBOT ON RIGHT
        ===================================================================== */}
        {showHero && (
          <motion.div
            key="editorial-hero"
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 my-auto py-12"
          >
            {/* Left Column: Editorial Hero Content */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="max-w-5xl flex flex-col gap-3 sm:gap-4">
                <motion.h1
                  variants={heroItemVariants}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-7xl font-light tracking-tight text-[#56453F] leading-[1.08] select-none"
                >
                  Hi, I&apos;m Rihan.
                </motion.h1>

                <motion.p
                  variants={heroItemVariants}
                  className="text-xs sm:text-sm md:text-base font-mono tracking-[0.22em] text-[#A37764] uppercase font-medium"
                >
                  AI &amp; ML STUDENT  • WEB DEVELOPER
                </motion.p>

                <div className="mt-4 min-h-[1.4em] flex items-center overflow-hidden">
                  <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal tracking-wide text-[#56453F]/85 uppercase leading-none font-mono">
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

                <motion.p
                  variants={heroItemVariants}
                  className="text-sm sm:text-base md:text-lg text-[#8A655A] font-light leading-relaxed max-w-2xl mt-2 tracking-wide"
                >
                  Exploring ideas through technology, designing meaningful experiences, and building things that make a difference.
                </motion.p>
              </div>

              {/* CTAs */}
              <motion.div
                variants={heroItemVariants}
                className="flex flex-wrap items-center gap-4 sm:gap-6 mt-10"
              >
                <NextjsShopButton
                  href="/work"
                  variant="primary"
                  className="px-8 py-4 font-mono text-xs uppercase tracking-widest font-medium"
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Explore My Projects
                </NextjsShopButton>
                <NextjsShopButton
                  href="/contact"
                  variant="secondary"
                  className="px-8 py-4 font-mono text-xs uppercase tracking-widest font-medium"
                  icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                >
                  Contact
                </NextjsShopButton>
              </motion.div>
            </div>

            {/* Right Column: Interactive 3D Robot */}
            <motion.div
              variants={heroItemVariants}
              className="lg:col-span-5 h-[320px] sm:h-[400px] lg:h-[500px] w-full flex items-center justify-center"
            >
              <InteractiveRobot />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
