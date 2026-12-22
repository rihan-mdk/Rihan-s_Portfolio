"use client";

import React from "react";
import { useRouter } from "next/navigation";
import ReadingMorphCard, { type ReadingStat } from "@/components/ui/reading-morph-card";
import { type Project } from "@/data/projects";
import { playClickSound } from "@/lib/sound";

function getTechLayerLabel(tech: string): string {
  const t = tech.toLowerCase();
  if (
    t.includes("next") ||
    t.includes("react") ||
    t.includes("html") ||
    t.includes("css") ||
    t.includes("tailwind") ||
    t.includes("framer")
  ) {
    return "Frontend";
  }
  if (
    t.includes("fastapi") ||
    t.includes("flask") ||
    t.includes("node") ||
    t.includes("postgres") ||
    t.includes("supabase")
  ) {
    return "Backend";
  }
  if (
    t.includes("pytorch") ||
    t.includes("trocr") ||
    t.includes("opencv") ||
    t.includes("convnext") ||
    t.includes("gemini") ||
    t.includes("ocr") ||
    t.includes("vision") ||
    t.includes("cbam")
  ) {
    return "AI / ML";
  }
  if (t.includes("typescript") || t.includes("python")) {
    return "Language";
  }
  return "Platform";
}

function buildTechStats(technologies: string[]): ReadingStat[] {
  return technologies.slice(0, 3).map((tech) => ({
    value: tech,
    label: getTechLayerLabel(tech),
  }));
}

export function ProjectMorphCard({ project }: { project: Project }) {
  const router = useRouter();

  return (
    <ReadingMorphCard
      title={project.name}
      author={project.category}
      synopsis={project.tagline}
      stats={buildTechStats(project.technologies)}
      scenes={
        project.image
          ? [{ src: project.image, alt: project.name }]
          : []
      }
      resumeLabel="Details"
      onResume={() => {
        playClickSound();
        router.push(`/work/${project.slug}`);
      }}
      githubUrl={project.githubUrl}
      liveUrl={project.liveUrl}
      width="100%"
      height="490px"
    />
  );
}
