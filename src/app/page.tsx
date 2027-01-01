"use client";

import React, { useMemo, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/data/projects";
import { RevealText } from "@/components/RevealText";
import { ScrollStatementReveal } from "@/components/ScrollTextMotion";
import { RandomLetterSwap } from "@/components/ui/random-letter-swap";
import { ToolsMarquee } from "@/components/ToolsMarquee";
import { AboutScrollSection } from "@/components/AboutScrollSection";
import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero";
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
  const toolsRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const helixProjects: HelixProject[] = useMemo(() => {
    const withImages = projects
      .filter((p) => Boolean(p.image))
      .map((p) => ({
        src: p.image as string,
        title: p.name,
        href: `/work/${p.slug}`,
      }));

    if (withImages.length === 0) return [];
    const filled: HelixProject[] = [...withImages];
    let idx = 0;
    while (filled.length < 12) {
      filled.push(withImages[idx % withImages.length]);
      idx++;
    }
    return filled.slice(0, 12);
  }, []);

  const { scrollYProgress: toolsProgress } = useScroll({
    target: toolsRef,
    offset: ["start 0.9", "start 0.25"],
  });

  const chapterBg = useTransform(toolsProgress, (progress) => {
    if (prefersReducedMotion) return "#f2140c";
    return lerpHex("#f2140c", "#0a0a0a", progress);
  });

  return (
    <div className="w-full bg-transparent text-[#f7f3ee]">
      {/* Scroll-driven chapter background: flips at Connect (#inquire) */}
      <motion.div
        aria-hidden="true"
        style={{ backgroundColor: chapterBg }}
        className="fixed inset-0 -z-10 pointer-events-none select-none"
      />

      {/* =========================================================================
          01. HELIX RIBBON HERO + 6-PROJECT CLOSING GRID
      ========================================================================= */}
      <HelixRibbonHero
        greeting="Hey, I'm"
        name="Rihan"
        projects={helixProjects}
        showNav={false}
        count=""
        bio="AI & ML engineering student and web developer building intelligent systems, clean interfaces, and meaningful digital experiences."
        scrollHint="Scroll down"
        background="#f2140c"
        foreground="#f7f3ee"
      />

      {/* View All Projects Button below the 6-card grid */}
      <div className="w-full px-6 sm:px-8 md:px-12 py-10 sm:py-14 flex justify-center">
        <Link
          href="/work"
          onClick={playClickSound}
          className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#f7f3ee] bg-[#f2140c] px-8 py-3 text-xs font-mono uppercase tracking-[0.18em] font-semibold text-[#f7f3ee] hover:bg-[#f7f3ee] hover:text-[#f2140c] transition-colors duration-300"
        >
          <span>View All</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>

      {/* =========================================================================
          02. SPLIT EDITORIAL ABOUT SECTION (Word-by-Word Scroll Reveal)
      ========================================================================= */}
      <AboutScrollSection />

      {/* =========================================================================
          TOOLS MARQUEE (Black Chapter + Background Logos Fading In)
      ========================================================================= */}
      <ToolsMarquee sectionRef={toolsRef} />

      {/* =========================================================================
          03. EDITORIAL CALL TO ACTION & INQUIRE / FOOTER LEDGER
      ========================================================================= */}
      <section
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-28 pb-20 sm:pb-24 text-[#f7f3ee]"
        id="inquire"
      >
        <div className="w-full flex flex-col gap-12 sm:gap-16">
          {/* 1. Lets talk... text (link to /contact / inquire) */}
          <ScrollStatementReveal className="w-full text-center py-6">
            <Link
              href="/inquire"
              onClick={playClickSound}
              className="group inline-block text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light uppercase tracking-editorial text-[#f7f3ee] leading-[1.08] hover:opacity-75 transition-opacity"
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
                className="text-[#f7f3ee]/75 hover:text-[#f7f3ee] transition-colors select-none"
              >
                <RandomLetterSwap label="LinkedIn" />
              </a>
              <a
                href="https://github.com/rihan-mdk"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#f7f3ee]/75 hover:text-[#f7f3ee] transition-colors select-none"
              >
                <RandomLetterSwap label="GitHub" />
              </a>
              <a
                href="https://www.instagram.com/innix.exe?obrf=Y2JrcDBpaXZ2dWJu&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#f7f3ee]/75 hover:text-[#f7f3ee] transition-colors select-none"
              >
                <RandomLetterSwap label="Instagram" />
              </a>
              <a
                href="mailto:rihanatwork26@gmail.com"
                onClick={playClickSound}
                className="text-[#f7f3ee]/75 hover:text-[#f7f3ee] transition-colors select-none"
              >
                <RandomLetterSwap label="Email" />
              </a>
            </div>

            {/* 3. Bottom Ledger Info Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pt-12 border-t border-[#f7f3ee]/25 text-[11px] font-mono uppercase tracking-widest text-[#f7f3ee]/70">
              {/* Left: all rights reserved "Rihan@2026" */}
              <div className="flex flex-col gap-1">
                <span className="text-[#f7f3ee] font-medium">RIHAN@2026</span>
                <span>ALL RIGHTS RESERVED</span>
              </div>

              {/* Center: say hello "rihanatwork26@gmail.com" */}
              <div className="flex flex-col gap-1 md:text-center">
                <span>SAY HELLO</span>
                <a
                  href="mailto:rihanatwork26@gmail.com"
                  onClick={playClickSound}
                  className="text-[#f7f3ee] hover:opacity-75 transition-opacity font-mono tracking-wider lowercase"
                >
                  rihanatwork26@gmail.com
                </a>
              </div>

            {/* Right: site by "Muhammed Rihan MR" */}
            <div className="flex flex-col gap-1 md:text-right">
              <span>SITE BY</span>
              <span className="text-[#f7f3ee] font-medium">Muhammed Rihan MR</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
