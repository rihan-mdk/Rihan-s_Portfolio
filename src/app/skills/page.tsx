import { Metadata } from "next";
import { skillCategories } from "@/data/skills";
import { RevealText } from "@/components/RevealText";
import { SkillScrollSection } from "@/components/ui/text-scroll-animation";
import OrbitingCirclesGlobe from "@/components/ui/orbiting-circles-02";

export const metadata: Metadata = {
  title: "SKILLS — Mohammad Rihan MR",
  description: "Technical competencies across AI/ML, modern web, backend architectures, and engineering tools.",
};

export default function SkillsPage() {
  const coreCategories = skillCategories.filter(
    (category) => category.title !== "TOOLS & DESIGN"
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-32 sm:pt-40 pb-24 text-white">
      {/* Header */}
      <div className="mb-12 sm:mb-16">
        <RevealText
          lines={["SKILLS"]}
          as="h1"
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-editorial text-white leading-[0.95]"
        />
      </div>

      {/* Scroll-Driven Text Convergence for Web Development, Programming Languages, Databases */}
      <div className="w-full">
        {coreCategories.map((category, index) => (
          <SkillScrollSection
            key={category.title}
            index={index}
            title={category.title}
            subtitle={category.subtitle}
            items={category.items}
          />
        ))}
      </div>

      {/* Tools Orbiting Circles Animation (Untouched) */}
      <div className="mt-16 pt-14 border-t border-white/25">
        <div className="mb-8 flex items-baseline justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white/70 block mb-2">
              TOOLS &amp; DESIGN
            </span>
            <h2 className="text-2xl sm:text-3xl font-light tracking-editorial text-white">
              PLATFORMS &amp; WORKFLOW
            </h2>
          </div>
          <span className="text-xs font-mono text-white/60">04</span>
        </div>

        <OrbitingCirclesGlobe />
      </div>
    </div>
  );
}
