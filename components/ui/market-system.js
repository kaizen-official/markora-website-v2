"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const NODES = [
  { label: "Search", x: "12%", y: "30%", delay: "0s" },
  { label: "Social", x: "79%", y: "17%", delay: ".7s" },
  { label: "Content", x: "84%", y: "72%", delay: "1.2s" },
  { label: "CRM", x: "15%", y: "78%", delay: "1.7s" },
];

export default function MarketSystem() {
  const ref = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 18 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);

  const onPointerMove = (event) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
    ref.current.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className="relative aspect-square w-full max-w-xl mx-auto rounded-4xl border border-white/12 bg-white/4 p-4 shadow-[0_60px_160px_rgba(0,0,0,.35)] backdrop-blur-sm"
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-70"
        style={{
          background:
            "radial-gradient(330px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(212,177,90,.18), transparent 72%)",
        }}
      />
      <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-oceanic">
        <div className="absolute inset-0 markora-grid opacity-40" />
        <div className="absolute inset-[13%] rounded-full border border-white/10" />
        <div className="absolute inset-[24%] rounded-full border border-white/12" />
        <div className="absolute inset-[8%] animate-[orbit-rotate_26s_linear_infinite] rounded-full border border-dashed border-tailwind/25" />
        <div className="absolute inset-[19%] animate-[orbit-reverse_18s_linear_infinite] rounded-full border border-dashed border-horizon/40" />

        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 600" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="lineGlow" x1="70" y1="80" x2="520" y2="520">
              <stop stopColor="#D4B15A" stopOpacity=".25" />
              <stop offset=".5" stopColor="#B6BFCC" stopOpacity=".85" />
              <stop offset="1" stopColor="#203A63" stopOpacity=".25" />
            </linearGradient>
          </defs>
          {[
            "M84 180C182 175 198 238 300 300",
            "M500 108C408 140 405 224 300 300",
            "M520 438C418 430 403 363 300 300",
            "M91 462C183 433 203 375 300 300",
          ].map((path) => (
            <motion.path
              key={path}
              d={path}
              stroke="url(#lineGlow)"
              strokeWidth="1.5"
              strokeDasharray="6 10"
              animate={{ strokeDashoffset: [0, -64] }}
              transition={{ duration: 6, ease: "linear", repeat: Infinity }}
            />
          ))}
        </svg>

        {NODES.map((node) => (
          <div
            key={node.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: node.x, top: node.y }}
          >
            <span
              className="block h-2.5 w-2.5 rounded-full bg-tailwind"
              style={{ animation: `pulse-node 2.8s ease-in-out ${node.delay} infinite` }}
            />
            <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[9px] font-medium tracking-[0.16em] text-blackout/55 uppercase whitespace-nowrap">
              {node.label}
            </span>
          </div>
        ))}

        <div className="absolute top-1/2 left-1/2 flex h-[32%] w-[32%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-tailwind/35 bg-[radial-gradient(circle_at_35%_25%,rgba(212,177,90,.45),rgba(32,58,99,.35)_40%,rgba(8,24,50,.96)_75%)] shadow-[0_0_90px_rgba(212,177,90,.35)]">
          <Image
            src="/icon.png"
            alt="Markora"
            width={290}
            height={175}
            className="h-10 w-auto sm:h-12 markora-logo-gold"
            priority
          />
        </div>
      </div>
    </motion.div>
  );
}
