"use client";

import Link from "next/link";
import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  arrow?: "right" | "up-right" | "none";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  arrow = "right",
  className = "",
  type = "button",
  disabled = false,
  external = false,
  ariaLabel,
}: ButtonProps) {
  const baseStyles =
    "group inline-flex items-center justify-center gap-2.5 text-xs font-mono tracking-widest uppercase py-3.5 px-6 transition-all duration-300 select-none cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-white disabled:opacity-40 disabled:cursor-not-allowed";

  const variantStyles = {
    primary:
      "bg-[#1c1c1c] text-white hover:bg-white hover:text-[#1c1c1c] active:bg-white/90 border border-white/25 font-medium",
    secondary:
      "bg-white text-[#1c1c1c] hover:bg-white/90 border border-white",
    outline:
      "bg-transparent text-white border border-white/40 hover:border-white hover:bg-white hover:text-[#1c1c1c]",
    ghost:
      "bg-transparent text-white px-0 py-2 border-b border-white/40 hover:border-white hover:text-white/80 rounded-none",
  };

  const combinedClasses = `${baseStyles} ${variantStyles[variant]} ${className}`;

  const renderArrow = () => {
    if (arrow === "right") {
      return (
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      );
    }
    if (arrow === "up-right") {
      return (
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      );
    }
    return null;
  };

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
          aria-label={ariaLabel}
        >
          <span>{children}</span>
          {renderArrow()}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses} aria-label={ariaLabel}>
        <span>{children}</span>
        {renderArrow()}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      aria-label={ariaLabel}
    >
      <span>{children}</span>
      {renderArrow()}
    </button>
  );
}
