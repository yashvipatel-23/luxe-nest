import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

import project1 from "../../assets/images/project1.jpg";
import project2 from "../../assets/images/project2.jpg";
import project3 from "../../assets/images/project3.jpg";
import project4 from "../../assets/images/project4.jpg";

const galleryImages = [
  {
    image: project1,
    title: "The Beige Residence",
    category: "Living Room",
  },
  {
    image: project2,
    title: "Serene Bedroom",
    category: "Bedroom",
  },
  {
    image: project3,
    title: "Modern Culinary",
    category: "Kitchen",
  },
  {
    image: project4,
    title: "The Creative Office",
    category: "Office",
  },
];

const InteriorGallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  };

  return (
    <>
      {/* Gallery Section */}
      <section className="bg-[#f7f5f0] px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">

          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#8b7355]">
                Our Spaces
              </p>

              <h2 className="max-w-2xl text-4xl font-medium tracking-[-0.04em] text-[#292722] sm:text-5xl lg:text-6xl">
                Designed for the way
                <span className="block font-serif italic font-normal">
                  you live.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#292722]/50">
              A glimpse into some of our thoughtfully designed interiors,
              created around comfort, character and timeless beauty.
            </p>
          </motion.div>

          {/* Gallery */}
          <div className="grid gap-5 md:grid-cols-2">

            {galleryImages.map((item, index) => (
              <motion.button
                key={item.title}
                type="button"
                onClick={() => setSelectedIndex(index)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="group relative block w-full overflow-hidden text-left"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e4dc]">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/30" />

                  {/* Open icon */}
                  <div className="absolute right-5 top-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-[#292722] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={18} />
                  </div>

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 translate-y-3 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/70">
                      {item.category}
                    </p>

                    <h3 className="text-xl font-medium text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.button>
            ))}

          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
            onClick={closeLightbox}
          >

            {/* Close */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#292722] transition-transform duration-300 hover:scale-105"
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>

            {/* Previous */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#292722] transition-transform duration-300 hover:scale-105 sm:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#292722] transition-transform duration-300 hover:scale-105 sm:right-8"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] max-w-6xl"
            >
              <img
                src={galleryImages[selectedIndex].image}
                alt={galleryImages[selectedIndex].title}
                className="max-h-[80vh] max-w-full object-contain"
              />

              <div className="mt-4 text-center text-white">
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/50">
                  {galleryImages[selectedIndex].category}
                </p>

                <h3 className="mt-2 text-xl font-medium">
                  {galleryImages[selectedIndex].title}
                </h3>

                <p className="mt-2 text-xs text-white/40">
                  {selectedIndex + 1} / {galleryImages.length}
                </p>
              </div>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default InteriorGallery;