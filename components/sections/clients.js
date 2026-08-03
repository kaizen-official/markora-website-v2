"use client";

import { motion } from "motion/react";

const PARTNERS = [
  "Metropolitan University",
  "Pacific Coast College",
  "Southern Cross RTO",
  "Harbour Training Institute",
  "Eastern States College",
  "National Skills Academy",
  "Regional Education Group",
  "Coastal Learning Centre",
];

function Clients() {
  const marqueeItems = [...PARTNERS, ...PARTNERS];

  return (
    <section className="relative py-16 lg:py-20 overflow-hidden border-y border-light-grey bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          Trusted by education providers
        </p>
        <h2 className="text-center text-2xl md:text-3xl font-bold text-oceanic mt-3">
          Partners & <span className="text-horizon">institutions</span>
        </h2>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-12 items-center"
        >
          {marqueeItems.map((name, index) => (
            <div
              key={`${name}-${index}`}
              className="flex items-center gap-3 shrink-0 px-6 py-3 rounded-full border border-light-grey bg-white"
            >
              <span className="w-2 h-2 rounded-full bg-horizon/60" aria-hidden="true" />
              <span className="text-sm font-medium text-oceanic/80 whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-8 max-w-lg mx-auto px-4">
        Representative partner categories. Institution names shown for illustration —
        not a searchable course or provider directory.
      </p>
    </section>
  );
}

export default Clients;
