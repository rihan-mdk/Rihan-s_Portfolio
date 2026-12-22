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

  const { scrollYProgress: workProgress } = useScroll({
    target: workRef,
    offset: ["start 0.85", "start 0.25"],
  });

  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutRef,
    offset: ["start 0.8", "start 0.2"],
  });

  const { scrollYProgress: inquireProgress } = useScroll({
    target: inquireRef,
    offset: ["start 0.85", "start 0.3"],
  });

  const chapterBg = useTransform(
    [workProgress, aboutProgress, inquireProgress],
    ([w, a, i]) => {
      const palette = isDark
        ? ["#181310", "#241D1A", "#F1F0E5", "#181310"]
        : ["#F8F7F2", "#EDE4D8", "#231C18", "#F8F7F2"];

      if (prefersReducedMotion) return palette[0];

      const step1 = lerpHex(palette[0], palette[1], w as number);
      const step2 = lerpHex(step1, palette[2], a as number);
      return lerpHex(step2, palette[3], i as number);
    }
  );

  return (
    <div className="w-full bg-transparent text-[#56453F] dark:text-[#F1F0E5]">
      {/* Scroll-driven chapter background (Arboresens-inspired editorial shifts) */}
      <motion.div
        aria-hidden="true"
        style={{ backgroundColor: chapterBg }}
        className="fixed inset-0 -z-10 pointer-events-none select-none"
      />

      {/* =========================================================================
          01. HERO SECTION (Kinetic Metallic Redesign)
      ========================================================================= */}
      <KineticHero />

      {/* =========================================================================
          TOOLS MARQUEE (Infinite Left-Scrolling Strip)
      ========================================================================= */}
      <ToolsMarquee />

      {/* =========================================================================
          02. SELECTED PROJECTS SPOTLIGHT (Editorial Ledger Rows from Stitch)
      ========================================================================= */}
      <section ref={workRef} className="w-full py-24 sm:py-32" id="work">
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
      </section>

      {/* =========================================================================
          03. SPLIT EDITORIAL ABOUT SECTION (GSAP ScrollTrigger Pin + Letter Reveal)
      ========================================================================= */}
      <AboutScrollSection sectionRef={aboutRef} />

      {/* =========================================================================
          04. EDITORIAL CALL TO ACTION & INQUIRE / FOOTER LEDGER
      ========================================================================= */}
      <section ref={inquireRef} className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-28 pb-16 sm:pb-20" id="inquire">
        <RevealElement>
          <div className="w-full flex flex-col gap-12 sm:gap-16">
            {/* 1. Lets talk... text (link to /contact / inquire) */}
            <ScrollStatementReveal className="w-full text-center py-6">
              <Link
                href="/inquire"
                onClick={playClickSound}
                className="group inline-block text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light uppercase tracking-editorial text-[#56453F] dark:text-[#F1F0E5] leading-[1.08] hover:text-[#A37764] dark:hover:text-[#C39E88] transition-colors"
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
                className="text-[#8A655A] dark:text-[#c5aa9b] hover:text-[#56453F] dark:hover:text-[#C39E88] transition-colors select-none"
              >
                <RandomLetterSwap label="LinkedIn" />
              </a>
              <a
                href="https://github.com/rihan-mdk"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#8A655A] dark:text-[#c5aa9b] hover:text-[#56453F] dark:hover:text-[#C39E88] transition-colors select-none"
              >
                <RandomLetterSwap label="GitHub" />
              </a>
              <a
                href="https://www.instagram.com/innix.exe?obrf=Y2JrcDBpaXZ2dWJu&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#8A655A] dark:text-[#c5aa9b] hover:text-[#56453F] dark:hover:text-[#C39E88] transition-colors select-none"
              >
                <RandomLetterSwap label="Instagram" />
              </a>
              <a
                href="mailto:rihanatwork26@gmail.com"
                onClick={playClickSound}
                className="text-[#8A655A] dark:text-[#c5aa9b] hover:text-[#56453F] dark:hover:text-[#C39E88] transition-colors select-none"
              >
                <RandomLetterSwap label="Email" />
              </a>
            </div>

            {/* 3. Bottom Ledger Info Bar (Matching reference image) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pt-12 border-t border-[#BAAB92]/60 dark:border-[#56453F]/60 text-[11px] font-mono uppercase tracking-widest text-[#8A655A] dark:text-[#c5aa9b]/70">
              {/* Left: all rights reserved "Rihan@2026" */}
              <div className="flex flex-col gap-1">
                <span className="text-[#56453F] dark:text-[#F1F0E5] font-medium">RIHAN@2026</span>
                <span>ALL RIGHTS RESERVED</span>
              </div>

              {/* Center: say hello "rihanatwork26@gmail.com" */}
              <div className="flex flex-col gap-1 md:text-center">
                <span>SAY HELLO</span>
                <a
                  href="mailto:rihanatwork26@gmail.com"
                  onClick={playClickSound}
                  className="text-[#56453F] dark:text-[#F1F0E5] hover:text-[#A37764] dark:hover:text-[#C39E88] transition-colors font-mono tracking-wider lowercase"
                >
                  rihanatwork26@gmail.com
                </a>
              </div>

              {/* Right: site by "Muhammed Rihan MR" */}
              <div className="flex flex-col gap-1 md:text-right">
                <span>SITE BY</span>
                <span className="text-[#56453F] dark:text-[#F1F0E5] font-medium">Muhammed Rihan MR</span>
              </div>
            </div>
          </div>
        </RevealElement>
      </section>
    </div>
  );
}
