"use client";

import Link from "next/link";
import { motion } from "motion/react";
import MarketSystem from "@/components/ui/market-system";

function Hero() {
  return (
    <section className="relative pt-28 lg:pt-20 w-full min-h-[70vh] lg:min-h-screen overflow-hidden bg-oceanic text-blackout">
      <div className="pointer-events-none absolute inset-0">
        <video
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        {/* <div className="absolute inset-0 bg-linear-to-br from-oceanic/95 via-oceanic/80 to-horizon/70" />
        <div className="absolute inset-0 bg-linear-to-t from-oceanic via-transparent to-oceanic/50" /> */}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[70vh] lg:min-h-[calc(100vh-5rem)] max-w-7xl items-center px-4 sm:px-6 lg:px-8 pb-16 pt-8">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 font-display text-sm font-medium uppercase tracking-[0.35em] text-tailwind"
            >
              Markora
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl font-display text-5xl font-medium leading-[0.95] tracking-tight text-blackout sm:text-6xl lg:text-7xl"
            >
              Build Your Market.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-blackout/80 sm:text-lg"
            >
              Markora helps Australian education providers generate qualified student
              enquiries through ethical, direct acquisition. Own your pipeline. Grow
              without intermediaries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contact"
                title="Book a strategy call"
                className="markora-shine relative overflow-hidden rounded-xl bg-tailwind px-7 py-3.5 font-display text-sm font-semibold text-oceanic transition hover:brightness-95"
              >
                Book a Strategy Call
              </Link>
              <Link
                href="#services"
                title="Explore services"
                className="rounded-xl border border-white/15 px-7 py-3.5 font-display text-sm font-semibold text-blackout transition hover:border-tailwind/50 hover:text-tailwind"
              >
                Explore Services
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <MarketSystem />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
