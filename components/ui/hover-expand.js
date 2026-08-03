"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";

export function HoverExpand_001({ images }) {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  return (
    <div className="hidden lg:flex h-75 xl:h-96 gap-2 rounded-2xl overflow-hidden">
      {images.map((image, index) => {
        const isActive = hoveredIndex === index;

        return (
          <motion.div
            key={image.code}
            layout
            onMouseEnter={() => setHoveredIndex(index)}
            className="relative overflow-hidden rounded-xl cursor-pointer"
            animate={{ flex: isActive ? 3.2 : 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
              style={{ transform: isActive ? "scale(1.06)" : "scale(1)" }}
            />

            <div className="absolute inset-0 bg-linear-to-t from-oceanic/95 via-oceanic/50 to-oceanic/20" />

            <span className="absolute top-5 left-5 text-white/20 text-5xl font-black tracking-tight">
              {image.code}
            </span>

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <motion.div
                initial={false}
                animate={{ width: isActive ? 48 : 32 }}
                className="h-0.5 bg-tailwind mb-4 rounded-full"
                transition={{ duration: 0.35 }}
              />

              <h3 className="text-xl xl:text-2xl font-bold text-white mb-2 tracking-tight">
                {image.text}
              </h3>

              <motion.p
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  height: isActive ? "auto" : 0,
                  marginBottom: isActive ? 16 : 0,
                }}
                className="text-white/65 text-sm leading-relaxed overflow-hidden"
              >
                {image.description}
              </motion.p>

              <Link
                href={image.link}
                title={`Explore ${image.text}`}
                className="inline-flex items-center gap-2 text-tailwind text-sm font-semibold hover:gap-3 transition-all duration-300"
              >
                Explore
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
