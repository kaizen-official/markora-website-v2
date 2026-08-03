"use client";

import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  IconTargetArrow,
  IconPalette,
  IconTrendingUp,
  IconMessages,
} from "@tabler/icons-react";

const OFFERINGS = [
  {
    icon: IconTargetArrow,
    title: "Strategic Marketing",
    description:
      "Intake-focused campaigns aligned to your enrolment calendar, course portfolio, and target student profiles.",
    href: "/services",
  },
  {
    icon: IconPalette,
    title: "Brand Systems",
    description:
      "Cohesive visual and verbal identity that positions your institution with clarity across every touchpoint.",
    href: "/services",
  },
  {
    icon: IconTrendingUp,
    title: "Digital Growth",
    description:
      "Search, social, and content strategies that drive qualified traffic and convert interest into enquiries.",
    href: "/services",
  },
  {
    icon: IconMessages,
    title: "Student Enquiry Generation",
    description:
      "Landing pages, forms, and nurture pathways designed to capture and qualify prospective students directly.",
    href: "/contact",
  },
];

function Offering() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-horizon mb-3">
              What we offer
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-oceanic">
              Capabilities built for{" "}
              <span className="text-horizon">your institution</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
            End-to-end growth marketing for education providers who want direct,
            measurable student acquisition.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {OFFERINGS.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.08 * index }}
                className="group flex flex-col bg-white border border-light-grey rounded-2xl p-7 hover:border-horizon/25 hover:shadow-md transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-lg bg-horizon/10 flex items-center justify-center mb-5 group-hover:bg-horizon/15 transition-colors">
                  <Icon size={22} className="text-horizon" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-oceanic mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  title={`Learn more about ${item.title}`}
                  className="inline-flex items-center gap-1.5 text-horizon text-sm font-semibold group-hover:gap-2.5 transition-all"
                >
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Offering;
