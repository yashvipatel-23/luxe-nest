import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form submitted:", formData);

    alert("Thank you! We will get back to you soon.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#292722] transition-colors duration-500 dark:bg-[#171613] dark:text-[#f5f1e8]">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="bg-[#292722] px-6 pb-24 pt-40 text-white lg:px-8 lg:pb-32 lg:pt-48">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#b59a78]">
              Get In Touch
            </p>

            <h1 className="mt-6 text-5xl font-medium tracking-[-0.05em] sm:text-6xl lg:text-8xl">
              Let's create
              <span className="block font-serif italic font-normal text-[#d0b28b]">
                something beautiful.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-sm leading-8 text-white/60 sm:text-base">
              Have a project in mind? Tell us about your space, your vision,
              and what you would like to create. We would love to hear from
              you.
            </p>
          </motion.div>

        </div>
      </section>

      {/* =====================================================
          CONTACT CONTENT
      ===================================================== */}
      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
              Contact Details
            </p>

            <h2 className="mt-5 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
              We'd love to
              <span className="block font-serif italic font-normal">
                hear from you.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-[#292722]/55 dark:text-white/55 sm:text-base">
              Whether you're planning a new home, renovating an existing
              space, or designing a commercial environment, our team is here
              to help bring your vision to life.
            </p>

            {/* CONTACT DETAILS */}
            <div className="mt-10 space-y-7">

              {/* Email */}
              <div className="flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#8b7355]/30 text-[#8b7355]">
                  <Mail size={18} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#292722]/40 dark:text-white/40">
                    Email
                  </p>

                  <a
                    href="mailto:hello@luxenest.com"
                    className="mt-1 block text-sm transition-colors hover:text-[#8b7355]"
                  >
                    hello@luxenest.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#8b7355]/30 text-[#8b7355]">
                  <Phone size={18} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#292722]/40 dark:text-white/40">
                    Phone
                  </p>

                  <a
                    href="tel:+919999999999"
                    className="mt-1 block text-sm transition-colors hover:text-[#8b7355]"
                  >
                    +91 99999 99999
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#8b7355]/30 text-[#8b7355]">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#292722]/40 dark:text-white/40">
                    Studio
                  </p>

                  <p className="mt-1 text-sm">
                    Surat, Gujarat, India
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#8b7355]/30 text-[#8b7355]">
                  <Clock size={18} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#292722]/40 dark:text-white/40">
                    Working Hours
                  </p>

                  <p className="mt-1 text-sm">
                    Monday – Saturday
                  </p>

                  <p className="mt-1 text-xs text-[#292722]/40 dark:text-white/40">
                    10:00 AM – 7:00 PM
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* RIGHT SIDE - FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-white p-7 shadow-sm dark:bg-[#211f1b] sm:p-10 lg:p-12"
          >

            <div className="mb-10">
              <p className="text-xs uppercase tracking-[0.3em] text-[#8b7355]">
                Start a Project
              </p>

              <h2 className="mt-4 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
                Tell us about
                <span className="font-serif italic font-normal">
                  {" "}your project.
                </span>
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* NAME + EMAIL */}
              <div className="grid gap-7 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="name"
                    className="text-xs uppercase tracking-[0.15em] text-[#292722]/50 dark:text-white/50"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="mt-3 w-full border-b border-[#292722]/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-[#292722]/30 focus:border-[#8b7355] dark:border-white/15 dark:placeholder:text-white/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="text-xs uppercase tracking-[0.15em] text-[#292722]/50 dark:text-white/50"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="mt-3 w-full border-b border-[#292722]/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-[#292722]/30 focus:border-[#8b7355] dark:border-white/15 dark:placeholder:text-white/30"
                  />
                </div>

              </div>

              {/* PHONE + SERVICE */}
              <div className="grid gap-7 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="phone"
                    className="text-xs uppercase tracking-[0.15em] text-[#292722]/50 dark:text-white/50"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone"
                    className="mt-3 w-full border-b border-[#292722]/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-[#292722]/30 focus:border-[#8b7355] dark:border-white/15 dark:placeholder:text-white/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="text-xs uppercase tracking-[0.15em] text-[#292722]/50 dark:text-white/50"
                  >
                    Service
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="mt-3 w-full border-b border-[#292722]/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors focus:border-[#8b7355] dark:border-white/15 dark:bg-[#211f1b]"
                  >
                    <option value="">Select a service</option>
                    <option value="Residential Design">
                      Residential Design
                    </option>
                    <option value="Commercial Design">
                      Commercial Design
                    </option>
                    <option value="Modular Kitchen">
                      Modular Kitchen
                    </option>
                    <option value="Interior Consultation">
                      Interior Consultation
                    </option>
                  </select>
                </div>

              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="text-xs uppercase tracking-[0.15em] text-[#292722]/50 dark:text-white/50"
                >
                  Tell Us About Your Project
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your space, requirements and vision..."
                  className="mt-3 w-full resize-none border-b border-[#292722]/15 bg-transparent px-0 py-3 text-sm leading-7 outline-none transition-colors placeholder:text-[#292722]/30 focus:border-[#8b7355] dark:border-white/15 dark:placeholder:text-white/30"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-3 bg-[#292722] px-7 py-4 text-xs uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#8b7355] dark:bg-white dark:text-[#292722] dark:hover:bg-[#b59a78]"
              >
                Send Enquiry

                <Send
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>

            </form>
          </motion.div>

        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="bg-[#292722] px-6 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto max-w-5xl text-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#b59a78]">
              Let's Build Together
            </p>

            <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Your dream space
              <span className="block font-serif italic font-normal text-[#b59a78]">
                starts with a conversation.
              </span>
            </h2>

            <a
              href="mailto:hello@luxenest.com"
              className="group mt-10 inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#b59a78] hover:text-white"
            >
              Email Us

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </motion.div>

        </div>
      </section>

    </main>
  );
};

export default Contact;