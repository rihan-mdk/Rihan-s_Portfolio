"use client";

import React from "react";
import { CertificateGallery } from "@/components/ui/certificate-gallery";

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
    <main className="relative w-full min-h-screen bg-transparent text-[#F4F4F4] select-none">
      {/* Masonry-Style Animated Gallery */}
      <CertificateGallery images={certificates} />
    </main>
  );
}
