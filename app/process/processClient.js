"use client";

import BgLayout from "@/components/layout/bgLayout";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { IconHome, IconChevronRight, IconArrowDownRight } from "@tabler/icons-react";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn your goals, programs, markets, and current acquisition reality, including where intermediaries still hold leverage.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We design a tailored growth plan covering positioning, channels, messaging, and the systems that will own your pipeline.",
  },
  {
    number: "03",
    title: "Launch",
    description:
      "Campaigns, creative, and conversion paths go live with clear measurement so every enquiry can be traced and improved.",
  },
  {
    number: "04",
    title: "Optimise",
    description:
      "We refine continuously: creative, targeting, landing experience, and follow-up, protecting quality while improving volume.",
  },
  {
    number: "05",
    title: "Grow",
    description:
      "Your institution builds a durable student pipeline, stronger brand equity, and less dependence on third-party recruitment.",
  },
];

function ProcessClient() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const step = STEPS[active];

  return (
    <BgLayout>
      <section className="relative h-[50vh] mt-27 lg:mt-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/campus.jpg"
            alt="Markora process"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-oceanic/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-blackout">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-sm mb-6"
          >
            <Link href="/" className="flex items-center gap-1 hover:text-tailwind transition-colors" title="Home">
              <IconHome size={18} />
              <span>Home</span>
            </Link>
            <IconChevronRight size={16} className="text-tailwind" />
            <span className="text-tailwind">Process</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our <span className="text-tailwind">Process</span>
            </h1>
            <p className="text-xl md:text-2xl text-blackout/80 max-w-3xl mx-auto leading-relaxed">
              Five clear stages. One compounding system built around your institution.
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={sectionRef} className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-14"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-horizon mb-4">
              How we work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-oceanic mb-4">
              A transparent partnership from first conversation to long-term growth
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every stage is collaborative. You stay informed, own the assets we build, and
              keep control of your student relationships.
            </p>
          </motion.div>

          <div className="overflow-hidden rounded-3xl border border-light-grey bg-white lg:grid lg:min-h-150 lg:grid-cols-12">
            <ol className="border-b border-light-grey lg:col-span-5 lg:border-r lg:border-b-0">
              {STEPS.map((item, index) => {
                const isActive = index === active;
                return (
                  <li key={item.number} className="border-b border-light-grey last:border-b-0">
                    <button
                      type="button"
                      title={`View ${item.title}`}
                      onClick={() => setActive(index)}
                      onMouseEnter={() => setActive(index)}
                      className={`flex w-full items-center justify-between px-6 py-5 text-left transition-all sm:px-8 lg:py-7 ${
                        isActive
                          ? "bg-oceanic text-blackout"
                          : "bg-white text-oceanic hover:bg-light-grey/40"
                      }`}
                      aria-pressed={isActive}
                    >
                      <span className="flex items-center gap-5">
                        <span
                          className={`text-[10px] tracking-[0.14em] ${
                            isActive ? "text-tailwind" : "text-muted-foreground"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span className="font-display text-xl font-medium tracking-tight sm:text-2xl">
                          {item.title}
                        </span>
                      </span>
                      <IconArrowDownRight
                        size={19}
                        className={isActive ? "text-tailwind" : "text-muted-foreground/50"}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="relative flex min-h-105 flex-col justify-between overflow-hidden bg-oceanic p-7 text-blackout sm:p-10 lg:col-span-7 lg:p-14">
              <div className="absolute inset-0 markora-grid opacity-20" />
              <motion.div
                key={step.number}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="relative z-10"
              >
                <span className="text-[10px] font-semibold tracking-[0.18em] text-tailwind uppercase">
                  Active phase
                </span>
                <h3 className="mt-7 font-display text-5xl md:text-6xl font-medium leading-none tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-7 max-w-lg text-base leading-relaxed text-blackout/70 sm:text-lg">
                  {step.description}
                </p>
              </motion.div>
              <div className="relative z-10 mt-16 flex items-end justify-between">
                <span className="text-xs tracking-[0.14em] text-blackout/35 uppercase">
                  Markora method
                </span>
                <span className="font-display text-8xl font-medium leading-[0.65] tracking-tight text-blackout/10">
                  {step.number}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-linear-to-br from-horizon to-oceanic rounded-3xl p-10 md:p-12 text-blackout text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to start the conversation?
              </h2>
              <p className="text-xl text-blackout/80 mb-8 max-w-2xl mx-auto">
                Book a strategy call and we will map the right path for your institution.
              </p>
              <Link
                href="/contact"
                title="Book a strategy call"
                className="inline-block bg-tailwind text-oceanic px-8 py-4 rounded-lg font-semibold hover:brightness-95 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                Book a Strategy Call
              </Link>
            </div>
          </div>
        </div>
      </section>
    </BgLayout>
  );
}

export default ProcessClient;
