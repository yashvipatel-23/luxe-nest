import { useState } from "react";
import { motion } from "framer-motion";

import { projects, categories } from "../data/projects";
import ProjectCard from "../components/ui/ProjectCard";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <main className="min-h-screen bg-[#f7f5f0]">

      {/* Hero */}
      <section className="px-6 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-44">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#8b7355]">
              Our Portfolio
            </p>

            <h1 className="text-5xl font-medium tracking-[-0.05em] text-[#292722] sm:text-6xl lg:text-8xl">
              Spaces with
              <span className="block font-serif italic font-normal">
                a story.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-7 text-[#292722]/55 sm:text-base">
              Explore a collection of interiors thoughtfully designed around
              the people, lifestyles and stories behind each space.
            </p>
          </motion.div>

        </div>
      </section>

      {/* Projects */}
      <section className="px-6 pb-24 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl">

          {/* Filters */}
          <div className="mb-12 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`border px-5 py-3 text-xs uppercase tracking-[0.15em] transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#292722] bg-[#292722] text-white"
                    : "border-[#292722]/15 text-[#292722]/60 hover:border-[#8b7355] hover:text-[#8b7355]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <motion.div
            layout
            className="grid gap-x-6 gap-y-14 md:grid-cols-2"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

    </main>
  );
};

export default Projects;