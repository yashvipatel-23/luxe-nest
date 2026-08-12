import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Quote,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

import { projects } from "../data/projects";
import ProjectCard from "../components/ui/ProjectCard";

const testimonials = [
  {
    quote:
      "LuxeNest completely transformed our home. Every detail feels thoughtful, elegant and personal.",
    name: "Aarav & Meera",
    role: "Residential Client",
  },
  {
    quote:
      "The team understood our vision perfectly and turned it into a space that feels both beautiful and practical.",
    name: "Rohan Shah",
    role: "Commercial Client",
  },
  {
    quote:
      "From the first consultation to the final details, the entire experience was effortless.",
    name: "Kavya Patel",
    role: "Homeowner",
  },
];

const services = [
  {
    number: "01",
    title: "Residential Design",
    text: "Personalized interiors designed around the way you live.",
  },
  {
    number: "02",
    title: "Commercial Design",
    text: "Refined workspaces created to inspire people and reflect your brand.",
  },
  {
    number: "03",
    title: "Modular Kitchen",
    text: "Functional kitchens combining intelligent storage with timeless design.",
  },
  {
    number: "04",
    title: "Interior Consultation",
    text: "Expert guidance for creating a space you truly love.",
  },
];

const stats = [
  ["50+", "Projects Completed"],
  ["8+", "Years Experience"],
  ["30+", "Happy Clients"],
  ["5", "Design Services"],
];

const whyUs = [
  {
    title: "Personalized Design",
    text: "Every project is developed around your lifestyle, preferences and personal story.",
  },
  {
    title: "Timeless Aesthetics",
    text: "We create spaces that remain elegant and relevant beyond temporary design trends.",
  },
  {
    title: "Attention to Detail",
    text: "From materials and lighting to furniture and finishes, every element is carefully considered.",
  },
];

const ease = [0.22, 1, 0.36, 1];

const Home = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((current) =>
        current === testimonials.length - 1 ? 0 : current + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#292722] transition-colors duration-500 dark:bg-[#171613] dark:text-[#f5f1e8]">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative min-h-screen overflow-hidden bg-[#292722] text-white">

        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease }}
          className="absolute inset-0"
        >
          <img
            src="/images/herointerior-1.jpg"
            alt="Luxury interior"
            className="h-full w-full object-cover opacity-70"
          />

          <div className="absolute inset-0 bg-black/45" />
        </motion.div>

        <div className="relative z-10 flex min-h-screen items-end px-6 pb-12 pt-32 lg:px-8 lg:pb-16">
          <div className="mx-auto w-full max-w-7xl">

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease }}
              className="max-w-5xl"
            >

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="mb-6 text-xs uppercase tracking-[0.3em] text-white/60"
              >
                Interior Design Studio
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.9, ease }}
                className="text-5xl font-medium tracking-[-0.05em] sm:text-6xl lg:text-8xl xl:text-9xl"
              >
                Spaces that
                <span className="block font-serif italic font-normal text-[#d0b28b]">
                  tell your story.
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.8 }}
                className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
              >

                <p className="max-w-md text-sm leading-7 text-white/60 sm:text-base">
                  Thoughtful interiors designed around your lifestyle,
                  personality and the way you want to experience your space.
                </p>

                <Link
                  to="/projects"
                  className="group flex w-fit items-center gap-3 border border-white/30 px-6 py-4 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white hover:text-[#292722]"
                >
                  Explore Our Designs

                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

              </motion.div>

            </motion.div>

          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 right-8 z-10 hidden items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/40 lg:flex"
        >
          Scroll to explore
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ArrowDown size={14} />
          </motion.div>
        </motion.div>

      </section>

      {/* =====================================================
          INTRO
      ===================================================== */}
      <section className="px-6 py-24 transition-colors duration-500 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-24">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
              The LuxeNest Approach
            </p>

            <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Designed for living,
              <span className="block font-serif italic font-normal">
                not just looking.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="flex items-end"
          >
            <p className="max-w-xl text-sm leading-8 text-[#292722]/55 dark:text-white/55 sm:text-base">
              We believe the best interiors are a reflection of the people
              who inhabit them. Our designs combine timeless aesthetics,
              thoughtful functionality and carefully considered details to
              create spaces that feel naturally yours.
            </p>
          </motion.div>

        </div>
      </section>

      {/* =====================================================
          FEATURED PROJECTS
      ===================================================== */}
      <section className="px-6 pb-24 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease }}
            className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
                Selected Work
              </p>

              <h2 className="mt-4 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
                Featured Projects
              </h2>
            </div>

            <Link
              to="/projects"
              className="group flex w-fit items-center gap-2 text-sm text-[#292722]/60 transition-colors hover:text-[#8b7355] dark:text-white/60"
            >
              View all projects

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

          </motion.div>

          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">

            {projects.slice(0, 4).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease,
                }}
                whileHover={{ y: -6 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          SERVICES
      ===================================================== */}
      <section className="bg-white px-6 py-24 transition-colors duration-500 dark:bg-[#211f1b] lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
                What We Do
              </p>

              <h2 className="mt-5 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
                Our expertise,
                <span className="block font-serif italic font-normal">
                  your vision.
                </span>
              </h2>

              <Link
                to="/services"
                className="group mt-8 inline-flex items-center gap-2 text-sm text-[#292722]/60 transition-colors hover:text-[#8b7355] dark:text-white/60"
              >
                Explore services

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            <div className="divide-y divide-[#292722]/10 border-t border-[#292722]/10 dark:divide-white/10 dark:border-white/10">

              {services.map((service, index) => (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease,
                  }}
                  whileHover={{ x: 6 }}
                  className="group grid gap-5 py-7 sm:grid-cols-[70px_1fr]"
                >

                  <span className="text-xs tracking-[0.2em] text-[#8b7355]">
                    {service.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-medium transition-colors group-hover:text-[#8b7355]">
                      {service.title}
                    </h3>

                    <p className="mt-2 max-w-lg text-sm leading-7 text-[#292722]/50 dark:text-white/50">
                      {service.text}
                    </p>
                  </div>

                </motion.div>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          STATISTICS
      ===================================================== */}
      <section className="px-6 py-24 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 border-y border-[#292722]/10 py-12 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-4">

            {stats.map(([number, label], index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease,
                }}
                whileHover={{ y: -4 }}
              >
                <p className="text-4xl font-medium tracking-[-0.04em]">
                  {number}
                </p>

                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#292722]/40 dark:text-white/40">
                  {label}
                </p>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          WHY US
      ===================================================== */}
      <section className="bg-[#292722] px-6 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease }}
            className="mb-16"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#b59a78]">
              Why LuxeNest
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              The details make
              <span className="block font-serif italic font-normal text-white/70">
                the difference.
              </span>
            </h2>
          </motion.div>

          <div className="grid gap-10 md:grid-cols-3">

            {whyUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease,
                }}
                whileHover={{ y: -8 }}
                className="border-t border-white/10 pt-7"
              >

                <motion.span
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b59a78]/40 text-[#b59a78]"
                >
                  <Check size={15} />
                </motion.span>

                <h3 className="mt-6 text-xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/40">
                  {item.text}
                </p>

              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          TESTIMONIALS
      ===================================================== */}
      <section className="bg-[#eeeae2] px-6 py-24 transition-colors duration-500 dark:bg-[#292722] lg:px-8 lg:py-32">
        <div className="mx-auto max-w-5xl text-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Quote
              size={35}
              strokeWidth={1}
              className="mx-auto text-[#8b7355]"
            />
          </motion.div>

          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-[#8b7355]">
            Client Stories
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.5, ease }}
              className="mt-10"
            >

              <p className="text-2xl leading-relaxed tracking-[-0.02em] sm:text-3xl lg:text-4xl">
                “{testimonials[activeTestimonial].quote}”
              </p>

              <div className="mt-8">
                <p className="text-sm font-medium">
                  {testimonials[activeTestimonial].name}
                </p>

                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#292722]/40 dark:text-white/40">
                  {testimonials[activeTestimonial].role}
                </p>
              </div>

            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex justify-center gap-3">

            {testimonials.map((testimonial, index) => (
              <motion.button
                key={testimonial.name}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveTestimonial(index)}
                aria-label={`Show testimonial ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeTestimonial === index
                    ? "w-8 bg-[#8b7355]"
                    : "w-2 bg-[#292722]/20 hover:bg-[#8b7355]/50 dark:bg-white/20"
                }`}
              />
            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          GALLERY
      ===================================================== */}
      <section className="px-6 pb-24 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className="mb-10"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
              Inspiration
            </p>

            <h2 className="mt-4 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
              Our World
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.05,
                  ease,
                }}
                whileHover={{ scale: 0.985 }}
                className={`group cursor-pointer overflow-hidden ${
                  index === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                onClick={() => setSelectedProject(project)}
              >

                <div className="relative aspect-square overflow-hidden bg-[#e8e4dc] md:aspect-auto md:h-full">

                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.7, ease }}
                  />

                  <div className="absolute inset-0 flex items-end bg-black/0 p-5 transition-all duration-500 group-hover:bg-black/30">

                    <div className="translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">

                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">
                        {project.category}
                      </p>

                      <h3 className="mt-1 text-lg text-white">
                        {project.title}
                      </h3>

                    </div>

                  </div>

                </div>

              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="bg-[#292722] px-6 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl text-center">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease }}
          >

            <p className="text-xs uppercase tracking-[0.3em] text-[#b59a78]">
              Begin Your Journey
            </p>

            <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              Let's create a space
              <span className="block font-serif italic font-normal text-[#b59a78]">
                that feels like you.
              </span>
            </h2>

            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#b59a78] hover:text-white"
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

      {/* =====================================================
          PROJECT LIGHTBOX
      ===================================================== */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
            onClick={() => setSelectedProject(null)}
          >

            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setSelectedProject(null)}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#292722] transition-transform duration-300 hover:scale-105"
              aria-label="Close project preview"
            >
              <X size={20} />
            </motion.button>

            {/* Previous */}
            <button
              onClick={(e) => {
                e.stopPropagation();

                const currentIndex = projects.findIndex(
                  (project) => project.id === selectedProject.id
                );

                const previousIndex =
                  currentIndex === 0
                    ? projects.length - 1
                    : currentIndex - 1;

                setSelectedProject(projects[previousIndex]);
              }}
              className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#292722] transition-all duration-300 hover:bg-white sm:left-8"
              aria-label="Previous project"
            >
              <ArrowLeft size={18} />
            </button>

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();

                const currentIndex = projects.findIndex(
                  (project) => project.id === selectedProject.id
                );

                const nextIndex =
                  currentIndex === projects.length - 1
                    ? 0
                    : currentIndex + 1;

                setSelectedProject(projects[nextIndex]);
              }}
              className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#292722] transition-all duration-300 hover:bg-white sm:right-8"
              aria-label="Next project"
            >
              <ArrowRight size={18} />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="relative flex max-h-[90vh] max-w-6xl flex-col overflow-hidden bg-[#f7f5f0] dark:bg-[#211f1b] lg:flex-row"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="h-[50vh] w-full lg:h-[75vh] lg:w-[70%]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex w-full flex-col justify-center p-7 sm:p-10 lg:w-[30%]">

                <p className="text-[10px] uppercase tracking-[0.25em] text-[#8b7355]">
                  {selectedProject.category}
                </p>

                <h2 className="mt-4 text-3xl font-medium tracking-[-0.04em]">
                  {selectedProject.title}
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#292722]/50 dark:text-white/50">
                  {selectedProject.description}
                </p>

                <div className="mt-8 border-t border-[#292722]/10 pt-6 dark:border-white/10">

                  <div className="flex justify-between text-sm">
                    <span className="text-[#292722]/40 dark:text-white/40">
                      Location
                    </span>

                    <span className="text-[#292722]/70 dark:text-white/70">
                      {selectedProject.location}
                    </span>
                  </div>

                  <div className="mt-4 flex justify-between text-sm">
                    <span className="text-[#292722]/40 dark:text-white/40">
                      Year
                    </span>

                    <span className="text-[#292722]/70 dark:text-white/70">
                      {selectedProject.year}
                    </span>
                  </div>

                </div>

                <Link
                  to={`/projects/${selectedProject.id}`}
                  onClick={() => setSelectedProject(null)}
                  className="group mt-8 inline-flex w-fit items-center gap-2 text-sm text-[#8b7355]"
                >
                  View project details

                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

              </div>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
};

export default Home;