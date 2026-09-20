"use client";

import { Project } from "@/data/projects";
import PlaceholderImage from "./PlaceholderImage";
import { track } from "@/lib/analytics";

// Each card is the direct doorway to a project's own dedicated website —
// AGM Housing never hosts project detail itself. See the project brief:
// "AGM Housing → Our Projects → [Project] → [project's own domain]".
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target={project.external ? "_blank" : undefined}
      rel={project.external ? "noopener noreferrer" : undefined}
      onClick={() => track("project_view", { project: project.name, destination: project.url })}
      className="group block"
    >
      <div className="overflow-hidden">
        <PlaceholderImage
          alt={`${project.name} — ${project.category}`}
          className="aspect-[4/5] w-full transition-transform duration-500 ease-signature group-hover:scale-[1.04]"
        />
      </div>

      <div className="mt-6 transition-transform duration-500 ease-signature group-hover:translate-x-1">
        <h3 className="font-display text-3xl md:text-4xl group-hover:text-agm-red transition-colors duration-500">
          {project.name}
        </h3>
        <p className="text-agm-grey text-xs uppercase tracking-widest2 mt-2">
          {project.location} · {project.category}
        </p>
      </div>

      <span className="inline-flex items-center gap-2 mt-5 text-sm uppercase tracking-widest2 border-b border-agm-grey-light pb-1 text-agm-charcoal group-hover:border-agm-red group-hover:text-agm-red group-hover:gap-3 transition-all duration-500">
        Explore Project
        <span className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">
          →
        </span>
      </span>
    </a>
  );
}
