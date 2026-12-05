"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { NextjsShopButton } from "@/components/ui/nextjsshop-button";
import { TextRoll } from "@/components/ui/text-roll";

type HeroPhase =
  | "waiting"
  | "dot"
  | "ri-left"
  | "rihan-right"
  | "rihan-settled"
  | "morph"
  | "settled";

const TARGET_PORTFOLIO = "PORTFOLIO";
const SCRAMBLE_GLYPHS = ["R", "I", "H", "A", "N", "P", "O", "T", "F", "L"];

const loopingLines = [
  "FROM THOUGHT TO THING.",
  "INTELLIGENCE, BUILT",
  "INTELLIGENCE, IN MOTION.",
  "IMAGINE. THEN BUILD.",
];

const metallicTextClass =
  "inline-block bg-gradient-to-b from-white via-[#E5E7EB] to-[#6B7280] bg-clip-text text-transparent drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]";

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
  // dot -> ri-left (I drops & leans left as R appears)
  //     -> rihan-right (I leans right & HAN appear)
  //     -> rihan-settled (RIHAN stands cleanly upright)
  //     -> morph (RIHAN swaps into PORTFOLIO)
  //     -> settled (headings, tagline, and CTAs reveal)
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

  const showRihan =
    phase === "ri-left" ||
    phase === "rihan-right" ||
    phase === "rihan-settled";
  const showPortfolio = phase === "morph" || phase === "settled";
  const showDetails = phase === "settled";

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
      className="relative w-full h-screen min-h-screen flex flex-col items-center justify-center px-6 sm:px-8 md:px-12 overflow-hidden select-none"
    >
      {/* Pure Dark Stage Veil during intro, fading smoothly once PORTFOLIO settles */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: showDetails ? 0 : 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 bg-[#070709] z-0"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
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
              className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white shadow-[0_0_28px_rgba(255,255,255,0.85)]"
            />
          )}
        </AnimatePresence>

        {/* STAGE 2: RIHAN Kinetic Sequence (I tilts left + R -> I tilts right + HAN -> Settled) */}
        <AnimatePresence mode="wait">
          {showRihan && (
            <motion.div
              key="rihan-wordmark"
              exit={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
              transition={{ duration: 0.25, ease: "easeIn" }}
              className="flex items-center justify-center font-sans font-bold uppercase tracking-[-0.04em] text-6xl sm:text-8xl md:text-9xl lg:text-[8.25rem] leading-none"
            >
              {/* R */}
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

              {/* I — tilts slightly left first, then slightly right, then upright */}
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

              {/* H A N — appear when I leans slightly right */}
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

        {/* STAGE 3: Morph into PORTFOLIO + Reveal Headings & CTAs */}
        {showPortfolio && (
          <div className="relative flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center font-sans font-bold uppercase tracking-[-0.04em] text-5xl sm:text-7xl md:text-8xl lg:text-[7.75rem] leading-none"
              aria-label="Portfolio — Mohammad Rihan MR"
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
                className="inline-block w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-white ml-1.5 sm:ml-2 self-end mb-2 sm:mb-3.5 shadow-[0_0_16px_rgba(255,255,255,0.65)]"
                aria-hidden="true"
              />
            </motion.h1>

            {/* STAGE 4: Subtitle, Tagline & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={showDetails ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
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
