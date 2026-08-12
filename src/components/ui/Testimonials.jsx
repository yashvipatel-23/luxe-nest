import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Riya Mehta",
    role: "Homeowner",
    location: "Surat",
    review:
      "LuxeNest completely transformed our home. Every corner feels intentional, elegant, and still very comfortable for everyday living.",
  },
  {
    name: "Aarav Shah",
    role: "Business Owner",
    location: "Ahmedabad",
    review:
      "The team understood our vision from the very beginning. The final office feels premium, modern, and perfectly aligned with our brand.",
  },
  {
    name: "Neha Patel",
    role: "Homeowner",
    location: "Mumbai",
    review:
      "What impressed us most was the attention to detail. From the lighting to the furniture selection, everything came together beautifully.",
  },
  {
    name: "Karan Desai",
    role: "Entrepreneur",
    location: "Vadodara",
    review:
      "Working with LuxeNest was smooth from concept to completion. They balanced functionality and aesthetics better than we expected.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-[#292722] px-6 py-24 text-white lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#b59a78]" />

            <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#b59a78]">
              Client Stories
            </span>
          </div>

          <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Spaces people
            <span className="font-serif italic font-normal text-[#b59a78]">
              {" "}
              love to live in.
            </span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="relative"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem
                key={testimonial.name}
                className="md:basis-1/2"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  className="h-full border border-white/10 bg-white/[0.03] p-8 transition-all duration-500 hover:border-[#b59a78]/40 hover:bg-white/[0.05] sm:p-10"
                >
                  {/* Quote Icon */}
                  <Quote
                    size={32}
                    strokeWidth={1}
                    className="mb-8 text-[#b59a78]"
                  />

                  {/* Stars */}
                  <div className="mb-6 flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        fill="currentColor"
                        className="text-[#b59a78]"
                      />
                    ))}
                  </div>

                  {/* Review */}
                  <p className="min-h-[150px] text-lg leading-8 text-white/75">
                    “{testimonial.review}”
                  </p>

                  {/* Client */}
                  <div className="mt-8 border-t border-white/10 pt-6">
                    <h3 className="font-medium text-white">
                      {testimonial.name}
                    </h3>

                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/35">
                      {testimonial.role} · {testimonial.location}
                    </p>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Controls */}
          <div className="mt-8 flex justify-end gap-3">
            <CarouselPrevious className="static translate-y-0 border-white/15 bg-transparent text-white hover:bg-white hover:text-[#292722]" />

            <CarouselNext className="static translate-y-0 border-white/15 bg-transparent text-white hover:bg-white hover:text-[#292722]" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;