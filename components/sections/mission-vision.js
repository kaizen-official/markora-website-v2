"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

function MissionVision() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-light-grey/40 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-oceanic">
            Mission & <span className="text-horizon">Vision</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.article
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative bg-white border border-light-grey rounded-2xl p-8 lg:p-10"
          >
            <div className="w-10 h-1 bg-horizon rounded-full mb-6" />
            <h3 className="text-2xl font-bold text-oceanic mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To help education providers across Australia build direct student acquisition
              systems — through ethical marketing, strong branding, and digital growth that
              puts institutions in control of their own enquiry pipeline.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              We believe every college, university, and RTO deserves a sustainable path to
              enrolment that does not depend on commission-based intermediaries.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-oceanic text-blackout rounded-2xl p-8 lg:p-10 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-horizon/30 rounded-full blur-3xl pointer-events-none" />
            <div className="relative">
              <div className="w-10 h-1 bg-tailwind rounded-full mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-blackout/75 leading-relaxed">
                A future where Australian education providers grow through direct
                relationships with students — supported by marketing partners who understand
                the sector, respect its standards, and invest in long-term outcomes.
              </p>
              <p className="text-blackout/75 leading-relaxed mt-4">
                Markora exists to be that partner: expert, educator, and ally in building
                markets that last.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
