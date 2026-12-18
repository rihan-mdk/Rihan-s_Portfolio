"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { RevealElement } from "@/components/RevealElement";
import { RandomLetterSwap } from "@/components/ui/random-letter-swap";
import { ToolsMarquee } from "@/components/ToolsMarquee";
import { AboutScrollSection } from "@/components/AboutScrollSection";
import { KineticHero } from "@/components/KineticHero";
import { PopupCards } from "@/components/ui/popup-cards";
import { playClickSound } from "@/lib/sound";

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="w-full bg-transparent text-[#56453F]">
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
      <section className="w-full bg-[#E4C7B8]/35 py-24 sm:py-32 border-t border-b border-[#BAAB92]/55" id="work">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
          {/* Section Header */}
          <RevealElement>
            <div className="w-full pb-10 border-b border-[#BAAB92]/55 mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#56453F] uppercase tracking-editorial">
                PROJECTS
              </h2>
            </div>
          </RevealElement>

          {/* Work Ledger Stack with PopupCards 3D Stand-up Physics */}
          <PopupCards
            order="left"
            angle={76}
            bounce={0.45}
            span={0.52}
            dim={0.14}
            className="w-full flex flex-col gap-10"
          >
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="group w-full bg-[#F1F0E5]/95 p-6 sm:p-8 md:p-10 border border-[#BAAB92]/60 shadow-[0_14px_34px_rgba(86,69,63,0.08)] transition-colors duration-300 hover:border-[#A37764]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Info Column */}
                  <div className="lg:col-span-7 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#A37764] uppercase tracking-widest">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-[#56453F] uppercase tracking-editorial">
                      {project.name}
                    </h3>

                    <p className="text-sm sm:text-base text-[#8A655A] font-light max-w-xl leading-relaxed">
                      {project.tagline}
                    </p>

                    <div className="flex items-center gap-6 pt-2 font-mono text-xs uppercase tracking-widest flex-wrap">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#56453F] hover:text-[#A37764] transition-colors"
                        >
                          <span>Website</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#8A655A] hover:text-[#56453F] transition-colors"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-[#A37764] hover:text-[#56453F] transition-colors"
                      >
                        <span>Know More</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Real Project Image */}
                  <div className="lg:col-span-5 relative w-full aspect-[16/10] bg-[#E4C7B8]/40 border border-[#BAAB92]/60 overflow-hidden">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#8A655A]/50 text-xs font-mono uppercase tracking-widest">
                        {project.name}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </PopupCards>

          {/* View All Link */}
          <div className="w-full pt-12 flex justify-end">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A37764] hover:text-[#56453F] transition-colors"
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
      <AboutScrollSection />

      {/* =========================================================================
          04. EDITORIAL CALL TO ACTION & INQUIRE / FOOTER LEDGER
      ========================================================================= */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-28 pb-16 sm:pb-20" id="inquire">
        <RevealElement>
          <div className="w-full flex flex-col gap-12 sm:gap-16">
            {/* 1. Lets talk... text (link to /contact / inquire) */}
            <div className="w-full text-center py-6">
              <Link
                href="/inquire"
                onClick={playClickSound}
                className="group inline-block text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light uppercase tracking-editorial text-[#56453F] leading-[1.08] hover:text-[#A37764] transition-colors"
              >
                HAVE SOMETHING IN MIND? LET&apos;S TALK ↗
              </Link>
            </div>

            {/* 2. Centered Social Links with letter switching animation & click sound */}
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 font-mono text-xs sm:text-sm uppercase tracking-widest">
              <a
                href="https://www.linkedin.com/in/mohammad-rihan-m-r"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#8A655A] hover:text-[#56453F] transition-colors select-none"
              >
                <RandomLetterSwap label="LinkedIn" />
              </a>
              <a
                href="https://github.com/rihan-mdk"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#8A655A] hover:text-[#56453F] transition-colors select-none"
              >
                <RandomLetterSwap label="GitHub" />
              </a>
              <a
                href="https://www.instagram.com/innix.exe?obrf=Y2JrcDBpaXZ2dWJu&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="text-[#8A655A] hover:text-[#56453F] transition-colors select-none"
              >
                <RandomLetterSwap label="Instagram" />
              </a>
              <a
                href="mailto:rihanatwork26@gmail.com"
                onClick={playClickSound}
                className="text-[#8A655A] hover:text-[#56453F] transition-colors select-none"
              >
                <RandomLetterSwap label="Email" />
              </a>
            </div>

            {/* 3. Bottom Ledger Info Bar (Matching reference image) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pt-12 border-t border-[#BAAB92]/60 text-[11px] font-mono uppercase tracking-widest text-[#8A655A]">
              {/* Left: all rights reserved "Rihan@2026" */}
              <div className="flex flex-col gap-1">
                <span className="text-[#56453F] font-medium">RIHAN@2026</span>
                <span>ALL RIGHTS RESERVED</span>
              </div>

              {/* Center: say hello "rihanatwork26@gmail.com" */}
              <div className="flex flex-col gap-1 md:text-center">
                <span>SAY HELLO</span>
                <a
                  href="mailto:rihanatwork26@gmail.com"
                  onClick={playClickSound}
                  className="text-[#56453F] hover:text-[#A37764] transition-colors font-mono tracking-wider lowercase"
                >
                  rihanatwork26@gmail.com
                </a>
              </div>

              {/* Right: site by "Muhammed Rihan MR" */}
              <div className="flex flex-col gap-1 md:text-right">
                <span>SITE BY</span>
                <span className="text-[#56453F] font-medium">Muhammed Rihan MR</span>
              </div>
            </div>
          </div>
        </RevealElement>
      </section>
    </div>
  );
}
