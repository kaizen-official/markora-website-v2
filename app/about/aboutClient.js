"use client";

import BgLayout from '@/components/layout/bgLayout'
import React from 'react'
import { motion } from 'motion/react'
import { IconTarget, IconUsers, IconTrophy, IconHeart, IconRocket, IconBulb, IconHome, IconChevronRight } from '@tabler/icons-react'
import Link from 'next/link'

function AboutPage() {
  const values = [
    {
      icon: IconTarget,
      title: "Strategic Focus",
      description: "Every campaign, channel, and message is aligned to your enrolment goals — not generic marketing metrics that don't translate to qualified enquiries."
    },
    {
      icon: IconUsers,
      title: "Partnership Mindset",
      description: "We work alongside your team as an extension of your institution, with transparency and shared accountability at every stage."
    },
    {
      icon: IconTrophy,
      title: "Ethical Practice",
      description: "Honest positioning, compliant marketing, and sustainable acquisition models that protect your reputation and long-term brand."
    },
    {
      icon: IconHeart,
      title: "Provider-First",
      description: "Our audience is education providers — universities, colleges, RTOs, and training organisations — not students browsing courses."
    },
    {
      icon: IconRocket,
      title: "Data-Driven Growth",
      description: "We measure what matters: enquiry quality, conversion pathways, and channel performance — refining continuously for better outcomes."
    },
    {
      icon: IconBulb,
      title: "Sustainable Systems",
      description: "We build acquisition infrastructure you own — reducing dependence on commission-based intermediaries over time."
    }
  ];

  const pillars = [
    {
      title: "Own Your Pipeline",
      description: "Build direct enquiry channels that belong to your institution — not agents or aggregators."
    },
    {
      title: "Direct Relationships",
      description: "Connect with prospective students through your brand, your messaging, and your digital presence."
    },
    {
      title: "Reduce Dependence",
      description: "Shift away from commission-heavy models toward ethical, transparent acquisition you control."
    },
    {
      title: "Sustainable Growth",
      description: "Create long-term marketing systems that compound — stronger brand, steadier enquiries, lasting value."
    }
  ];

  return (
    <BgLayout>
      {/* Hero Section */}
      <section className='relative h-[50vh] mt-27 lg:mt-20 flex items-center justify-center overflow-hidden'>
        <div className='absolute inset-0'>
          <img
            src="/hero-2.jpg"
            alt="Markora — about us"
            className='w-full h-full object-cover'
          />
          <div className='absolute inset-0 bg-oceanic/75'></div>
        </div>

        <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-blackout'>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='flex items-center justify-center gap-2 text-sm mb-6'
          >
            <Link href='/' className='flex items-center gap-1 hover:text-tailwind transition-colors'>
              <IconHome size={18} />
              <span>Home</span>
            </Link>
            <IconChevronRight size={16} className='text-tailwind' />
            <span className='text-tailwind'>About</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-6'>
              About <span className='text-tailwind'>Markora</span>
            </h1>
            <p className='text-xl md:text-2xl text-blackout/80 max-w-3xl mx-auto leading-relaxed'>
              Expert growth partners for education providers — helping institutions build direct student acquisition systems across Australia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className='py-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4 }}
            >
              <h2 className='text-4xl md:text-5xl font-bold mb-6 text-oceanic'>
                Our <span className='text-horizon'>Story</span>
              </h2>
              <div className='w-20 h-1 bg-tailwind mb-6'></div>
              <p className='text-lg text-muted-foreground mb-4 leading-relaxed'>
                Markora was founded with a clear purpose: help education providers across Australia generate direct student enquiries through ethical, data-driven marketing. We saw institutions relying heavily on commission-based intermediaries — and knew there was a better way to build sustainable enrolment pipelines.
              </p>
              <p className='text-lg text-muted-foreground mb-4 leading-relaxed'>
                Today we partner with universities, colleges, RTOs, and training organisations to design acquisition systems tailored to their courses, markets, and intake cycles. From brand strategy to digital campaigns, we bring the expertise of marketers who understand education — not generic agency playbooks.
              </p>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                Our slogan, Build Your Market, reflects what we stand for: helping institutions own their pipeline, strengthen their brand, and grow on their own terms.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className='relative'
            >
              <img
                src="/campus.jpg"
                alt="Education campus"
                className='rounded-2xl shadow-2xl w-full'
              />
              <div className='absolute -bottom-6 -right-6 w-64 h-64 bg-horizon/20 rounded-full blur-3xl -z-10'></div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className='py-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='text-center mb-12'
          >
            <h2 className='text-4xl md:text-5xl font-bold mb-4 text-oceanic'>
              Our <span className='text-horizon'>Mission & Vision</span>
            </h2>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-light-grey/50'
            >
              <div className='w-16 h-16 bg-horizon rounded-xl flex items-center justify-center mb-6'>
                <IconTarget size={32} className='text-blackout' />
              </div>
              <h3 className='text-2xl font-bold text-oceanic mb-4'>Our Mission</h3>
              <p className='text-muted-foreground leading-relaxed'>
                To help education providers generate direct student enquiries through strategic marketing, branding, and digital growth — reducing reliance on commission-based intermediaries while strengthening institutional brands for the long term.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-light-grey/50'
            >
              <div className='w-16 h-16 bg-horizon rounded-xl flex items-center justify-center mb-6'>
                <IconRocket size={32} className='text-blackout' />
              </div>
              <h3 className='text-2xl font-bold text-oceanic mb-4'>Our Vision</h3>
              <p className='text-muted-foreground leading-relaxed'>
                To be the trusted growth partner for education providers across Australia — recognised for ethical practice, measurable results, and the ability to build acquisition systems that institutions truly own.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className='py-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl md:text-5xl font-bold mb-4 text-oceanic'>
              Our Core <span className='text-horizon'>Values</span>
            </h2>
            <p className='text-lg text-muted-foreground max-w-3xl mx-auto'>
              The principles that guide how we partner with education providers — as experts, educators, and long-term allies.
            </p>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className='bg-linear-to-br from-light-grey/30 to-white p-8 rounded-2xl border border-light-grey hover:shadow-xl transition-all duration-300 hover:-translate-y-1'
                >
                  <div className='w-14 h-14 bg-horizon rounded-xl flex items-center justify-center mb-4'>
                    <Icon size={28} className='text-blackout' />
                  </div>
                  <h3 className='text-xl font-bold text-oceanic mb-3'>{value.title}</h3>
                  <p className='text-muted-foreground leading-relaxed'>{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Pillars */}
      <section className='py-10 bg-linear-to-br from-horizon to-oceanic text-blackout'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl md:text-5xl font-bold mb-4'>
              What We Stand For
            </h2>
            <p className='text-xl text-blackout/75 max-w-3xl mx-auto'>
              Four pillars that define how Markora helps education providers build markets they own.
            </p>
          </motion.div>

          <div className='grid grid-cols-2 lg:grid-cols-4 gap-8'>
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className='text-center'
              >
                <div className='text-2xl md:text-3xl font-bold mb-3 text-tailwind'>{pillar.title}</div>
                <div className='text-blackout/70 font-medium text-sm leading-relaxed'>{pillar.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='bg-linear-to-br from-horizon to-oceanic rounded-3xl p-8 md:p-12 text-blackout relative overflow-hidden'
          >
            <div className='absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32'></div>
            <div className='absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24'></div>

            <div className='relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center'>
              <div className='text-center lg:text-left'>
                <h2 className='text-3xl md:text-4xl font-bold mb-4'>
                  Ready to Build Your Market?
                </h2>
                <p className='text-xl text-blackout/80 mb-8 max-w-2xl'>
                  Let&apos;s discuss how Markora can help your institution generate direct student enquiries and grow sustainably.
                </p>
                <div className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>
                  <Link
                    href='/contact'
                    title="Contact Markora"
                    className='inline-block bg-tailwind text-oceanic px-8 py-4 rounded-lg font-semibold hover:brightness-95 transition-all duration-300 hover:shadow-lg hover:-translate-y-1'
                  >
                    Book a Discovery Call
                  </Link>
                  <Link
                    href='/services'
                    title="View our services"
                    className='inline-block bg-transparent border-2 border-blackout text-blackout px-8 py-4 rounded-lg font-semibold hover:bg-blackout hover:text-oceanic transition-all duration-300'
                  >
                    Explore Our Services
                  </Link>
                </div>
              </div>
              <div className='flex justify-center'>
                <img
                  src="/illustration.png"
                  alt="Education growth illustration"
                  className='max-w-sm w-full rounded-lg'
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </BgLayout>
  )
}
export default AboutPage
