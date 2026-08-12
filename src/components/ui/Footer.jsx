import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  ArrowUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const serviceLinks = [
  "Residential Design",
  "Commercial Design",
  "Modular Kitchen",
  "Bedroom Design",
  "Interior Consultation",
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-[#292722]/10 bg-[#f7f5f0] px-5 pb-6 pt-16 text-[#292722] transition-colors duration-300 dark:border-white/10 dark:bg-[#292722] dark:text-white sm:px-6 sm:pt-20 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* =========================
            MAIN FOOTER
        ========================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="grid gap-12 border-b border-[#292722]/10 pb-12 dark:border-white/10 sm:gap-14 sm:pb-16 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr]"
        >

          {/* =========================
              BRAND
          ========================= */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/"
              className="inline-block"
              aria-label="LuxeNest Home"
            >
              <div className="text-3xl font-medium tracking-[-0.04em]">
                Luxe
                <span className="font-serif italic text-[#8b7355] dark:text-[#b59a78]">
                  Nest
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#292722]/55 dark:text-white/45 sm:mt-6">
              Creating thoughtful, timeless interiors where design meets the
              way you live.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3 sm:mt-7">
              {[
                { label: "Instagram", text: "IG" },
                { label: "Facebook", text: "f" },
                { label: "Pinterest", text: "P" },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    scale: 1.08,
                    y: -3,
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#292722]/10 text-xs font-medium transition-all duration-300 hover:border-[#8b7355] hover:bg-[#8b7355] hover:text-white dark:border-white/10 dark:hover:border-[#b59a78] dark:hover:bg-[#b59a78]"
                >
                  {social.text}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* =========================
              EXPLORE
          ========================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
          >
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#292722]/40 dark:text-white/40 sm:mb-6 sm:text-xs">
              Explore
            </h3>

            <div className="flex flex-col gap-3 text-sm sm:gap-4">
              {footerLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.06,
                  }}
                >
                  <Link
                    to={link.path}
                    className="group inline-flex items-center text-[#292722]/65 transition-colors duration-300 hover:text-[#8b7355] dark:text-white/65 dark:hover:text-[#b59a78]"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {link.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* =========================
              SERVICES
          ========================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#292722]/40 dark:text-white/40 sm:mb-6 sm:text-xs">
              Services
            </h3>

            <div className="flex flex-col gap-3 text-sm text-[#292722]/55 dark:text-white/55 sm:gap-4">
              {serviceLinks.map((service, index) => (
                <motion.span
                  key={service}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.06,
                  }}
                  className="transition-colors duration-300 hover:text-[#8b7355] dark:hover:text-[#b59a78]"
                >
                  {service}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* =========================
              CONTACT
          ========================= */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.3,
            }}
          >
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#292722]/40 dark:text-white/40 sm:mb-6 sm:text-xs">
              Get In Touch
            </h3>

            <div className="space-y-4 sm:space-y-5">

              {/* Email */}
              <a
                href="mailto:hello@luxenest.com"
                className="group flex items-start gap-3 text-sm text-[#292722]/60 transition-colors duration-300 hover:text-[#8b7355] dark:text-white/60 dark:hover:text-[#b59a78]"
              >
                <Mail
                  size={17}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 transition-transform duration-300 group-hover:scale-110"
                />
                <span className="break-all sm:break-normal">
                  hello@luxenest.com
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:+919876543210"
                className="group flex items-start gap-3 text-sm text-[#292722]/60 transition-colors duration-300 hover:text-[#8b7355] dark:text-white/60 dark:hover:text-[#b59a78]"
              >
                <Phone
                  size={17}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 transition-transform duration-300 group-hover:scale-110"
                />
                <span>+91 98765 43210</span>
              </a>

              {/* Location */}
              <p className="max-w-xs text-sm leading-6 text-[#292722]/40 dark:text-white/40">
                Surat, Gujarat, India
              </p>

              {/* Consultation */}
              <Link
                to="/contact"
                className="group inline-flex min-h-10 items-center gap-2 pt-1 text-sm text-[#8b7355] dark:text-[#b59a78]"
              >
                <span>Book a consultation</span>

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* =========================
            BOTTOM FOOTER
        ========================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="flex flex-col gap-5 py-6 text-[10px] uppercase tracking-[0.15em] text-[#292722]/30 dark:text-white/30 sm:flex-row sm:items-center sm:justify-between sm:py-7"
        >
          <p>
            © 2026 LuxeNest Interiors. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <span className="cursor-pointer transition-colors hover:text-[#292722]/60 dark:hover:text-white/60">
              Privacy Policy
            </span>

            <span className="cursor-pointer transition-colors hover:text-[#292722]/60 dark:hover:text-white/60">
              Terms
            </span>

            {/* Back To Top */}
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{
                scale: 1.08,
                y: -2,
              }}
              whileTap={{ scale: 0.95 }}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#292722]/10 transition-all duration-300 hover:border-[#8b7355] hover:bg-[#8b7355] hover:text-white dark:border-white/10 dark:hover:border-[#b59a78] dark:hover:bg-[#b59a78]"
            >
              <ArrowUp size={15} />
            </motion.button>
          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;