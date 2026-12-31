"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, type MotionValue, useScroll } from "framer-motion";
import { TextRevealByWord } from "@/components/ui/text-reveal";
import { RevealText } from "@/components/RevealText";
import { ScrollHeading } from "@/components/ScrollTextMotion";

const statementText =
  "“I'm an AI & ML engineering student who loves building web dev , exploring creative ideas, and bringing them to life. From e-commerce platforms to intelligent systems, I enjoy creating things that make a difference.”";

interface AboutScrollSectionProps {
  sectionRef?: React.RefObject<HTMLElement | null>;
  contentOpacity?: MotionValue<number>;
}

export function AboutScrollSection({
  sectionRef,
  contentOpacity,
}: AboutScrollSectionProps) {
  const internalRef = useRef<HTMLElement | null>(null);

  const setRefs = (node: HTMLElement | null) => {
    internalRef.current = node;
    if (sectionRef) {
      sectionRef.current = node;
    }
  };

  const { scrollYProgress } = useScroll({
    target: internalRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={setRefs}
      id="about"
      className="relative w-full h-[200vh] text-[#56453F] dark:text-[#F1F0E5]"
    >
      <motion.div
        style={contentOpacity ? { opacity: contentOpacity } : undefined}
        className="sticky top-0 min-h-screen w-full flex items-center"
      >
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            {/* Left Column: Side Heading */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              <ScrollHeading>
                <RevealText
                  lines={["ABOUT ME"]}
                  as="h3"
                  trigger="inView"
                  className="text-4xl sm:text-5xl md:text-6xl font-semibold uppercase tracking-editorial text-[#A37764] dark:text-[#C39E88]"
                />
              </ScrollHeading>
            </div>

            {/* Right Column: Word-by-Word Scroll Reveal & Link to About Page */}
            <div className="lg:col-span-8 flex flex-col justify-center gap-8 text-[#56453F] dark:text-[#F1F0E5]">
              <TextRevealByWord text={statementText} progress={scrollYProgress} />

              <div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#8A655A] dark:text-[#c5aa9b] hover:text-[#56453F] dark:hover:text-[#F1F0E5] transition-colors group"
                >
                  <span>Want to know more about me ?</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
