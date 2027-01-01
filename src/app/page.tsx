"use client";

import React, { useMemo, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/data/projects";
import { RevealElement } from "@/components/RevealElement";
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
  const inquireRef = useRef<HTMLElement | null>(null);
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

  const { scrollYProgress: inquireProgress } = useScroll({
    target: inquireRef,
    offset: ["start 0.85", "start 0.35"],
  });

  const chapterBg = useTransform(inquireProgress, (progress) => {
    if (prefersReducedMotion) return "#f2140c";
    return lerpHex("#f2140c", "#1c1c1c", progress);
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
        gridAction={{
          label: `View All Projects (${projects.length})`,
          href: "/work",
        }}
        count={`( ${projects.length} projects )`}
        bio="AI & ML engineering student and web developer building intelligent systems, clean interfaces, and meaningful digital experiences."
        scrollHint="Scroll down"
        background="#f2140c"
        foreground="#f7f3ee"
      />

      {/* =========================================================================
          TOOLS MARQUEE (Infinite Left-Scrolling Strip)
      ========================================================================= */}
      <ToolsMarquee />

      {/* =========================================================================
          02. SPLIT EDITORIAL ABOUT SECTION (Word-by-Word Scroll Reveal)
      ========================================================================= */}
      <AboutScrollSection />

      {/* =========================================================================
          03. EDITORIAL CALL TO ACTION & INQUIRE / FOOTER LEDGER
      ========================================================================= */}
      <section
        ref={inquireRef}
        className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-28 pb-16 sm:pb-20 text-[#f7f3ee]"
        id="inquire"
      >
        <RevealElement>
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
        </RevealElement>
      </section>
    </div>
  );
}
