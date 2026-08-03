"use client";

import Link from "next/link";
import { motion } from "motion/react";

function Hero() {
  return (
    <section className="relative pt-28 lg:pt-20 w-full min-h-[70vh] lg:min-h-screen overflow-hidden bg-oceanic text-blackout">
      <div className="pointer-events-none absolute inset-0">
        {/* <motion.img
          src="/hero-1.jpg"
          alt=""
          aria-hidden="true"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        /> */}
        <video src="/hero.mp4" autoPlay muted loop className="absolute inset-0 h-full w-full object-cover opacity-45" />
        {/* <div className="absolute inset-0 bg-linear-to-br from-oceanic via-oceanic/85 to-horizon/70" />
        <div className="absolute inset-0 bg-linear-to-t from-oceanic via-transparent to-oceanic/40" />
        <div className="absolute inset-0 markora-grid opacity-25" /> */}
        {/* <motion.div
          animate={{ x: [0, 30, 0], y: [0, -24, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 right-0 h-125 w-125 rounded-full bg-tailwind/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-20 h-150 w-150 rounded-full bg-horizon/50 blur-3xl"
        /> */}
      </div>

      {/* <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -top-28 -right-28 h-110 w-110 rounded-full border border-white/6"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 130, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute bottom-24 left-6 h-72 w-72 rounded-full border border-tailwind/20"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -16, 0], opacity: [0.35, 0.8, 0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/3 right-1/4 h-2 w-2 rounded-full bg-tailwind"
      /> */}

      <div className="relative z-10 mx-auto flex min-h-[70vh] lg:min-h-[calc(100vh-5rem)] max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8 pb-20 pt-8">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 font-display text-sm font-medium uppercase tracking-[0.4em] text-tailwind sm:text-base"
        >
          Markora
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-display text-5xl font-medium leading-[0.95] tracking-tight text-blackout sm:text-6xl lg:text-7xl xl:text-8xl"
        >
          Build Your Market.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-blackout/75 sm:text-lg"
        >
          Direct student acquisition for education providers across Australia —
          own your pipeline, strengthen your brand, and grow without intermediaries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/contact"
            title="Book a Discovery Call"
            className="markora-shine relative overflow-hidden rounded-xl bg-tailwind px-7 py-3.5 font-display text-sm font-semibold text-oceanic transition hover:brightness-95"
          >
            Book a Discovery Call
          </Link>
          <Link
            href="#services"
            title="Explore Services"
            className="rounded-xl border border-white/15 px-7 py-3.5 font-display text-sm font-semibold text-blackout transition hover:border-tailwind/50 hover:text-tailwind"
          >
            Explore Services
          </Link>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 bg-linear-to-t from-background to-transparent" />
    </section>
  );
}

export default Hero;
