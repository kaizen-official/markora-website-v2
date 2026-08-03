"use client";

import { HoverExpand_001 } from "../ui/hover-expand";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const images = [
    {
      src: "/hero-1.jpg",
      text: "Student Acquisition",
      description:
        "Direct enquiry systems tailored to your courses, intake cycles, and target markets — built to convert interest into qualified leads.",
      link: "/services",
      alt: "Student acquisition marketing for education providers",
      code: "01",
    },
    {
      src: "/hero-2.jpg",
      text: "Brand Strategy",
      description:
        "Position your institution with clarity and credibility — messaging, identity, and narrative that resonates with prospective students.",
      link: "/services",
      alt: "Brand strategy for universities and colleges",
      code: "02",
    },
    {
      src: "/hero-3.jpg",
      text: "Digital Growth",
      description:
        "Search, social, and content channels that drive sustained visibility and measurable enquiry volume for your institution.",
      link: "/services",
      alt: "Digital growth marketing for education",
      code: "03",
    },
    {
      src: "/hero-4.jpg",
      text: "Institutional Partnerships",
      description:
        "Collaborative growth models that align with your enrolment goals — transparent, ethical, and designed for the long term.",
      link: "/contact",
      alt: "Institutional partnership marketing",
      code: "04",
    },
  ];

  const headingWords = ["What", "We", "Deliver."];

  return (
    <section id="services" ref={sectionRef} className="relative py-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-horizon/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-tailwind/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-4 px-4 sm:px-6 lg:px-8">
          {headingWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 40, rotateX: 45 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-7xl font-black tracking-tight text-oceanic"
              style={{ perspective: 400 }}
            >
              {word === "Deliver." ? (
                <span className="text-horizon">{word}</span>
              ) : (
                word
              )}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-muted-foreground text-lg max-w-xl mb-12 leading-relaxed px-4 sm:px-6 lg:px-8"
        >
          Growth marketing capabilities for universities, colleges, RTOs, and training
          organisations — designed to build direct student pipelines you own.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="px-4 sm:px-6 lg:px-8 max-w-[90rem] mx-auto"
      >
        <HoverExpand_001 images={images} />
      </motion.div>

      <div className="lg:hidden px-4 sm:px-6 mt-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {images.map((image, index) => (
            <motion.a
              key={index}
              href={image.link}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-2xl h-72 sm:h-80"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-linear-to-t from-oceanic/95 via-oceanic/40 to-transparent" />

              <span className="absolute top-4 left-4 text-white/25 text-5xl font-black">
                {image.code}
              </span>

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="w-8 h-0.5 bg-tailwind mb-3 rounded-full group-hover:w-12 transition-all duration-300" />
                <h3 className="text-xl font-bold text-white mb-1.5 tracking-tight">
                  {image.text}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed line-clamp-2 mb-3">
                  {image.description}
                </p>
                <div className="inline-flex items-center gap-1.5 text-tailwind text-xs font-semibold group-hover:gap-3 transition-all duration-300">
                  Explore
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
