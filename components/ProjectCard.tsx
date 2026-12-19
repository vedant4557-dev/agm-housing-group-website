
"use client";

import Image from "next/image";
import { Project } from "@/data/projects";
import { track } from "@/lib/analytics";

export default function ProjectCard({
  project
}: {
  project: Project;
}) {
  return (
    <a
      href={project.url}
      target={project.external ? "_blank" : undefined}
      rel={project.external ? "noopener noreferrer" : undefined}
      onClick={() =>
        track("project_view", {
          project: project.name,
          destination: project.url
        })
      }
      className="group block"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-agm-arch-grey">
        <Image
          src={project.image}
          alt={`${project.name} — ${project.category}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="mt-6">
        <h3 className="font-display text-3xl md:text-4xl group-hover:text-agm-red">
          {project.name}
        </h3>
        <p className="text-agm-grey text-xs uppercase tracking-widest2 mt-2">
          {project.location} · {project.category}
        </p>
      </div>

      <span className="inline-flex mt-5 text-sm uppercase tracking-widest2 border-b border-agm-grey-light pb-1">
        Explore Project →
      </span>
    </a>
  );
}
