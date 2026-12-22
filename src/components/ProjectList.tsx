"use client";

import React from "react";
import { Project } from "@/data/projects";
import { ProjectMorphCard } from "@/components/ProjectMorphCard";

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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {projects.map((project) => (
          <ProjectMorphCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
