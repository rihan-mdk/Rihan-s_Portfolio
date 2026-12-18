"use client";

import React from "react";
import { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { PopupCards } from "@/components/ui/popup-cards";

interface ProjectListProps {
  projects: Project[];
  enableToggle?: boolean;
}

export function ProjectList({ projects, enableToggle = true }: ProjectListProps) {
  return (
    <div className="w-full">
      {enableToggle && (
        <div className="flex items-center justify-between border-b border-[#BAAB92]/55 pb-4 mb-10 text-xs font-mono text-[#8A655A]">
          <span>{projects.length} PROJECTS CATALOGUED</span>
        </div>
      )}

      <PopupCards
        order="left"
        angle={76}
        bounce={0.45}
        span={0.52}
        dim={0.14}
        className="flex flex-col gap-10"
      >
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} layout="large" />
        ))}
      </PopupCards>
    </div>
  );
}
