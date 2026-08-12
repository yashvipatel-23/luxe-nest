import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Moon,
  Sun,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "next-themes";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* =========================
          NAVBAR
      ========================= */}
      <header className="fixed left-0 right-0 top-0 z-50 px-3 py-3 sm:px-4 sm:py-4 lg:px-8">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="
            mx-auto flex max-w-7xl items-center justify-between
            rounded-full border
            border-[#292722]/10 dark:border-white/10
            bg-[#f7f5f0]/90 dark:bg-[#1c1b19]/90
            px-4 py-2.5
            sm:px-5 sm:py-3
            text-[#292722] dark:text-white
            shadow-sm
            backdrop-blur-xl
            transition-all duration-300
          "
        >
          {/* =========================
              LOGO
          ========================= */}
          <Link
            to="/"
            onClick={closeMenu}
            className="
              shrink-0
              text-xl font-medium tracking-[-0.04em]
              transition-transform duration-300
              hover:scale-[1.02]
              sm:text-2xl
            "
          >
            Luxe
            <span className="font-serif italic text-[#8b7355] dark:text-[#b59a78]">
              Nest
            </span>
          </Link>

          {/* =========================
              DESKTOP NAVIGATION
          ========================= */}
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `group relative py-2 text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                    isActive
                      ? "text-[#8b7355] dark:text-[#b59a78]"
                      : "text-[#292722]/55 hover:text-[#8b7355] dark:text-white/60 dark:hover:text-[#b59a78]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    <motion.span
                      initial={false}
                      animate={{
                        width: isActive ? "100%" : "0%",
                        opacity: isActive ? 1 : 0,
                      }}
                      className="
                        absolute bottom-0 left-0 h-px
                        bg-[#8b7355]
                        dark:bg-[#b59a78]
                      "
                    />

                    {!isActive && (
                      <span
                        className="
                          absolute bottom-0 left-0 h-px w-0
                          bg-[#8b7355]
                          transition-all duration-300
                          group-hover:w-full
                          dark:bg-[#b59a78]
                        "
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* =========================
              DESKTOP RIGHT SIDE
          ========================= */}
          <div className="hidden items-center gap-3 md:flex">

            {/* Theme Toggle */}
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileHover={{ rotate: 10, scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              className="
                flex h-10 w-10 shrink-0 items-center justify-center
                rounded-full
                border border-[#292722]/10
                bg-transparent
                text-[#292722]
                transition-all duration-300
                hover:bg-[#292722]
                hover:text-white
                dark:border-white/10
                dark:text-white
                dark:hover:bg-white
                dark:hover:text-[#292722]
              "
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  >
                    <Sun size={17} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  >
                    <Moon size={17} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* CTA */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to="/contact"
                className="
                  group flex shrink-0 items-center gap-2
                  rounded-full
                  bg-[#292722]
                  px-5 py-3
                  text-xs uppercase tracking-[0.15em]
                  text-white
                  transition-all duration-300
                  hover:bg-[#8b7355]
                  dark:bg-white
                  dark:text-[#292722]
                  dark:hover:bg-[#8b7355]
                  dark:hover:text-white
                "
              >
                Let's Talk

                <ArrowUpRight
                  size={14}
                  className="
                    transition-transform duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </Link>
            </motion.div>
          </div>

          {/* =========================
              MOBILE CONTROLS
          ========================= */}
          <div className="flex shrink-0 items-center gap-1.5 md:hidden sm:gap-2">

            {/* Mobile Theme */}
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileTap={{ scale: 0.9 }}
              className="
                flex h-9 w-9 items-center justify-center
                rounded-full
                border border-[#292722]/10
                text-[#292722]
                transition-all duration-300
                hover:bg-[#292722]
                hover:text-white
                dark:border-white/10
                dark:text-white
                dark:hover:bg-white
                dark:hover:text-[#292722]
                sm:h-10 sm:w-10
              "
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="mobile-sun"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                  >
                    <Sun size={16} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="mobile-moon"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                  >
                    <Moon size={16} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Menu Button */}
            <motion.button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              whileTap={{ scale: 0.9 }}
              className="
                flex h-9 w-9 items-center justify-center
                rounded-full
                bg-[#292722]
                text-white
                transition-all duration-300
                hover:bg-[#8b7355]
                dark:bg-white
                dark:text-[#292722]
                dark:hover:bg-[#b59a78]
                sm:h-10 sm:w-10
              "
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span
                    key="close"
                    initial={{
                      rotate: -90,
                      opacity: 0,
                      scale: 0.7,
                    }}
                    animate={{
                      rotate: 0,
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      rotate: 90,
                      opacity: 0,
                      scale: 0.7,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{
                      rotate: 90,
                      opacity: 0,
                      scale: 0.7,
                    }}
                    animate={{
                      rotate: 0,
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      rotate: -90,
                      opacity: 0,
                      scale: 0.7,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.nav>
      </header>

      {/* =========================
          MOBILE MENU
      ========================= */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="fixed inset-0 z-30 bg-black/10 backdrop-blur-[2px] md:hidden"
            />

            {/* Menu */}
            <motion.div
              initial={{
                opacity: 0,
                y: -20,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -20,
                scale: 0.96,
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              className="
                fixed inset-x-3 top-[72px] z-40
                max-h-[calc(100vh-88px)]
                overflow-y-auto
                rounded-3xl
                border border-[#292722]/10
                bg-[#f7f5f0]
                p-5 shadow-2xl
                dark:border-white/10
                dark:bg-[#1c1b19]
                sm:inset-x-4
                sm:top-[82px]
                sm:p-6
                md:hidden
              "
            >
              {/* Navigation Links */}
              <div className="flex flex-col">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.06,
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `group flex min-h-14 items-center justify-between border-b border-[#292722]/10 py-4 text-base transition-colors dark:border-white/10 sm:min-h-16 sm:py-5 sm:text-lg ${
                          isActive
                            ? "text-[#8b7355] dark:text-[#b59a78]"
                            : "text-[#292722] hover:text-[#8b7355] dark:text-white dark:hover:text-[#b59a78]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.name}</span>

                          <ArrowUpRight
                            size={16}
                            className={`
                              transition-all duration-300
                              ${
                                isActive
                                  ? "translate-x-0 opacity-100"
                                  : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                              }
                            `}
                          />
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              {/* Mobile CTA */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.35,
                  duration: 0.3,
                }}
              >
                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="
                    group mt-5 flex min-h-12 w-full items-center
                    justify-center gap-2 rounded-full
                    bg-[#292722]
                    px-5 py-3.5
                    text-xs uppercase tracking-[0.15em]
                    text-white
                    transition-all duration-300
                    hover:bg-[#8b7355]
                    dark:bg-white
                    dark:text-[#292722]
                    dark:hover:bg-[#b59a78]
                    dark:hover:text-white
                    sm:mt-6 sm:min-h-14 sm:py-4
                  "
                >
                  Start a Project

                  <ArrowUpRight
                    size={15}
                    className="
                      transition-transform duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                    "
                  />
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;