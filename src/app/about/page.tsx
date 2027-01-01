import { Metadata } from "next";
import TextBlockAnimation from "@/components/ui/text-block-animation";
import {
  AcademicHighlight,
  InteractiveFocusList,
  InteractiveInterests,
} from "@/components/AboutInteractiveBlocks";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "ABOUT — Mohammad Rihan MR",
  description:
    "AI/ML engineering student, educator, and founder of Seoul Minimalist — turning everyday observations into meaningful digital solutions.",
};

export default function AboutPage() {
  const interests = [
    "Editing",
    "Photography",
    "Exploring AI Tools for Web UI",
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-32 sm:pt-40 pb-24 text-white">
      {/* Hero */}
      <div className="max-w-5xl mb-16 sm:mb-20">
        <TextBlockAnimation
          blockColor="#ffffff"
          animateOnScroll={false}
          delay={0.1}
          duration={0.7}
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-editorial text-white leading-[0.95]">
            ABOUT
          </h1>
        </TextBlockAnimation>

        <div className="pt-8 sm:pt-10">
          <TextBlockAnimation
            blockColor="#141414"
            animateOnScroll={false}
            delay={0.25}
            stagger={0.05}
            duration={0.6}
          >
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-light leading-snug max-w-3xl">
              &ldquo;An engineer, in my perspective, is not merely someone who solves big or complex problems&mdash;it is someone who observes the world around them, notices even the smallest everyday inconveniences, and takes the initiative to turn those observations into meaningful solutions. True engineering is about making everyday life better.&rdquo;
            </p>
          </TextBlockAnimation>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-14 sm:space-y-20">
        {/* ABOUT PERSPECTIVE */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-white/25 pt-14">
          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-white/70">
              01 / PERSPECTIVE
            </span>
            <TextBlockAnimation blockColor="#ffffff" duration={0.6}>
              <h2 className="text-2xl sm:text-3xl font-light tracking-editorial text-white mt-2">
                ABOUT
              </h2>
            </TextBlockAnimation>
          </div>
          <div className="md:col-span-8 space-y-4">
            <TextBlockAnimation blockColor="#141414" stagger={0.05} duration={0.55}>
              <p className="text-base sm:text-lg text-white/85 font-light leading-snug">
                I am an AI and Machine Learning aspirant actively exploring how intelligent systems can solve practical, everyday problems. Alongside building on the web, I conduct technical sessions and teach emerging technologies to others&mdash;an experience that continuously sharpens my communication and presentation skills.
              </p>
            </TextBlockAnimation>
            <TextBlockAnimation blockColor="#141414" stagger={0.05} duration={0.55}>
              <p className="text-base sm:text-lg text-white/85 font-light leading-snug">
                Beyond engineering and teaching, I also run <span className="text-white font-medium">Seoul Minimalist</span>, a minimal jewellery brand where I apply design thinking, branding, and digital craftsmanship in the real world.
              </p>
            </TextBlockAnimation>
          </div>
        </div>

        {/* EDUCATION */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-white/25 pt-14">
          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-white/70">
              02 / ACADEMIC
            </span>
            <TextBlockAnimation blockColor="#ffffff" duration={0.6}>
              <h2 className="text-2xl sm:text-3xl font-light tracking-editorial text-white mt-2">
                EDUCATION
              </h2>
            </TextBlockAnimation>
          </div>
          <div className="md:col-span-8 space-y-3">
            <TextBlockAnimation blockColor="#141414" duration={0.6}>
              <h3 className="text-xl sm:text-2xl font-light text-white">
                BE — Artificial Intelligence &amp; Machine Learning
              </h3>
            </TextBlockAnimation>
            <TextBlockAnimation blockColor="#ffffff" duration={0.5}>
              <p className="text-sm sm:text-base font-mono text-white/80">
                Yenepoya Institute of Technology
              </p>
            </TextBlockAnimation>
            <p className="text-xs font-mono text-white/70 uppercase tracking-wider">
              Expected Completion: 2028
            </p>
            <AcademicHighlight text="1st Rank in 2nd Year Academics" />
          </div>
        </div>

        {/* FOCUS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-white/25 pt-14">
          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-white/70">
              03 / SPECIALIZATION
            </span>
            <TextBlockAnimation blockColor="#ffffff" duration={0.6}>
              <h2 className="text-2xl sm:text-3xl font-light tracking-editorial text-white mt-2">
                FOCUS
              </h2>
            </TextBlockAnimation>
          </div>
          <div className="md:col-span-8">
            <InteractiveFocusList />
          </div>
        </div>

        {/* INTERESTS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-white/25 pt-14">
          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-white/70">
              04 / EXPLORATION
            </span>
            <TextBlockAnimation blockColor="#ffffff" duration={0.6}>
              <h2 className="text-2xl sm:text-3xl font-light tracking-editorial text-white mt-2">
                INTERESTS
              </h2>
            </TextBlockAnimation>
          </div>
          <div className="md:col-span-8">
            <InteractiveInterests items={interests} />
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-24 pt-12 border-t border-white/25 flex flex-wrap items-center justify-between gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-white/70 block mb-1">
            EXPLORE PROJECTS
          </span>
          <div className="text-lg font-light text-white">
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
