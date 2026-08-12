import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Home,
  Building2,
  ChefHat,
  BedDouble,
  Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    number: "01",
    icon: Home,
    title: "Residential Design",
    description:
      "Personalized homes designed around your lifestyle, personality, and everyday needs.",
    features: [
      "Complete Home Interiors",
      "Living & Dining Spaces",
      "Space Planning",
      "Furniture & Styling",
    ],
  },
  {
    number: "02",
    icon: Building2,
    title: "Commercial Design",
    description:
      "Professional and inspiring environments designed to reflect your brand and support your business.",
    features: [
      "Office Interiors",
      "Retail Spaces",
      "Reception Areas",
      "Workspace Planning",
    ],
  },
  {
    number: "03",
    icon: ChefHat,
    title: "Modular Kitchen",
    description:
      "Beautiful and highly functional kitchens with intelligent storage and timeless finishes.",
    features: [
      "Modular Cabinets",
      "Storage Solutions",
      "Countertop Planning",
      "Lighting Design",
    ],
  },
  {
    number: "04",
    icon: BedDouble,
    title: "Bedroom Design",
    description:
      "Calm and comfortable bedrooms designed to create a personal retreat within your home.",
    features: [
      "Master Bedrooms",
      "Kids Bedrooms",
      "Wardrobe Design",
      "Lighting & Decor",
    ],
  },
  {
    number: "05",
    icon: Lightbulb,
    title: "Interior Consultation",
    description:
      "Expert guidance to help you make confident decisions about your interior project.",
    features: [
      "Design Direction",
      "Material Selection",
      "Colour Consultation",
      "Furniture Guidance",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    text: "We begin by understanding your lifestyle, requirements, preferences and vision.",
  },
  {
    number: "02",
    title: "Design",
    text: "Our team develops thoughtful concepts, layouts, materials and visual direction.",
  },
  {
    number: "03",
    title: "Refine",
    text: "We work together to refine every detail until the design feels completely right.",
  },
  {
    number: "04",
    title: "Deliver",
    text: "We bring the approved design to life with attention to quality and finishing.",
  },
];

const ease = [0.22, 1, 0.36, 1];

const Services = () => {
  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#292722] dark:bg-[#171613] dark:text-[#f5f1e8]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#292722] px-6 pb-24 pt-40 text-white lg:px-8 lg:pb-32 lg:pt-48">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="max-w-5xl"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#b59a78]">
              Our Services
            </p>

            <h1 className="mt-6 text-5xl font-medium tracking-[-0.05em] sm:text-6xl lg:text-8xl">
              Design that works
              <span className="block font-serif italic font-normal text-[#d0b28b]">
                beautifully.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-sm leading-8 text-white/60 sm:text-base">
              From complete home interiors to focused design consultations,
              we create thoughtful spaces that balance beauty, functionality
              and individuality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className="mb-14 max-w-3xl"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
              What We Offer
            </p>

            <h2 className="mt-5 text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Spaces designed
              <span className="block font-serif italic font-normal">
                around you.
              </span>
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.08,
                    ease,
                  }}
                  whileHover={{ y: -8 }}
                  className={`group border border-[#292722]/10 bg-white p-8 transition-all duration-500 hover:shadow-xl dark:border-white/10 dark:bg-[#211f1b] lg:p-10 ${
                    index === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#8b7355]/30 text-[#8b7355] transition-all duration-300 group-hover:bg-[#8b7355] group-hover:text-white">
                      <Icon size={21} strokeWidth={1.4} />
                    </div>

                    <span className="text-xs tracking-[0.2em] text-[#8b7355]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-2xl font-medium tracking-[-0.03em]">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[#292722]/55 dark:text-white/50">
                    {service.description}
                  </p>

                  <div className="mt-7 grid gap-3 border-t border-[#292722]/10 pt-6 dark:border-white/10 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm text-[#292722]/65 dark:text-white/60"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8b7355]" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="group/link mt-8 inline-flex items-center gap-2 text-sm text-[#8b7355]"
                  >
                    Discuss your project
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-white px-6 py-24 dark:bg-[#211f1b] lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
                Our Process
              </p>

              <h2 className="mt-5 text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                From idea
                <span className="block font-serif italic font-normal">
                  to reality.
                </span>
              </h2>

              <p className="mt-7 max-w-md text-sm leading-7 text-[#292722]/55 dark:text-white/50">
                A simple, collaborative process that keeps your vision at the
                centre of every decision.
              </p>
            </motion.div>

            <div className="divide-y divide-[#292722]/10 border-t border-[#292722]/10 dark:divide-white/10 dark:border-white/10">
              {process.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease,
                  }}
                  whileHover={{ x: 6 }}
                  className="grid gap-5 py-7 sm:grid-cols-[70px_1fr]"
                >
                  <span className="text-xs tracking-[0.2em] text-[#8b7355]">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-medium">{item.title}</h3>

                    <p className="mt-2 max-w-lg text-sm leading-7 text-[#292722]/50 dark:text-white/50">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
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
              Have a Project in Mind?
            </p>

            <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              Let's design something
              <span className="block font-serif italic font-normal text-[#b59a78]">
                extraordinary.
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
    </main>
  );
};

export default Services;