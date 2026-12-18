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
    "group inline-flex items-center justify-center gap-2.5 text-xs font-mono tracking-widest uppercase py-3.5 px-6 transition-all duration-300 select-none cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#C39E88] disabled:opacity-40 disabled:cursor-not-allowed";

  const variantStyles = {
    primary:
      "bg-[#C39E88] text-[#2d2521] hover:bg-[#E4C7B8] active:bg-[#BAAB92] border border-transparent font-medium",
    secondary:
      "bg-[#3c332e] text-[#F1F0E5] hover:bg-[#56453F] border border-[#56453F]",
    outline:
      "bg-transparent text-[#F1F0E5] border border-[#56453F] hover:border-[#C39E88] hover:bg-[#3c332e]/40",
    ghost:
      "bg-transparent text-[#F1F0E5] px-0 py-2 border-b border-[#56453F] hover:border-[#C39E88] hover:text-[#C39E88] rounded-none",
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
