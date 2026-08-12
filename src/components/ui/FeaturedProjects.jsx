import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";

const FeaturedProjects = () => {
  const featuredProjects = projects.slice(0, 4);

  return (
    <section className="bg-[#f8f6f1] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#8b7355]" />

              <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#8b7355]">
                Selected Works
              </span>
            </div>

            <h2 className="max-w-2xl text-4xl font-medium tracking-[-0.04em] text-[#292722] sm:text-5xl lg:text-6xl">
              Spaces designed
              <span className="font-serif italic font-normal">
                {" "}
                with intention.
              </span>
            </h2>
          </div>

          <Link
            to="/projects"
            className="group flex w-fit items-center gap-2 border-b border-[#292722]/30 pb-2 text-sm text-[#292722] transition-colors hover:border-[#8b7355] hover:text-[#8b7355]"
          >
            View all projects

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;