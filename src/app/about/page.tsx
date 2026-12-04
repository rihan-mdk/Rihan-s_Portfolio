import { Metadata } from "next";
import { RevealText } from "@/components/RevealText";
import { RevealElement } from "@/components/RevealElement";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "ABOUT — Mohammad Rihan MR",
  description:
    "AI/ML engineering student, educator, and founder of Seoul Minimalist — turning everyday observations into meaningful digital solutions.",
};

export default function AboutPage() {
  const focusAreas = [
    "Web Development",
    "AI & Prompt Engineering",
    "UI/UX & Minimal Design",
  ];

  const interests = [
    "Editing",
    "Photography",
    "Exploring AI Tools for Web UI",
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-32 sm:pt-40 pb-24">
      {/* Hero */}
      <div className="max-w-5xl mb-20 sm:mb-28">
        <div className="text-xs font-mono uppercase tracking-widest text-[#F4F4F4]/50 mb-4">
          01 / BACKGROUND
        </div>

        <RevealText
          lines={["A LITTLE", "ABOUT ME."]}
          as="h1"
          className="text-5xl sm:text-7xl md:text-8xl font-light tracking-editorial text-[#F4F4F4] leading-[0.95]"
        />

        <RevealElement delay={0.2}>
          <p className="mt-8 text-lg sm:text-xl md:text-2xl text-[#F4F4F4]/80 font-light leading-relaxed max-w-3xl">
            &ldquo;An engineer, in my perspective, is not merely someone who solves big or complex problems&mdash;it is someone who observes the world around them, notices even the smallest everyday inconveniences, and takes the initiative to turn those observations into meaningful solutions. True engineering is about making everyday life better.&rdquo;
          </p>
        </RevealElement>
      </div>

      {/* Sections */}
      <div className="space-y-20 sm:space-y-28">
        {/* ABOUT PERSPECTIVE */}
        <RevealElement>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-white/[0.08] pt-14">
            <div className="md:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F4F4F4]/40">
                01 / PERSPECTIVE
              </span>
              <h2 className="text-2xl sm:text-3xl font-light tracking-editorial text-[#F4F4F4] mt-2">
                ABOUT
              </h2>
            </div>
            <div className="md:col-span-8 space-y-4">
              <p className="text-base sm:text-lg text-[#F4F4F4]/75 font-light leading-relaxed">
                I am an AI and Machine Learning aspirant actively exploring how intelligent systems can solve practical, everyday problems. Alongside building on the web, I conduct technical sessions and teach emerging technologies to others&mdash;an experience that continuously sharpens my communication and presentation skills.
              </p>
              <p className="text-base sm:text-lg text-[#F4F4F4]/75 font-light leading-relaxed">
                Beyond engineering and teaching, I also run <span className="text-[#F4F4F4]">Seoul Minimalist</span>, a minimal jewellery brand where I apply design thinking, branding, and digital craftsmanship in the real world.
              </p>
            </div>
          </div>
        </RevealElement>

        {/* EDUCATION */}
        <RevealElement>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-white/[0.08] pt-14">
            <div className="md:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F4F4F4]/40">
                02 / ACADEMIC
              </span>
              <h2 className="text-2xl sm:text-3xl font-light tracking-editorial text-[#F4F4F4] mt-2">
                EDUCATION
              </h2>
            </div>
            <div className="md:col-span-8 space-y-3">
              <h3 className="text-xl sm:text-2xl font-light text-[#F4F4F4]">
                BE — Artificial Intelligence &amp; Machine Learning
              </h3>
              <p className="text-sm sm:text-base font-mono text-[#F4F4F4]/60">
                Yenepoya Institute of Technology
              </p>
              <p className="text-xs font-mono text-[#F4F4F4]/40 uppercase tracking-wider">
                Expected Completion: 2028
              </p>
              <div className="pt-2">
                <span className="inline-block px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border border-white/[0.12] bg-[#141414] text-[#F4F4F4]/85">
                  1st Rank in 2nd Year Academics
                </span>
              </div>
            </div>
          </div>
        </RevealElement>

        {/* FOCUS */}
        <RevealElement>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-white/[0.08] pt-14">
            <div className="md:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F4F4F4]/40">
                03 / SPECIALIZATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-light tracking-editorial text-[#F4F4F4] mt-2">
                FOCUS
              </h2>
            </div>
            <div className="md:col-span-8">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {focusAreas.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-5 border border-white/[0.08] bg-[#131313] text-sm sm:text-base font-light text-[#F4F4F4]/90 flex items-center justify-between"
                  >
                    <span>{item}</span>
                    <span className="text-[10px] font-mono text-[#F4F4F4]/30">0{idx + 1}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealElement>

        {/* INTERESTS */}
        <RevealElement>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-white/[0.08] pt-14">
            <div className="md:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F4F4F4]/40">
                04 / EXPLORATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-light tracking-editorial text-[#F4F4F4] mt-2">
                INTERESTS
              </h2>
            </div>
            <div className="md:col-span-8">
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 text-xs sm:text-sm font-mono border border-white/[0.1] bg-[#141414] text-[#F4F4F4]/80"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </RevealElement>
      </div>

      {/* CTA */}
      <div className="mt-24 pt-12 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#F4F4F4]/40 block mb-1">
            EXPLORE PROJECTS
          </span>
          <div className="text-lg font-light text-[#F4F4F4]">
            Interested in viewing implemented projects?
          </div>
        </div>
        <Button href="/work" variant="primary" arrow="right">
          View Projects
        </Button>
      </div>
    </div>
  );
}
