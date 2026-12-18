"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealElement } from "@/components/RevealElement";

const statementText =
  "“I'm an AI & ML engineering student who loves building web dev , exploring creative ideas, and bringing them to life. From e-commerce platforms to intelligent systems, I enjoy creating things that make a difference.”";

export function AboutScrollSection() {
  return (
    <section id="about" className="relative w-full py-24 sm:py-32">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <RevealElement>
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            {/* Left Column: Side Heading */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              <h3 className="text-xl sm:text-2xl font-light uppercase tracking-editorial text-[#A37764]">
                ABOUT ME
              </h3>
            </div>

            {/* Right Column: Statement & Link to About Page */}
            <div className="lg:col-span-8 flex flex-col justify-center gap-8">
              <p className="text-2xl sm:text-3xl md:text-4xl font-light text-[#56453F] leading-relaxed tracking-editorial">
                {statementText}
              </p>

              <div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#8A655A] hover:text-[#56453F] transition-colors group"
                >
                  <span>Want to know more about me ?</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </RevealElement>
      </div>
    </section>
  );
}
