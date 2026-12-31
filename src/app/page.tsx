"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/data/projects";
import { RevealElement } from "@/components/RevealElement";
import { RevealText } from "@/components/RevealText";
import {
  ScrollHeading,
  ScrollStatementReveal,
  StaggerScrollItem,
} from "@/components/ScrollTextMotion";
import { RandomLetterSwap } from "@/components/ui/random-letter-swap";
import { ToolsMarquee } from "@/components/ToolsMarquee";
import { AboutScrollSection } from "@/components/AboutScrollSection";
import { KineticHero } from "@/components/KineticHero";
import { ProjectMorphCard } from "@/components/ProjectMorphCard";
import { playClickSound } from "@/lib/sound";

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function lerpHex(hexA: string, hexB: string, t: number): string {
  const ratio = clamp01(t);
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r1 = (a >> 16) & 255;
  const g1 = (a >> 8) & 255;
  const b1 = a & 255;
  const r2 = (b >> 16) & 255;
  const g2 = (b >> 8) & 255;
  const b2 = b & 255;
  const r = Math.round(r1 + (r2 - r1) * ratio);
  const g = Math.round(g1 + (g2 - g1) * ratio);
  const bl = Math.round(b1 + (b2 - b1) * ratio);
  return `rgb(${r}, ${g}, ${bl})`;
}

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);
  const workRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const inquireRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  // Scroll progresses for Home section transitions
  const { scrollYProgress: workEnterProgress } = useScroll({
    target: workRef,
    offset: ["start 0.96", "start 0.3"],
  });

  const { scrollYProgress: aboutEnterProgress } = useScroll({
    target: aboutRef,
    offset: ["start 0.92", "start 0.25"],
  });

  const { scrollYProgress: inquireProgress } = useScroll({
    target: inquireRef,
    offset: ["start 0.95", "start 0.35"],
  });

  // 1. Hero -> Projects: Hero moves up & dims; Projects opens from small box (Clip Reveal)
  const heroExitY = useTransform(workEnterProgress, [0, 1], [0, -56]);
  const heroExitOpacity = useTransform(workEnterProgress, [0, 1], [1, 0.25]);

  const workClipPath = useTransform(workEnterProgress, (p) => {
    if (prefersReducedMotion) return "inset(0% 0% 0% 0% round 0px)";
    const insetY = (1 - p) * 18;
    const insetX = (1 - p) * 20;
    const radius = (1 - p) * 24;
    return `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% ${insetY.toFixed(2)}% ${insetX.toFixed(2)}% round ${radius.toFixed(1)}px)`;
  });
  const workScale = useTransform(workEnterProgress, [0, 1], [0.95, 1]);

  // 2. Projects -> About Me: Projects fades out, soft dark gradient sweeps across, About fades in (Fade & Sweep)
  const workExitOpacity = useTransform(aboutEnterProgress, [0, 0.7], [1, 0.15]);
  const workCombinedOpacity = useTransform(
    [workEnterProgress, workExitOpacity],
    ([enter, exit]) => {
      if (prefersReducedMotion) return 1;
      const enterAlpha = Math.min(1, 0.3 + (enter as number) * 0.7);
      return Math.min(enterAlpha, exit as number);
    }
  );

  const sweepY = useTransform(aboutEnterProgress, [0, 1], ["100%", "-105%"]);
  const sweepOpacity = useTransform(
    aboutEnterProgress,
    [0, 0.2, 0.75, 1],
    [0, 0.92, 0.85, 0]
  );
  const aboutFadeOpacity = useTransform(
    aboutEnterProgress,
    [0.15, 0.85],
    [0, 1]
  );

  // 3. About Me -> Have Something in Mind? Let's Talk: Clip Reveal + Background Invert
  const inquireClipPath = useTransform(inquireProgress, (p) => {
    if (prefersReducedMotion) return "inset(0% 0% 0% 0% round 0px)";
    const insetY = (1 - p) * 24;
    const insetX = (1 - p) * 24;
    const radius = (1 - p) * 24;
    return `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% ${insetY.toFixed(2)}% ${insetX.toFixed(2)}% round ${radius.toFixed(1)}px)`;
  });
  const inquireScale = useTransform(inquireProgress, [0, 1], [0.94, 1]);

  const chapterBg = useTransform(inquireProgress, (progress) => {
    const baseBg = isDark ? "#2d2521" : "#F1F0E5";
    const connectBg = isDark ? "#F1F0E5" : "#2d2521";

    if (prefersReducedMotion) return baseBg;
    return lerpHex(baseBg, connectBg, progress);
  });

  return (
    <div className="w-full bg-transparent text-[#56453F] dark:text-[#F1F0E5]">
      {/* Scroll-driven chapter background: flips at Connect (#inquire) */}
      <motion.div
        aria-hidden="true"
        style={{ backgroundColor: chapterBg }}
        className="fixed inset-0 -z-10 pointer-events-none select-none"
      />

      {/* Soft dark gradient sweep overlay between Projects & About Me (Animation 2) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            y: sweepY,
            opacity: sweepOpacity,
            background:
              "linear-gradient(180deg, rgba(24,19,17,0) 0%, rgba(45,37,33,0.92) 25%, rgba(30,24,21,0.96) 75%, rgba(24,19,17,0) 100%)",
          }}
          className="fixed inset-0 z-30 pointer-events-none select-none"
        />
      )}

      {/* =========================================================================
          01. HERO SECTION (Kinetic Metallic Redesign)
      ========================================================================= */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: heroExitY, opacity: heroExitOpacity }
        }
        className="will-change-transform"
      >
        <KineticHero />

        {/* =========================================================================
            TOOLS MARQUEE (Infinite Left-Scrolling Strip)
        ========================================================================= */}
        <ToolsMarquee />
      </motion.div>

      {/* =========================================================================
          02. SELECTED PROJECTS SPOTLIGHT (Editorial Ledger Rows from Stitch)
      ========================================================================= */}
      <motion.section
        ref={workRef}
        style={
          prefersReducedMotion
            ? undefined
            : {
                clipPath: workClipPath,
                scale: workScale,
                opacity: workCombinedOpacity,
              }
        }
        className="w-full py-24 sm:py-32 will-change-transform"
        id="work"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
          {/* Section Header */}
          <div className="w-full pb-10 border-b border-[#BAAB92]/55 dark:border-[#56453F]/60 mb-12">
            <ScrollHeading>
              <RevealText
                lines={["PROJECTS"]}
                as="h2"
                trigger="inView"
                className="text-4xl sm:text-5xl md:text-6xl font-semibold text-[#56453F] dark:text-[#F1F0E5] uppercase tracking-editorial"
              />
            </ScrollHeading>
          </div>

          {/* Project Morph Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <StaggerScrollItem key={project.slug} index={index}>
                <ProjectMorphCard project={project} />
              </StaggerScrollItem>
            ))}
          </div>

          {/* View All Link */}
          <div className="w-full pt-12 flex justify-end">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A37764] dark:text-[#C39E88] hover:text-[#56453F] dark:hover:text-[#F1F0E5] transition-colors"
            >
              <span>View All Projects ({projects.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* =========================================================================
          03. SPLIT EDITORIAL ABOUT SECTION (GSAP ScrollTrigger Pin + Letter Reveal)
      ========================================================================= */}
      <AboutScrollSection
        sectionRef={aboutRef}
        contentOpacity={prefersReducedMotion ? undefined : aboutFadeOpacity}
      />

      {/* =========================================================================
          04. EDITORIAL CALL TO ACTION & INQUIRE / FOOTER LEDGER
      ========================================================================= */}
      <motion.section
        ref={inquireRef}
        style={
          prefersReducedMotion
            ? undefined
            : {
                clipPath: inquireClipPath,
                scale: inquireScale,
              }
        }
        className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-28 pb-16 sm:pb-20 text-[#F1F0E5] dark:text-[#56453F] will-change-transform"
        id="inquire"
      >
        <RevealElement>
          <div className="w-full flex flex-col gap-12 sm:gap-16">
            {/* 1. Lets talk... text (link to /contact / inquire) */}
            <ScrollStatementReveal className="w-full text-center py-6">
              <Link
                href="/inquire"
                onClick={playClickSound}
                className="group inline-block text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light uppercase tracking-editorial text-[#F1F0E5] dark:text-[#56453F] leading-[1.08] hover:text-[#C39E88] dark:hover:text-[#A37764] transition-colors"
              >
                <RevealText
                  lines={["HAVE SOMETHING IN MIND?", "LET'S TALK ↗"]}
                  as="div"
                  trigger="inView"
                />
              </Link>
            </ScrollStatementReveal>

            {/* 2. Centered Social Links with letter switching animation & click sound */}
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 font-mono text-xs sm:text-sm uppercase tracking-widest">
              <a
                href="https://www.linkedin.com/in/mohammad-rihan-m-r"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#c5aa9b] dark:text-[#8A655A] hover:text-[#C39E88] dark:hover:text-[#56453F] transition-colors select-none"
              >
                <RandomLetterSwap label="LinkedIn" />
              </a>
              <a
                href="https://github.com/rihan-mdk"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#c5aa9b] dark:text-[#8A655A] hover:text-[#C39E88] dark:hover:text-[#56453F] transition-colors select-none"
              >
                <RandomLetterSwap label="GitHub" />
              </a>
              <a
                href="https://www.instagram.com/innix.exe?obrf=Y2JrcDBpaXZ2dWJu&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#c5aa9b] dark:text-[#8A655A] hover:text-[#C39E88] dark:hover:text-[#56453F] transition-colors select-none"
              >
                <RandomLetterSwap label="Instagram" />
              </a>
              <a
                href="mailto:rihanatwork26@gmail.com"
                onClick={playClickSound}
                className="text-[#c5aa9b] dark:text-[#8A655A] hover:text-[#C39E88] dark:hover:text-[#56453F] transition-colors select-none"
              >
                <RandomLetterSwap label="Email" />
              </a>
            </div>

            {/* 3. Bottom Ledger Info Bar (Matching reference image) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pt-12 border-t border-[#56453F]/60 dark:border-[#BAAB92]/60 text-[11px] font-mono uppercase tracking-widest text-[#c5aa9b]/70 dark:text-[#8A655A]">
              {/* Left: all rights reserved "Rihan@2026" */}
              <div className="flex flex-col gap-1">
                <span className="text-[#F1F0E5] dark:text-[#56453F] font-medium">RIHAN@2026</span>
                <span>ALL RIGHTS RESERVED</span>
              </div>

              {/* Center: say hello "rihanatwork26@gmail.com" */}
              <div className="flex flex-col gap-1 md:text-center">
                <span>SAY HELLO</span>
                <a
                  href="mailto:rihanatwork26@gmail.com"
                  onClick={playClickSound}
                  className="text-[#F1F0E5] dark:text-[#56453F] hover:text-[#C39E88] dark:hover:text-[#A37764] transition-colors font-mono tracking-wider lowercase"
                >
                  rihanatwork26@gmail.com
                </a>
              </div>

              {/* Right: site by "Muhammed Rihan MR" */}
              <div className="flex flex-col gap-1 md:text-right">
                <span>SITE BY</span>
                <span className="text-[#F1F0E5] dark:text-[#56453F] font-medium">Muhammed Rihan MR</span>
              </div>
            </div>
          </div>
        </RevealElement>
      </motion.section>
    </div>
  );
}
