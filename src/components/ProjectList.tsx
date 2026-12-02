"use client";

import React from "react";
import { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

interface ProjectListProps {
  projects: Project[];
  enableToggle?: boolean;
}

export function ProjectList({ projects, enableToggle = true }: ProjectListProps) {
  return (
    <div className="w-full">
      {enableToggle && (
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-10 text-xs font-mono text-[#F4F4F4]/50">
          <span>{projects.length} PROJECTS CATALOGUED</span>
        </div>
      )}

      <div className="flex flex-col">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} layout="large" />
        ))}
      </div>
    </div>
  );
}
