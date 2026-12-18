"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const statementText =
  "“I'm an AI & ML engineering student who loves building web dev , exploring creative ideas, and bringing them to life. From e-commerce platforms to intelligent systems, I enjoy creating things that make a difference.”";

export function AboutScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const textEl = textRef.current;
    if (!section || !textEl) return;

    const ctx = gsap.context(() => {
      const chars = textEl.querySelectorAll<HTMLElement>(".about-reveal-char");
      if (!chars.length) return;

      gsap.set(chars, { opacity: 0.16 });

      gsap.to(chars, {
        opacity: 1,
        stagger: 0.04,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1400",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  const words = statementText.split(" ");

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full min-h-screen flex items-center"
    >
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: Side Heading */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            <h3 className="text-xl sm:text-2xl font-light uppercase tracking-editorial text-[#C39E88]">
              ABOUT ME
            </h3>
          </div>

          {/* Right Column: Statement & Link to About Page */}
          <div className="lg:col-span-8 flex flex-col justify-center gap-8">
            <p
              ref={textRef}
              className="text-2xl sm:text-3xl md:text-4xl font-light text-[#F1F0E5] leading-relaxed tracking-editorial"
            >
              {words.map((word, wIdx) => (
                <span
                  key={wIdx}
                  className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0"
                >
                  {word.split("").map((char, cIdx) => (
                    <span
                      key={`${wIdx}-${cIdx}`}
                      className="about-reveal-char inline-block"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </p>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#F1F0E5]/80 hover:text-[#C39E88] transition-colors group"
              >
                <span>Want to know more about me ?</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
