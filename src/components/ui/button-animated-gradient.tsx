"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonAnimatedGradientProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function ButtonAnimatedGradient({
  label = "Get In Touch",
  href = "/contact",
  onClick,
  className,
}: ButtonAnimatedGradientProps) {
  return (
    <Link href={href} onClick={onClick} className="inline-block">
      <motion.div
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#f7f3ee]/60 bg-[#f2140c]/40 backdrop-blur-xs px-5 py-2 text-[11px] font-mono uppercase tracking-wider font-semibold text-[#f7f3ee] transition-colors duration-300 hover:border-[#f7f3ee] hover:text-[#f2140c] cursor-pointer select-none",
          className
        )}
      >
        {/* Sliding background matching Hero text color */}
        <motion.span
          className="absolute inset-0 z-0 rounded-full bg-[#f7f3ee]"
          variants={{
            rest: { scaleX: 0 },
            hover: { scaleX: 1 },
          }}
          style={{ originX: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Button content */}
        <span className="relative z-10 flex items-center justify-center gap-1.5">
          <motion.span
            variants={{
              rest: { x: 2 },
              hover: { x: 0 },
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {label}
          </motion.span>

          <motion.span
            variants={{
              rest: { x: 0 },
              hover: { x: 4 },
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <ArrowRight className="size-3.5 shrink-0" />
          </motion.span>
        </span>
      </motion.div>
    </Link>
  );
}
