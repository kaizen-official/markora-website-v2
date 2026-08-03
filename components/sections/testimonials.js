"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Director of Admissions",
    content:
      "Markora helped us rethink how we attract students. The focus on direct enquiries rather than agent dependency gave our team real visibility into what was working — and the confidence to invest in our own brand.",
    rating: 5,
    initials: "SM",
    company: "Regional College of Applied Sciences",
  },
  {
    name: "James Okafor",
    role: "Marketing Manager",
    content:
      "What stood out was their understanding of the education sector. They did not treat us like a generic client — every recommendation was grounded in how students actually discover and evaluate courses in Australia.",
    rating: 5,
    initials: "JO",
    company: "Pacific Training Institute",
  },
  {
    name: "Helen Tran",
    role: "Head of Enrolments",
    content:
      "The discovery process was thorough and honest. We came away with a clear roadmap, not a glossy pitch deck. Six months in, our enquiry quality has improved and our admissions team finally has a pipeline they can work with.",
    rating: 5,
    initials: "HT",
    company: "Southern Cross RTO",
  },
  {
    name: "David Chen",
    role: "Deputy Principal",
    content:
      "We were cautious about moving away from agent-led recruitment. Markora showed us a measured path — building our digital presence first, then scaling what converted. It felt like a partnership, not a sales exercise.",
    rating: 5,
    initials: "DC",
    company: "Eastern Metropolitan College",
  },
  {
    name: "Rachel Bowden",
    role: "Director of Marketing",
    content:
      "Their brand work gave us consistency we had been missing for years. Prospective students now encounter the same message whether they find us through search, social, or an open day — and that coherence shows in our enquiry conversations.",
    rating: 5,
    initials: "RB",
    company: "Harbour Education Group",
  },
  {
    name: "Michael Torres",
    role: "CEO",
    content:
      "Markora understands that growth for an RTO is not about volume alone — it is about sustainable, compliant acquisition. They helped us build systems that scale without compromising the standards our regulators expect.",
    rating: 5,
    initials: "MT",
    company: "National Skills Academy",
  },
];

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const updateItems = () => {
      const w = window.innerWidth;
      if (w < 768) setItemsPerView(1);
      else if (w < 1024) setItemsPerView(2);
      else setItemsPerView(3);
    };

    updateItems();
    window.addEventListener("resize", updateItems);
    return () => window.removeEventListener("resize", updateItems);
  }, []);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        handleNext();
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isHovered, currentIndex]);

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < itemsPerView; i++) {
      const index = (currentIndex + i) % TESTIMONIALS.length;
      visible.push({ ...TESTIMONIALS[index], key: `${currentIndex}-${i}` });
    }
    return visible;
  };

  return (
    <section className="py-10">
      <div className="w-full lg:max-w-[100rem] mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-oceanic">
              What our <span className="text-horizon">partners</span> say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Perspectives from education leaders who have worked with Markora to build
              direct student acquisition systems.
            </p>
          </motion.div>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button
            type="button"
            onClick={handlePrev}
            title="Previous testimonial"
            className="hidden md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2 md:flex z-20 bg-white/90 hover:bg-white shadow-xl rounded-full p-3 transition-all duration-300 hover:scale-110 group"
            aria-label="Previous testimonial"
          >
            <IconChevronLeft className="w-6 h-6 text-oceanic group-hover:text-horizon" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            title="Next testimonial"
            className="hidden md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:flex z-20 bg-white/90 hover:bg-white shadow-xl rounded-full p-3 transition-all duration-300 hover:scale-110 group"
            aria-label="Next testimonial"
          >
            <IconChevronRight className="w-6 h-6 text-oceanic group-hover:text-horizon" />
          </button>

          <div className="overflow-hidden px-4 md:px-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout" initial={false}>
                {getVisibleTestimonials().map((testimonial) => (
                  <motion.div
                    key={testimonial.key}
                    initial={{
                      opacity: 0,
                      x: direction > 0 ? 300 : -300,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      x: direction > 0 ? -300 : 300,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                      opacity: { duration: 0.3 },
                    }}
                    whileHover={{
                      y: -8,
                      boxShadow: "0 20px 40px rgba(32, 58, 99, 0.12)",
                      transition: { duration: 0.2 },
                    }}
                    className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-light-grey transition-shadow duration-300"
                  >
                    <div className="flex gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-tailwind fill-current"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>

                    <p className="text-muted-foreground mb-6 leading-relaxed text-base">
                      &quot;{testimonial.content}&quot;
                    </p>

                    <div className="flex items-center gap-4 pt-4 border-t border-light-grey">
                      <div className="w-12 h-12 rounded-full bg-linear-to-br from-horizon to-oceanic flex items-center justify-center text-white font-bold text-sm shrink-0">
                        {testimonial.initials}
                      </div>
                      <div>
                        <h4 className="font-semibold text-oceanic">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        <p className="text-xs text-horizon font-medium mt-1">{testimonial.company}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex md:hidden justify-center gap-4 mt-6">
            <button
              type="button"
              onClick={handlePrev}
              title="Previous testimonial"
              className="bg-white hover:bg-light-grey shadow rounded-full p-3 transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <IconChevronLeft className="w-5 h-5 text-oceanic" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              title="Next testimonial"
              className="bg-white hover:bg-light-grey shadow rounded-full p-3 transition-all duration-200"
              aria-label="Next testimonial"
            >
              <IconChevronRight className="w-5 h-5 text-oceanic" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                title={`Go to testimonial ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-horizon"
                    : "w-2 bg-stone/50 hover:bg-stone"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Ready to explore what direct acquisition could look like for your institution?
          </p>
          <Link href="/contact" title="Book a Discovery Call">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-tailwind text-oceanic px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:brightness-95 transition-all duration-300 cursor-pointer"
            >
              Book a Discovery Call
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
