"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  IconChartArrows,
  IconUsers,
  IconRoute,
  IconPlant,
} from "@tabler/icons-react";

const REASONS = [
  {
    icon: IconChartArrows,
    title: "Own your pipeline",
    description:
      "Build enquiry systems that belong to your institution — not borrowed from agents or aggregators who control your access to students.",
  },
  {
    icon: IconUsers,
    title: "Direct relationships",
    description:
      "Connect with prospective students through your own brand voice, creating trust and clarity from first enquiry to enrolment.",
  },
  {
    icon: IconRoute,
    title: "Reduce intermediaries",
    description:
      "Move away from commission-heavy models toward sustainable acquisition channels that protect your margins and reputation.",
  },
  {
    icon: IconPlant,
    title: "Sustainable growth",
    description:
      "Develop long-term marketing foundations that compound over time — not short campaigns that reset every intake period.",
  },
];

function WhyUS() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-horizon/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-tailwind/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-oceanic mb-4">
            Why education providers{" "}
            <span className="text-horizon">choose Markora</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We partner with institutions that want clarity, control, and credible growth —
            not another agency promising overnight results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.article
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="group relative bg-white border border-light-grey rounded-2xl p-7 hover:border-horizon/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-horizon/10 flex items-center justify-center mb-5 group-hover:bg-horizon/15 transition-colors">
                  <Icon size={24} className="text-horizon" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-oceanic mb-3">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyUS;
