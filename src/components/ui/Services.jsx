import { motion } from "framer-motion";
import {
  Home,
  Building2,
  CookingPot,
  BedDouble,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Residential Design",
    description:
      "Thoughtfully designed homes that reflect your personality, lifestyle, and everyday needs.",
    icon: Home,
  },
  {
    number: "02",
    title: "Commercial Design",
    description:
      "Sophisticated commercial spaces designed to strengthen your brand and create memorable experiences.",
    icon: Building2,
  },
  {
    number: "03",
    title: "Modular Kitchen",
    description:
      "Functional and elegant kitchens combining smart storage, premium materials, and modern aesthetics.",
    icon: CookingPot,
  },
  {
    number: "04",
    title: "Bedroom Design",
    description:
      "Calm and comfortable bedrooms created with thoughtful layouts, lighting, colours, and textures.",
    icon: BedDouble,
  },
  {
    number: "05",
    title: "Interior Consultation",
    description:
      "Expert guidance to help you make confident decisions about your space, materials, and design direction.",
    icon: MessageCircle,
  },
];

const Services = () => {
  return (
    <section className="bg-[#292722] px-6 py-24 text-white lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#b59a78]" />

            <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#b59a78]">
              What We Do
            </span>
          </div>

          <h2 className="text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Design that works
            <span className="font-serif italic font-normal text-[#b59a78]">
              {" "}
              beautifully.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            From complete home transformations to individual spaces, we create
            interiors that feel considered, personal, and timeless.
          </p>
        </motion.div>

        {/* Services */}
        <div className="border-t border-white/15">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="group border-b border-white/15"
              >
                <div className="grid items-center gap-6 py-8 md:grid-cols-[80px_80px_1fr_50px] md:py-10">
                  {/* Number */}
                  <span className="text-xs tracking-[0.2em] text-white/35">
                    {service.number}
                  </span>

                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 transition-all duration-500 group-hover:border-[#b59a78] group-hover:bg-[#b59a78]">
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="text-white/70 transition-colors duration-500 group-hover:text-[#292722]"
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-white/45 transition-colors duration-500 group-hover:text-white/65">
                      {service.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="hidden md:flex">
                    <ArrowUpRight
                      size={22}
                      className="text-white/30 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b59a78]"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;