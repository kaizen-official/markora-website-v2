"use client";

import Link from 'next/link'
import React from 'react'
import { motion } from 'motion/react'
import { MdEmail } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";


function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-oceanic text-blackout py-8'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Email Floating Button */}
        <div className="hidden md:block fixed bottom-4 right-4 z-100">
          <motion.a
            href="mailto:support@markora.com.au"
            title="Email Markora"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-horizon p-3 rounded-full shadow-lg flex items-center justify-center"
          >
            <MdEmail size={32} className="text-blackout" />
          </motion.a>
        </div>

        {/* Main Footer Content */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12'>

          {/* Company Info */}
          <div>
            <img src="/logo.png" alt="Markora logo" className='w-60 mb-4 brightness-0 invert' />
            <p className='text-blackout/70 text-sm mb-4 leading-relaxed'>
              Growth marketing and student acquisition for education providers across Australia. Build Your Market: own your pipeline, strengthen your brand, and grow sustainably.
            </p>
            <div className='flex gap-4'>
              <motion.a
                href="mailto:support@markora.com.au"
                title="Email Markora"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className='bg-horizon p-2 rounded-full hover:bg-tailwind transition-colors'
              >
                <MdEmail size={20} className="text-blackout" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-lg font-semibold mb-4'>Quick Links</h3>
            <ul className='space-y-2'>
              <li><Link href="/" className='text-blackout/70 hover:text-blackout transition-colors'>Home</Link></li>
              <li><Link href="/about" className='text-blackout/70 hover:text-blackout transition-colors'>About</Link></li>
              <li><Link href="/services" className='text-blackout/70 hover:text-blackout transition-colors'>Services</Link></li>
              <li><Link href="/process" className='text-blackout/70 hover:text-blackout transition-colors'>Process</Link></li>
              <li><Link href="/contact" className='text-blackout/70 hover:text-blackout transition-colors'>Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className='text-lg font-semibold mb-4'>Services</h3>
            <ul className='space-y-2'>
              <li><Link href="/services#student-acquisition" className='text-blackout/70 hover:text-blackout transition-colors'>Student Acquisition</Link></li>
              <li><Link href="/services#brand-strategy" className='text-blackout/70 hover:text-blackout transition-colors'>Brand Strategy</Link></li>
              <li><Link href="/services#digital-growth" className='text-blackout/70 hover:text-blackout transition-colors'>Digital Growth</Link></li>
              <li><Link href="/services#partnerships" className='text-blackout/70 hover:text-blackout transition-colors'>Partnerships</Link></li>
            </ul>
          </div>

          {/* Process */}
          <div>
            <h3 className='text-lg font-semibold mb-4'>Process</h3>
            <ul className='space-y-2'>
              <li><Link href="/process" className='text-blackout/70 hover:text-blackout transition-colors'>Discover</Link></li>
              <li><Link href="/process" className='text-blackout/70 hover:text-blackout transition-colors'>Strategize</Link></li>
              <li><Link href="/process" className='text-blackout/70 hover:text-blackout transition-colors'>Launch</Link></li>
              <li><Link href="/process" className='text-blackout/70 hover:text-blackout transition-colors'>Optimise</Link></li>
              <li><Link href="/process" className='text-blackout/70 hover:text-blackout transition-colors'>Grow</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className='text-lg font-semibold mb-4'>Contact Us</h3>
            <ul className='space-y-4'>
              <li className='flex items-start gap-3'>
                <FaMapMarkerAlt size={20} className='text-tailwind shrink-0 mt-1' />
                <span className='text-blackout/70 text-sm'>
                  Australia
                </span>
              </li>
              <li className='flex items-center gap-3'>
                <MdEmail size={20} className='text-tailwind shrink-0' />
                <a href="mailto:support@markora.com.au" className='text-[15px] text-blackout/70 hover:text-blackout transition-colors break-all'>
                  support@markora.com.au
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className='border-t border-white/6 pt-8'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
            <p className='text-blackout/70 text-sm text-center md:text-left'>
              © {currentYear} Markora. All rights reserved.
            </p>
            <div className='flex gap-6 text-sm'>
              <Link href="/privacy-policy" className='text-blackout/70 hover:text-blackout transition-colors'>
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
