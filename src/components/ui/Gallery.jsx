import { motion } from "framer-motion";
import { ArrowUpRight, Camera } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import project1 from "../../assets/images/project1.jpg";
import project2 from "../../assets/images/project2.jpg";
import project3 from "../../assets/images/project3.jpg";
import project4 from "../../assets/images/project4.jpg";

const galleryImages = [
  {
    id: 1,
    image: project1,
    title: "Warm Contemporary Living",
    category: "Living Room",
    className: "md:row-span-2",
  },
  {
    id: 2,
    image: project2,
    title: "Serene Bedroom",
    category: "Bedroom",
    className: "",
  },
  {
    id: 3,
    image: project3,
    title: "Modern Culinary Space",
    category: "Kitchen",
    className: "",
  },
  {
    id: 4,
    image: project4,
    title: "Creative Workspace",
    category: "Office",
    className: "",
  },
];

const Gallery = () => {
  return (
    <section className="bg-[#f8f6f1] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#8b7355]" />

              <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#8b7355]">
                Our Journal
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.04em] text-[#292722] sm:text-5xl lg:text-6xl">
              A glimpse into our
              <span className="font-serif italic font-normal text-[#8b7355]">
                {" "}
                latest work.
              </span>
            </h2>
          </div>

          <a
            href="#"
            className="group flex w-fit items-center gap-2 text-sm text-[#292722] transition-colors hover:text-[#8b7355]"
          >
            <Camera size={17} strokeWidth={1.5} />
            Follow us on Instagram

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>

        {/* Gallery */}
        <div className="grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              className={`group ${item.className}`}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <button className="relative h-full w-full overflow-hidden text-left">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/35" />

                    {/* Content */}
                    <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="text-[10px] uppercase tracking-[0.25em] text-white/70">
                        {item.category}
                      </p>

                      <h3 className="mt-2 text-xl font-medium text-white">
                        {item.title}
                      </h3>
                    </div>

                    {/* View Icon */}
                    <div className="absolute right-5 top-5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight
                        size={17}
                        className="text-[#292722]"
                      />
                    </div>
                  </button>
                </DialogTrigger>

                <DialogContent className="max-w-5xl border-none bg-[#292722] p-2">
                  <DialogTitle className="sr-only">
                    {item.title}
                  </DialogTitle>

                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-[80vh] w-full object-contain"
                    />
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>

        {/* Bottom text */}
        <div className="mt-10 flex items-center justify-between border-t border-[#292722]/15 pt-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#292722]/40">
            Design · Detail · Lifestyle
          </p>

          <p className="text-xs text-[#292722]/40">
            Tap an image to explore
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;