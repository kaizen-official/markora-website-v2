"use client";

import BgLayout from '@/components/layout/bgLayout'
import React from 'react'
import { motion } from 'motion/react'
import { IconHome, IconChevronRight, IconUsers, IconPalette, IconChartBar, IconHeartHandshake } from '@tabler/icons-react'
import Link from 'next/link'
import Testimonials from '@/components/sections/testimonials'

const services = [
  {
    id: 'student-acquisition',
    icon: IconUsers,
    code: '01',
    title: 'Student Acquisition',
    image: '/hero-1.jpg',
    summary: 'Direct enquiry systems tailored to your courses, intake cycles, and target markets.',
    description: 'We design and implement student acquisition systems that generate qualified enquiries directly to your institution. From landing pages and enquiry funnels to lead nurturing workflows, every element is built around your courses, intake calendars, and target demographics: not generic templates.',
    highlights: [
      'Enquiry funnel design aligned to intake cycles',
      'Lead qualification and routing to your admissions team',
      'Channel mix tailored to your course portfolio',
      'Performance tracking focused on enquiry quality, not vanity metrics',
    ],
  },
  {
    id: 'brand-strategy',
    icon: IconPalette,
    code: '02',
    title: 'Brand Strategy',
    image: '/hero-2.jpg',
    summary: 'Position your institution with clarity, credibility, and a narrative that resonates.',
    description: 'Your brand is how prospective students and partners perceive your institution before they ever enquire. We help you define positioning, refine messaging, and build a consistent identity across every touchpoint: so your marketing speaks with authority and authenticity.',
    highlights: [
      'Institutional positioning and value proposition',
      'Messaging frameworks for courses and audiences',
      'Visual identity guidance and brand guidelines',
      'Competitive differentiation in crowded education markets',
    ],
  },
  {
    id: 'digital-growth',
    icon: IconChartBar,
    code: '03',
    title: 'Digital Growth',
    image: '/hero-3.jpg',
    summary: 'Search, social, and content channels that drive sustained visibility and measurable enquiries.',
    description: 'Digital channels are where prospective students discover and evaluate education providers. We build integrated digital strategies: spanning search, social, content, and paid media: designed to increase visibility, drive qualified traffic, and convert interest into enquiries your team can action.',
    highlights: [
      'Search engine optimisation for course discovery',
      'Paid media campaigns with clear ROI focus',
      'Content strategy that builds authority and trust',
      'Social presence aligned to your institutional voice',
    ],
  },
  {
    id: 'partnerships',
    icon: IconHeartHandshake,
    code: '04',
    title: 'Partnerships',
    image: '/hero-4.jpg',
    summary: 'Collaborative growth models aligned to your enrolment goals: transparent and ethical.',
    description: 'Not every institution needs the same engagement model. We offer flexible partnership structures: from project-based campaigns to ongoing retainer relationships: always with transparency about scope, costs, and expected outcomes. Our goal is long-term alignment, not short-term transactions.',
    highlights: [
      'Flexible engagement models to suit your stage and budget',
      'Transparent reporting and shared accountability',
      'Ethical practices that protect your institutional reputation',
      'Long-term partnership focused on sustainable growth',
    ],
  },
];

function ServicesPage() {
  return (
    <BgLayout>
      {/* Hero Section */}
      <section className='relative h-[50vh] mt-27 lg:mt-20 flex items-center justify-center overflow-hidden'>
        <div className='absolute inset-0'>
          <img
            src="/hero-1.jpg"
            alt="Markora services"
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
            <span className='text-tailwind'>Services</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-6'>
              Our <span className='text-tailwind'>Services</span>
            </h1>
            <p className='text-xl md:text-2xl text-blackout/80 max-w-3xl mx-auto leading-relaxed'>
              Growth marketing capabilities for universities, colleges, RTOs, and training organisations: designed to build direct student pipelines you own.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className='py-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl md:text-5xl font-bold mb-4 text-oceanic'>
              What We <span className='text-horizon'>Deliver</span>
            </h2>
            <p className='text-lg text-muted-foreground max-w-3xl mx-auto'>
              Four core capabilities that help education providers generate direct student enquiries, strengthen their brand, and grow sustainably across Australia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Detail Sections */}
      {services.map((service, index) => {
        const Icon = service.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={service.id} id={service.id} className='py-10'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:[direction:rtl] lg:*:[direction:ltr]'}`}>

                <motion.div
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                >
                  <span className='text-tailwind text-sm font-semibold uppercase tracking-widest'>{service.code}</span>
                  <div className='flex items-center gap-4 mb-4 mt-2'>
                    <div className='w-14 h-14 bg-horizon rounded-xl flex items-center justify-center'>
                      <Icon size={28} className='text-blackout' />
                    </div>
                    <h2 className='text-3xl md:text-4xl font-bold text-oceanic'>{service.title}</h2>
                  </div>
                  <div className='w-20 h-1 bg-tailwind mb-6'></div>
                  <p className='text-lg text-muted-foreground mb-4 leading-relaxed font-medium'>{service.summary}</p>
                  <p className='text-lg text-muted-foreground mb-6 leading-relaxed'>{service.description}</p>
                  <ul className='space-y-3'>
                    {service.highlights.map((highlight, i) => (
                      <li key={i} className='flex items-start gap-3 text-muted-foreground'>
                        <span className='w-2 h-2 bg-tailwind rounded-full mt-2 shrink-0'></span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                  className='relative'
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className='rounded-2xl shadow-2xl w-full'
                  />
                  <div className='absolute -bottom-6 -right-6 w-64 h-64 bg-horizon/15 rounded-full blur-3xl -z-10'></div>
                </motion.div>

              </div>
            </div>
          </section>
        );
      })}

      <Testimonials />

      {/* CTA Section */}
      <section className='py-10'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='bg-linear-to-br from-horizon to-oceanic rounded-3xl p-12 text-blackout text-center relative overflow-hidden'
          >
            <div className='absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32'></div>
            <div className='absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24'></div>

            <div className='relative z-10'>
              <h2 className='text-3xl md:text-4xl font-bold mb-4'>
                Not sure where to start?
              </h2>
              <p className='text-xl text-blackout/80 mb-8 max-w-2xl mx-auto'>
                Book a discovery call and we will help you identify the right mix of services for your institution.
              </p>
              <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                <Link
                  href='/contact'
                  title="Book a discovery call"
                  className='inline-block bg-tailwind text-oceanic px-8 py-4 rounded-lg font-semibold hover:brightness-95 transition-all duration-300 hover:shadow-lg hover:-translate-y-1'
                >
                  Book a Discovery Call
                </Link>
                <Link
                  href='/process'
                  title="View our process"
                  className='inline-block bg-transparent border-2 border-blackout text-blackout px-8 py-4 rounded-lg font-semibold hover:bg-blackout hover:text-oceanic transition-all duration-300'
                >
                  See Our Process
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </BgLayout>
  )
}

export default ServicesPage
