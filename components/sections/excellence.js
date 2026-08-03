"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "We begin by understanding your institution — courses, markets, enrolment goals, and the channels you rely on today.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "Together we shape a tailored acquisition plan: positioning, audience targeting, and the mix of brand and performance activity.",
  },
  {
    number: "03",
    title: "Launch",
    description:
      "Campaigns, content, and enquiry pathways go live with clear ownership — your team stays informed at every stage.",
  },
  {
    number: "04",
    title: "Optimise",
    description:
      "We review enquiry quality, channel performance, and messaging — refining what works and adjusting what does not.",
  },
  {
    number: "05",
    title: "Grow",
    description:
      "Sustainable systems take root: stronger brand presence, more direct enquiries, and less dependence on intermediaries.",
  },
];

export function ConstructionExcellence() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="process" ref={sectionRef} className="relative py-20 lg:py-28 bg-oceanic text-blackout overflow-hidden">
      <div className="absolute inset-0 markora-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-linear-to-r from-transparent via-tailwind/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blackout/60 mb-4">
            Our Process
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How we partner with{" "}
            <span className="text-tailwind">education providers</span>
          </h2>
          <p className="text-blackout/70 text-lg leading-relaxed">
            A clear, collaborative path from first conversation to long-term growth —
            built for institutions, not generic marketing playbooks.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-white/10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.08 * index }}
                className="relative text-center lg:text-left"
              >
                <div className="inline-flex lg:flex items-center justify-center lg:justify-start mb-5">
                  <span className="relative z-10 w-16 h-16 rounded-full bg-horizon border border-white/10 flex items-center justify-center font-display text-lg font-bold text-tailwind">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-blackout/65 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
