import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="relative overflow-hidden bg-[#8b7355] px-6 py-24 text-white lg:px-8 lg:py-32">
      {/* Decorative circle */}
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full border border-white/15" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-white/60">
            Start Your Journey
          </p>

          <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
            Let's create a space
            <span className="block font-serif italic font-normal">
              that feels like you.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Whether you're building your dream home or transforming an
            existing space, we'd love to hear your story and bring your vision
            to life.
          </p>

          <Link
            to="/contact"
            className="group mt-10 inline-flex items-center gap-3 bg-white px-7 py-4 text-sm font-medium text-[#292722] transition-all duration-300 hover:bg-[#292722] hover:text-white"
          >
            Start a Conversation

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;