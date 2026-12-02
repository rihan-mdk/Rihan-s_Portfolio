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
      className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.08] hover:border-white/25 bg-[#141416]/60 backdrop-blur-md font-mono text-xs uppercase tracking-widest text-[#F4F4F4]/70 hover:text-[#F4F4F4] transition-all duration-200 cursor-pointer select-none focus:outline-hidden ${className}`}
    >
      <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
      <span>Back</span>
    </button>
  );
}
