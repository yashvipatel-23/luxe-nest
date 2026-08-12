import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = ({ project }) => {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="group block"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e4dc]">

        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/20" />

        {/* Arrow */}
        <div className="absolute right-5 top-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-[#292722] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </div>
      </div>

      {/* Content */}
      <div className="mt-5 flex items-start justify-between gap-6">

        <div>
          <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#8b7355]">
            {project.category}
          </p>

          <h3 className="text-2xl font-medium tracking-[-0.03em] text-[#292722]">
            {project.title}
          </h3>

          <p className="mt-2 text-sm text-[#292722]/45">
            {project.location}
          </p>
        </div>

        <span className="pt-1 text-xs text-[#292722]/35">
          {project.year}
        </span>

      </div>
    </Link>
  );
};

export default ProjectCard;