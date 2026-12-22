"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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
        className="relative overflow-hidden rounded-full"
      >
        <Button
          variant="ghost"
          type="button"
          className={cn(
            "relative overflow-hidden rounded-full border border-border px-5 py-2 h-9 text-[11px] font-mono uppercase tracking-wider font-semibold text-foreground transition-all duration-300 hover:border-transparent hover:text-white cursor-pointer",
            className
          )}
        >
          {/* Gradient sliding background */}
          <motion.span
            className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-[#A37764] via-[#8A655A] to-[#56453F]"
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
        </Button>
      </motion.div>
    </Link>
  );
}
