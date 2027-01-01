"use client";

import React, { useMemo } from "react";
import { Project } from "@/data/projects";
import { WarpGrid, type WarpItem } from "@/components/ui/warp-grid";

interface ProjectListProps {
  projects: Project[];
  enableToggle?: boolean;
}

export function ProjectList({ projects, enableToggle = true }: ProjectListProps) {
  const warpItems: WarpItem[] = useMemo(
    () =>
      projects
        .filter((project) => Boolean(project.image))
        .map((project) => ({
          src: project.image as string,
          alt: project.name,
          title: project.name,
          meta: project.category,
          href: `/work/${project.slug}`,
        })),
    [projects]
  );

  return (
    <div className="w-full">
      {enableToggle && (
        <div className="flex items-center justify-between border-b border-white/25 pb-4 mb-10 text-xs font-mono text-white/75">
          <span>{projects.length} PROJECTS CATALOGUED</span>
        </div>
      )}

      <WarpGrid items={warpItems} warp={1} aspect={3 / 2} />
    </div>
  );
}
