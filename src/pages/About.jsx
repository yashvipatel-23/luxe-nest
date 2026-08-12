import { motion } from "framer-motion";
import {
ArrowUpRight,
Check,
Sparkles,
Users,
Target,
Heart,
} from "lucide-react";
import { Link } from "react-router-dom";

const values = [
{
icon: Heart,
title: "Personalized Design",
text: "Every space is designed around your lifestyle, personality, and individual needs.",
},
{
icon: Sparkles,
title: "Timeless Aesthetics",
text: "We create interiors that remain elegant and beautiful beyond temporary trends.",
},
{
icon: Target,
title: "Purposeful Spaces",
text: "Every element has a purpose, combining functionality with refined aesthetics.",
},
{
icon: Users,
title: "Client First",
text: "We collaborate closely with our clients from the first idea to the final detail.",
},
];

const philosophyPoints = [
"Thoughtful space planning",
"Premium material selection",
"Functional and practical layouts",
"Attention to every finishing detail",
];

const stats = [
["50+", "Projects Completed"],
["8+", "Years Experience"],
["30+", "Happy Clients"],
["5", "Design Services"],
];

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
hidden: { opacity: 0, y: 35 },
visible: {
opacity: 1,
y: 0,
transition: {
duration: 0.75,
ease,
},
},
};

const About = () => {
return (
<main className="min-h-screen overflow-hidden bg-[#f7f5f0] text-[#292722] transition-colors duration-500 dark:bg-[#171613] dark:text-[#f5f1e8]">

  {/* =====================================================
      HERO
  ===================================================== */}
  <section className="relative overflow-hidden bg-[#292722] px-5 pb-20 pt-32 text-white sm:px-6 sm:pb-24 sm:pt-36 lg:px-8 lg:pb-32 lg:pt-48">

    {/* Decorative background */}
    <motion.div
      initial={{ opacity: 0, scale: 1.08 }}
      animate={{ opacity: 0.25, scale: 1 }}
      transition={{ duration: 1.5, ease }}
      className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[#8b7355] blur-3xl sm:h-96 sm:w-96"
    />

    <div className="relative mx-auto max-w-7xl">

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
        className="max-w-5xl"
      >
        <motion.p
          variants={fadeUp}
          className="text-[10px] uppercase tracking-[0.25em] text-[#b59a78] sm:text-xs sm:tracking-[0.3em]"
        >
          About LuxeNest
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-6xl lg:text-8xl"
        >
          Designing spaces
          <span className="block font-serif italic font-normal text-[#d0b28b]">
            with meaning.
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-7 max-w-2xl text-sm leading-7 text-white/60 sm:mt-8 sm:text-base sm:leading-8"
        >
          LuxeNest is an interior design studio creating thoughtful,
          sophisticated and functional spaces that reflect the people
          who live and work in them.
        </motion.p>
      </motion.div>

    </div>
  </section>

  {/* =====================================================
      INTRODUCTION
  ===================================================== */}
  <section className="px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
    <div className="mx-auto grid max-w-7xl gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-24">

      <motion.div
        initial={{ opacity: 0, x: -35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease }}
      >
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#8b7355] sm:text-xs sm:tracking-[0.3em]">
          Who We Are
        </p>

        <h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-0.04em] sm:mt-6 sm:text-5xl lg:text-6xl">
          More than interiors,
          <span className="block font-serif italic font-normal">
            we create experiences.
          </span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, delay: 0.1, ease }}
        className="space-y-5 sm:space-y-6"
      >
        <p className="text-sm leading-7 text-[#292722]/60 dark:text-white/60 sm:text-base sm:leading-8">
          At LuxeNest, we believe that a beautiful interior should do
          more than look good. It should feel right, function naturally,
          and tell a story about the people who inhabit it.
        </p>

        <p className="text-sm leading-7 text-[#292722]/60 dark:text-white/60 sm:text-base sm:leading-8">
          From residential homes to commercial environments, our approach
          combines thoughtful planning, refined materials, timeless
          aesthetics and attention to every detail.
        </p>

        <Link
          to="/contact"
          className="group inline-flex items-center gap-2 pt-1 text-sm text-[#8b7355] transition-colors duration-300 hover:text-[#b59a78]"
        >
          Start a conversation

          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </Link>
      </motion.div>

    </div>
  </section>

  {/* =====================================================
      IMAGE + STORY
  ===================================================== */}
  <section className="bg-white px-5 py-20 dark:bg-[#211f1b] sm:px-6 sm:py-24 lg:px-8 lg:py-32">
    <div className="mx-auto grid max-w-7xl gap-12 sm:gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease }}
        className="group overflow-hidden"
      >
        <motion.img
          src="/images/about-interior.jpg"
          alt="LuxeNest interior"
          className="h-[380px] w-full object-cover sm:h-[500px] lg:h-[650px]"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.8, ease }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease }}
      >
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#8b7355] sm:text-xs sm:tracking-[0.3em]">
          Our Philosophy
        </p>

        <h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">
          Beauty should have
          <span className="block font-serif italic font-normal">
            a purpose.
          </span>
        </h2>

        <p className="mt-6 text-sm leading-7 text-[#292722]/55 dark:text-white/55 sm:mt-8 sm:text-base sm:leading-8">
          Our design philosophy is rooted in simplicity, balance and
          individuality. We avoid creating spaces simply because they are
          fashionable. Instead, we focus on creating environments that
          feel personal and remain relevant for years.
        </p>

        <div className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
          {philosophyPoints.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease,
              }}
              whileHover={{ x: 5 }}
              className="flex items-center gap-3 sm:gap-4"
            >
              <motion.span
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8b7355]/30 text-[#8b7355]"
              >
                <Check size={14} />
              </motion.span>

              <span className="text-sm">
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

    </div>
  </section>

  {/* =====================================================
      VALUES
  ===================================================== */}
  <section className="px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
    <div className="mx-auto max-w-7xl">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease }}
        className="mb-10 sm:mb-14"
      >
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#8b7355] sm:text-xs sm:tracking-[0.3em]">
          What Matters To Us
        </p>

        <h2 className="mt-4 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
          The principles behind
          <span className="block font-serif italic font-normal">
            every project.
          </span>
        </h2>
      </motion.div>

      <div className="grid gap-px overflow-hidden border border-[#292722]/10 bg-[#292722]/10 dark:border-white/10 dark:bg-white/10 md:grid-cols-2">

        {values.map((value, index) => {
          const Icon = value.icon;

          return (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
                ease,
              }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              className="group bg-[#f7f5f0] p-7 transition-colors duration-300 hover:bg-[#eeeae2] dark:bg-[#171613] dark:hover:bg-[#211f1b] sm:p-8 lg:p-10"
            >
              <motion.div
                whileHover={{ scale: 1.12, rotate: 5 }}
                transition={{ duration: 0.3 }}
                className="w-fit"
              >
                <Icon
                  size={25}
                  strokeWidth={1.3}
                  className="text-[#8b7355]"
                />
              </motion.div>

              <h3 className="mt-6 text-lg font-medium sm:mt-7 sm:text-xl">
                {value.title}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-[#292722]/50 dark:text-white/50 sm:mt-4">
                {value.text}
              </p>
            </motion.div>
          );
        })}

      </div>
    </div>
  </section>

  {/* =====================================================
      STATS
  ===================================================== */}
  <section className="bg-[#292722] px-5 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-28">
    <div className="mx-auto max-w-7xl">

      <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">

        {stats.map(([number, label], index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              ease,
            }}
            whileHover={{ y: -5 }}
            className="border-t border-white/10 pt-6 sm:pt-7"
          >
            <motion.p
              whileHover={{ scale: 1.03 }}
              className="origin-left text-4xl font-medium tracking-[-0.04em] sm:text-5xl"
            >
              {number}
            </motion.p>

            <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/40 sm:mt-3 sm:text-xs sm:tracking-[0.2em]">
              {label}
            </p>
          </motion.div>
        ))}

      </div>
    </div>
  </section>

  {/* =====================================================
      CTA
  ===================================================== */}
  <section className="px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease }}
      className="mx-auto max-w-5xl text-center"
    >
      <p className="text-[10px] uppercase tracking-[0.25em] text-[#8b7355] sm:text-xs sm:tracking-[0.3em]">
        Let's Work Together
      </p>

      <h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl lg:text-7xl">
        Your space deserves
        <span className="block font-serif italic font-normal text-[#8b7355]">
          your story.
        </span>
      </h2>

      <Link
        to="/contact"
        className="group mt-8 inline-flex items-center gap-3 bg-[#292722] px-6 py-3.5 text-[10px] uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[#8b7355] sm:mt-10 sm:px-7 sm:py-4 sm:text-xs sm:tracking-[0.2em] dark:bg-white dark:text-[#292722] dark:hover:bg-[#b59a78]"
      >
        Start a Project

        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </Link>
    </motion.div>
  </section>

</main>

);
};

export default About;
