"use client";

import React, { useEffect, useState } from 'react'
import Header from './header'
import Footer from './footer'
import { motion } from 'motion/react'
import FloatCta from '../sections/floatCta';

function BgLayout({ children }) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mediaQuery.matches);

    const listener = (e) => setReduceMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  const shouldAnimate = !reduceMotion;

  return (
    <>
      <Header />

      {/* Animated Background */}
      <div className='fixed inset-0 -z-10 overflow-hidden pointer-events-none'>
        <div className='absolute inset-0 bg-linear-to-br from-blackout/40 via-white to-light-grey/20'></div>

        {shouldAnimate && (
          <>
            <motion.div
              animate={{
                y: [0, -30, 0],
                x: [0, 20, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className='absolute top-20 left-10 w-72 h-72 bg-horizon/15 rounded-full blur-3xl'
            />

            <motion.div
              animate={{
                y: [0, 40, 0],
                x: [0, -30, 0],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
              className='absolute top-40 right-20 w-96 h-96 bg-stone/20 rounded-full blur-3xl'
            />

            <motion.div
              animate={{
                y: [0, -20, 0],
                x: [0, 15, 0],
              }}
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 4
              }}
              className='absolute bottom-32 left-1/3 w-80 h-80 bg-tailwind/10 rounded-full blur-3xl'
            />
          </>
        )}

        {/* Grid Pattern Overlay */}
        <div
          className='absolute inset-0 opacity-[0.04]'
          style={{
            backgroundImage: `
              linear-gradient(to right, #203A63 1px, transparent 1px),
              linear-gradient(to bottom, #203A63 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }}
        />

        {/* Dots Pattern */}
        <div
          className='absolute inset-0 opacity-[0.03]'
          style={{
            backgroundImage: 'radial-gradient(circle, #081832 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <main className='relative z-0'>
        {children}
        <FloatCta />
      </main>
      <Footer />
    </>
  )
}

export default BgLayout
