import { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectList } from "@/components/ProjectList";
import { RevealElement } from "@/components/RevealElement";
import { RevealText } from "@/components/RevealText";
import { BackButton } from "@/components/BackButton";

export const metadata: Metadata = {
  title: "PROJECTS — Mohammad Rihan MR",
  description: "Selected projects, products, and intelligent system experiments by Mohammad Rihan MR.",
};

export default function WorkPage() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-32 sm:pt-40 pb-24">
      {/* Header */}
      <div className="mb-14 sm:mb-20">
        <div className="mb-6">
          <BackButton />
        </div>

        <RevealText
          lines={["SELECTED", "PROJECTS."]}
          as="h1"
          className="text-5xl sm:text-7xl md:text-8xl font-light tracking-editorial text-[#F4F4F4] leading-[0.95]"
        />
      </div>

      {/* Complete Project Collection */}
      <RevealElement delay={0.2}>
        <ProjectList projects={projects} enableToggle={false} />
      </RevealElement>
    </div>
  );
}
