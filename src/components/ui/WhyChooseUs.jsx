import { motion } from "framer-motion";
import {
  Sparkles,
  Ruler,
  Gem,
  Users,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    value: "10+",
    label: "Years Experience",
  },
  {
    value: "150+",
    label: "Projects Completed",
  },
  {
    value: "98%",
    label: "Client Satisfaction",
  },
  {
    value: "12",
    label: "Cities Served",
  },
];

const reasons = [
  {
    icon: Sparkles,
    title: "Thoughtful Design",
    description:
      "Every detail is carefully considered to create spaces that feel beautiful, personal, and functional.",
  },
  {
    icon: Ruler,
    title: "Tailored Solutions",
    description:
      "We design around your lifestyle, requirements, space, and budget rather than following a one-size-fits-all approach.",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    description:
      "From finishes to fixtures, we carefully select materials that combine quality, durability, and timeless appeal.",
  },
  {
    icon: Users,
    title: "Personal Approach",
    description:
      "We work closely with every client throughout the journey, from the first idea to the final detail.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#f8f6f1] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#8b7355]" />

            <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#8b7355]">
              Why LuxeNest
            </span>
          </div>

          <h2 className="text-4xl font-medium leading-tight tracking-[-0.04em] text-[#292722] sm:text-5xl lg:text-6xl">
            More than interiors.
            <span className="font-serif italic font-normal text-[#8b7355]">
              {" "}
              A way of living.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#292722]/55 sm:text-base">
            We believe exceptional interiors are created when thoughtful
            design meets your individual story. Our approach balances
            aesthetics, comfort, and functionality.
          </p>
        </motion.div>

        {/* Reasons */}
        <div className="grid border-t border-[#292722]/15 md:grid-cols-2">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group border-b border-[#292722]/15 py-10 md:px-8 md:py-12"
              >
                <div className="flex gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#292722]/15 transition-all duration-500 group-hover:border-[#8b7355] group-hover:bg-[#8b7355]">
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="text-[#8b7355] transition-colors duration-500 group-hover:text-white"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-medium text-[#292722] sm:text-2xl">
                      {reason.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-6 text-[#292722]/50">
                      {reason.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="ml-auto shrink-0 text-[#292722]/25 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8b7355]"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Statistics */}
        <div className="mt-20 grid grid-cols-2 border-y border-[#292722]/15 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="border-b border-[#292722]/15 px-4 py-8 text-center sm:px-6 lg:border-b-0 lg:border-r last:lg:border-r-0"
            >
              <div className="text-4xl font-medium tracking-[-0.04em] text-[#292722] sm:text-5xl">
                {stat.value}
              </div>

              <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#292722]/45 sm:text-xs">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;