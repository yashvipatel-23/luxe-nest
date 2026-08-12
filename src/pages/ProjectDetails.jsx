import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

const ease = [0.22, 1, 0.36, 1];

const ProjectDetails = () => {
  const { id } = useParams();

  const project = projects.find(
    (item) => String(item.id) === String(id)
  );

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5f0] px-6 text-[#292722] dark:bg-[#171613] dark:text-white">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
            Project Not Found
          </p>

          <h1 className="mt-4 text-4xl font-medium">
            This project doesn't exist.
          </h1>

          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 text-sm text-[#8b7355]"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#292722] transition-colors duration-500 dark:bg-[#171613] dark:text-[#f5f1e8]">

      {/* Hero */}
      <section className="px-6 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-44">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <Link
              to="/projects"
              className="group mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#292722]/50 transition-colors hover:text-[#8b7355] dark:text-white/50"
            >
              <ArrowLeft
                size={15}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to Projects
            </Link>

            <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
              {project.category}
            </p>

            <h1 className="mt-5 max-w-5xl text-5xl font-medium tracking-[-0.05em] sm:text-6xl lg:text-8xl">
              {project.title}
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#292722]/55 dark:text-white/50 sm:text-base">
              {project.description}
            </p>
          </motion.div>

        </div>
      </section>

      {/* Project Image */}
      <section className="px-6 pb-20 lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease }}
            className="overflow-hidden"
          >
            <motion.img
              src={project.image}
              alt={project.title}
              className="h-[55vh] w-full object-cover sm:h-[65vh] lg:h-[75vh]"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.8, ease }}
            />
          </motion.div>

        </div>
      </section>

      {/* Project Information */}
      <section className="px-6 pb-24 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_2fr]">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
              Project Information
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className="border-t border-[#292722]/10 dark:border-white/10"
          >

            <div className="flex items-center justify-between border-b border-[#292722]/10 py-6 dark:border-white/10">
              <span className="text-sm text-[#292722]/40 dark:text-white/40">
                Category
              </span>

              <span className="text-sm">
                {project.category}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-[#292722]/10 py-6 dark:border-white/10">
              <span className="text-sm text-[#292722]/40 dark:text-white/40">
                Location
              </span>

              <span className="text-sm">
                {project.location}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-[#292722]/10 py-6 dark:border-white/10">
              <span className="text-sm text-[#292722]/40 dark:text-white/40">
                Year
              </span>

              <span className="text-sm">
                {project.year}
              </span>
            </div>

          </motion.div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#292722] px-6 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto max-w-5xl text-center">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#b59a78]">
              Start Your Project
            </p>

            <h2 className="mt-5 text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Love this style?
              <span className="block font-serif italic font-normal text-[#b59a78]">
                Let's create yours.
              </span>
            </h2>

            <Link
              to="/contact"
              className="group mt-9 inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#b59a78]"
            >
              Start a Project

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

        </div>
      </section>

    </main>
  );
};

export default ProjectDetails;