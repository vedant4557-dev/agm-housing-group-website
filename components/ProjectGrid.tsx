import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import SectionLabel from "./SectionLabel";

export default function ProjectGrid() {
  return (
    <section id="projects" className="max-w-8xl mx-auto px-6 md:px-10 py-24 md:py-36">
      <div className="max-w-2xl mb-14 md:mb-20">
        <SectionLabel>Our Projects</SectionLabel>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight">
          Two addresses. Each with its own story.
        </h2>
      </div>
      <div className="grid md:grid-cols-2 gap-x-10 gap-y-16">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
