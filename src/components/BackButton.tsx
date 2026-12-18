"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { playClickSound } from "@/lib/sound";

interface BackButtonProps {
  className?: string;
}

export function BackButton({ className = "" }: BackButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        playClickSound();
        router.back();
      }}
      aria-label="Go back to previous page"
      className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#56453F]/80 hover:border-[#C39E88] bg-[#3c332e]/70 backdrop-blur-md font-mono text-xs uppercase tracking-widest text-[#c5aa9b] hover:text-[#F1F0E5] transition-all duration-200 cursor-pointer select-none focus:outline-hidden ${className}`}
    >
      <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
      <span>Back</span>
    </button>
  );
}
