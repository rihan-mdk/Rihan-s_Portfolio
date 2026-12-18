"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { RevealElement } from "@/components/RevealElement";

const EMAIL = "rihanatwork26@gmail.com";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohammad-rihan-m-r",
  },
  {
    label: "GitHub",
    href: "https://github.com/rihan-mdk",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/innix.exe?obrf=Y2JrcDBpaXZ2dWJu&utm_source=qr",
  },
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <main className="relative w-full h-screen min-h-[100svh] max-h-[100svh] overflow-hidden flex flex-col justify-between px-6 sm:px-10 md:px-14 pt-20 sm:pt-24 pb-4 sm:pb-6 bg-transparent text-[#F1F0E5] select-none">
      {/* =========================================================================
          BIG BACKGROUND TEXT: "CONNECT" (Opacity 35-40%, behind glass card)
      ========================================================================= */}
      <div
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden z-0"
        aria-hidden="true"
      >
        <span className="text-[16vw] sm:text-[14vw] font-light uppercase tracking-tighter text-[#E4C7B8] opacity-[0.38] whitespace-nowrap leading-none">
          CONNECT
        </span>
      </div>

      {/* =========================================================================
          CENTER: HIGH-TRANSPARENCY GLASSMORPHIC CONTACT CARD (Compact 1-Viewport)
      ========================================================================= */}
      <div className="relative z-10 w-full max-w-lg mx-auto my-auto">
        <RevealElement delay={0.1}>
          <div className="w-full bg-[#3c332e]/30 backdrop-blur-xl border border-[#C39E88]/25 rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(241,240,229,0.12)]">
            <div className="mb-6">
              <h1 className="text-xl sm:text-2xl font-light text-[#F1F0E5] tracking-tight uppercase">
                Let&apos;s Connect
              </h1>
              <p className="text-xs sm:text-sm text-[#c5aa9b] font-light mt-1">
                Copy my email directly or reach out through my socials.
              </p>
            </div>

            {/* White Rectangle Email Box with Overlapping-Squares Copy Icon */}
            <div className="w-full bg-white text-black rounded-lg px-4 py-3 flex items-center justify-between gap-3 shadow-md">
              <a
                href={`mailto:${EMAIL}`}
                onClick={playClickSound}
                className="min-w-0 truncate font-mono text-xs sm:text-sm font-medium tracking-tight text-black hover:opacity-75 transition-opacity select-text"
              >
                {EMAIL}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-black/[0.06] hover:bg-black/[0.12] text-black transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span className="font-mono text-[10px] uppercase tracking-wider font-semibold text-emerald-700">
                      Copied
                    </span>
                  </>
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Three White Clickable Social Buttons */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClickSound}
                  className="group w-full min-w-0 bg-white hover:bg-[#ECECEC] text-black rounded-lg px-3 py-3 inline-flex items-center justify-center gap-1.5 font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200 shadow-md hover:shadow-white/10 overflow-hidden"
                >
                  <span className="truncate">{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </RevealElement>
      </div>

      {/* =========================================================================
          BOTTOM LEDGER CREDITS BAR (Compact 1-Viewport)
      ========================================================================= */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 items-end pt-3 sm:pt-4 border-t border-[#56453F]/60 text-[10px] font-mono uppercase tracking-widest text-[#c5aa9b]/60 z-10 relative">
        {/* Left: RIHAN MR © 2026 / ALL RIGHTS RESERVED */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[#F1F0E5] font-medium">RIHAN MR © 2026</span>
          <span>ALL RIGHTS RESERVED</span>
        </div>

        {/* Center: SAY HELLO / rihanatwork26@gmail.com */}
        <div className="flex flex-col gap-0.5 md:text-center">
          <span>SAY HELLO</span>
          <a
            href={`mailto:${EMAIL}`}
            onClick={playClickSound}
            className="text-[#F1F0E5] hover:text-[#C39E88] transition-colors lowercase font-mono tracking-wider"
          >
            {EMAIL}
          </a>
        </div>

        {/* Right: SITE BY / MUHAMMED RIHAN MR */}
        <div className="flex flex-col gap-0.5 md:text-right">
          <span>SITE BY</span>
          <span className="text-[#F1F0E5] font-medium">MUHAMMED RIHAN MR</span>
        </div>
      </div>
    </main>
  );
}
