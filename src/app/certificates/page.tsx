"use client";

import React from "react";
import { CertificateGallery } from "@/components/ui/certificate-gallery";
import { RevealText } from "@/components/RevealText";

const certificates = [
  {
    src: "/images/1.jpeg",
    alt: "Building Own Generative AI Models",
  },
  {
    src: "/images/2.jpeg",
    alt: "Guide to Vibe Coding",
  },
  {
    src: "/images/3.jpeg",
    alt: "Be10x — Presentation & Web Development",
  },
  {
    src: "/images/4.jpeg",
    alt: "Startup Pitch — Soul Nest",
  },
  {
    src: "/images/5.jpeg",
    alt: "VLSI Skill Development",
  },
  {
    src: "/images/6.jpeg",
    alt: "24-Hour National Level Hackathon",
  },
  {
    src: "/images/7.jpeg",
    alt: "1st Rank in Academics",
  },
  {
    src: "/images/8.jpeg",
    alt: "24-Hour National Level Hackathon",
  },
];

export default function CertificatesPage() {
  return (
    <main className="relative w-full min-h-screen bg-transparent text-[#56453F] dark:text-[#F1F0E5] select-none">
      {/* Clean Page Title */}
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 md:px-14 pt-32 sm:pt-40 mb-10 sm:mb-14">
        <RevealText
          lines={["CERTIFICATES."]}
          as="h1"
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-editorial text-[#56453F] dark:text-[#F1F0E5] leading-[0.95]"
        />
      </div>

      {/* Masonry-Style Animated Gallery */}
      <CertificateGallery images={certificates} />
    </main>
  );
}
