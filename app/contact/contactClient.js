"use client";

import BgLayout from '@/components/layout/bgLayout'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { IconHome, IconChevronRight, IconMapPin, IconMail, IconCheck, IconX } from '@tabler/icons-react'
import Link from 'next/link'
import { submitWebsiteForm } from '@/lib/submit-form-client'

function ContactPage() {
  const [showThankYou, setShowThankYou] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    countryCode: '+61',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      countryCode: '+61',
      message: ''
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await submitWebsiteForm({
        formType: 'contact',
        name: formData.fullName,
        email: formData.email || 'Not provided',
        phone: `${formData.countryCode} ${formData.phone}`,
        subject: 'Contact Form Submission',
        message: formData.message || 'No message provided'
      });

      if (result.success) {
        resetForm();
        setShowThankYou(true);
      } else {
        console.error('Form submission failed:', result.error);
        setErrorMessage('Failed to submit your enquiry. Please try again or email support@markora.com.au.');
        setShowError(true);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setErrorMessage('Something went wrong. Please try again or email support@markora.com.au.');
      setShowError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <BgLayout>
      {/* Hero Section */}
      <section className='relative h-[50vh] mt-27 lg:mt-20 flex items-center justify-center overflow-hidden'>
        <div className='absolute inset-0'>
          <img
            src="/hero-2.jpg"
            alt="Contact Markora"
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
            <span className='text-tailwind'>Contact</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-6'>
              Get In <span className='text-tailwind'>Touch</span>
            </h1>
            <p className='text-xl md:text-2xl text-blackout/80 max-w-3xl mx-auto leading-relaxed'>
              Start a conversation about student acquisition, brand growth, or a discovery call tailored to your institution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className='py-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-5 gap-12'>

            {/* Form Column */}
            <div className='lg:col-span-3'>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className='bg-blackout rounded-2xl shadow-2xl p-8 md:p-12 border border-light-grey/50'
              >
                <h2 className='text-3xl md:text-4xl font-bold mb-2 text-oceanic'>Partnership Enquiry</h2>
                <p className='text-lg text-muted-foreground mb-8'>
                  Tell us about your institution and enrolment goals. We&apos;ll respond with next steps for a discovery call.
                </p>

                <form onSubmit={handleFormSubmit}>
                  <div className='mb-6'>
                    <label htmlFor='fullName' className='block text-sm font-semibold text-oceanic mb-2'>
                      Full Name *
                    </label>
                    <input
                      type='text'
                      id='fullName'
                      name='fullName'
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      className='w-full px-4 py-3 bg-white rounded-lg border border-light-grey focus:ring-2 focus:ring-horizon focus:border-transparent transition-all disabled:bg-light-grey text-oceanic'
                      placeholder='Your name'
                    />
                  </div>

                  <div className='mb-6'>
                    <label htmlFor='email' className='block text-sm font-semibold text-oceanic mb-2'>
                      Email Address
                    </label>
                    <input
                      type='email'
                      id='email'
                      name='email'
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                      className='w-full px-4 py-3 bg-white rounded-lg border border-light-grey focus:ring-2 focus:ring-horizon focus:border-transparent transition-all disabled:bg-light-grey text-oceanic'
                      placeholder='your@institution.edu.au'
                    />
                  </div>

                  <div className='mb-6'>
                    <label htmlFor='phone' className='block text-sm font-semibold text-oceanic mb-2'>
                      Phone Number *
                    </label>
                    <div className='flex gap-2'>
                      <select
                        name='countryCode'
                        value={formData.countryCode}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        title="Country code"
                        className='px-3 py-3 rounded-lg border border-light-grey focus:ring-2 focus:ring-horizon focus:border-transparent transition-all bg-white disabled:bg-light-grey text-oceanic'
                      >
                        <option value="+61">+61</option>
                        <option value="+64">+64</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                      </select>
                      <input
                        type='tel'
                        id='phone'
                        name='phone'
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        disabled={isSubmitting}
                        className='flex-1 px-4 py-3 bg-white rounded-lg border border-light-grey focus:ring-2 focus:ring-horizon focus:border-transparent transition-all disabled:bg-light-grey text-oceanic'
                        placeholder='Your phone number'
                      />
                    </div>
                  </div>

                  <div className='mb-6'>
                    <label htmlFor='message' className='block text-sm font-semibold text-oceanic mb-2'>
                      Message
                    </label>
                    <textarea
                      id='message'
                      name='message'
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      disabled={isSubmitting}
                      className='w-full px-4 py-3 bg-white rounded-lg border border-light-grey focus:ring-2 focus:ring-horizon focus:border-transparent transition-all disabled:bg-light-grey text-oceanic'
                      placeholder='Tell us about your institution, courses, and enrolment goals (optional)'
                    />
                  </div>

                  <button
                    type='submit'
                    disabled={isSubmitting}
                    title="Submit enquiry"
                    className='w-full bg-horizon text-blackout py-4 px-8 rounded-lg font-semibold text-lg hover:bg-oceanic hover:text-blackout transition-all duration-300 hover:shadow-lg hover:-translate-y-1 disabled:bg-stone disabled:cursor-not-allowed disabled:transform-none'
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
                  </button>
                </form>

                <div className='mt-8 text-center pt-8 border-t border-light-grey'>
                  <p className='text-muted-foreground'>
                    Prefer email? Reach us at{' '}
                    <a href='mailto:support@markora.com.au' className='text-horizon font-semibold hover:underline'>
                      support@markora.com.au
                    </a>
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Info Column */}
            <div className='lg:col-span-2'>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className='bg-white rounded-2xl shadow-xl p-8 mb-8 border border-light-grey/50'
              >
                <h3 className='text-2xl font-bold mb-6 text-horizon'>3 Easy Steps</h3>

                <div className='space-y-6'>
                  <div className='flex gap-4'>
                    <div className='shrink-0 w-10 h-10 bg-horizon text-blackout rounded-full flex items-center justify-center font-bold'>
                      1
                    </div>
                    <div>
                      <h4 className='font-bold text-oceanic mb-1'>Share Your Goals</h4>
                      <p className='text-sm text-muted-foreground'>Tell us about your institution, courses, and enrolment targets</p>
                    </div>
                  </div>

                  <div className='flex gap-4'>
                    <div className='shrink-0 w-10 h-10 bg-horizon text-blackout rounded-full flex items-center justify-center font-bold'>
                      2
                    </div>
                    <div>
                      <h4 className='font-bold text-oceanic mb-1'>Discovery Call</h4>
                      <p className='text-sm text-muted-foreground'>We explore your current channels, challenges, and opportunities together</p>
                    </div>
                  </div>

                  <div className='flex gap-4'>
                    <div className='shrink-0 w-10 h-10 bg-horizon text-blackout rounded-full flex items-center justify-center font-bold'>
                      3
                    </div>
                    <div>
                      <h4 className='font-bold text-oceanic mb-1'>Tailored Proposal</h4>
                      <p className='text-sm text-muted-foreground'>Receive a clear plan for building your direct student acquisition system</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className='bg-white rounded-2xl shadow-xl p-8 border border-light-grey/50'
              >
                <h3 className='text-2xl font-bold mb-6 text-oceanic'>Contact Information</h3>

                <div className='space-y-4'>
                  <div className='flex gap-3'>
                    <IconMapPin size={24} className='text-horizon shrink-0' />
                    <div>
                      <p className='font-semibold text-oceanic'>Location</p>
                      <p className='text-muted-foreground'>Australia</p>
                    </div>
                  </div>

                  <div className='flex gap-3'>
                    <IconMail size={24} className='text-horizon shrink-0' />
                    <div>
                      <p className='font-semibold text-oceanic'>Email</p>
                      <a href='mailto:support@markora.com.au' className='text-horizon hover:underline'>
                        support@markora.com.au
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Australia Visual Section */}
      {/* <section className='py-0'>
        <div className='relative w-full h-96 overflow-hidden'>
          <img
            src="/campus.jpg"
            alt="Serving education providers across Australia"
            className='w-full h-full object-cover'
          />
          <div className='absolute inset-0 bg-linear-to-r from-oceanic/95 via-oceanic/80 to-oceanic/60 flex items-center'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
              <h2 className='text-3xl md:text-4xl font-bold text-blackout mb-4'>
                Serving education providers across Australia
              </h2>
              <p className='text-lg text-blackout/75 max-w-xl'>
                From universities and colleges to RTOs and training organisations: we partner with institutions ready to build direct student pipelines.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Thank You Modal */}
      <AnimatePresence>
        {showThankYou && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='fixed inset-0 z-9999 flex items-center justify-center p-4 bg-oceanic/60'
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className='bg-blackout rounded-2xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl relative'
            >
              <button
                onClick={() => setShowThankYou(false)}
                title="Close thank you message"
                className='absolute top-4 right-4 w-8 h-8 bg-light-grey hover:bg-stone/30 rounded-full flex items-center justify-center transition-colors'
              >
                <IconX size={20} />
              </button>

              <div className='w-20 h-20 bg-horizon/10 rounded-full flex items-center justify-center mx-auto mb-6'>
                <IconCheck size={40} className='text-horizon' />
              </div>

              <h3 className='text-3xl font-bold text-oceanic mb-4'>Thank You!</h3>
              <p className='text-lg text-muted-foreground mb-6'>
                Your enquiry has been received. We&apos;ll be in touch shortly to arrange your discovery call.
              </p>

              <div className='bg-light-grey/50 rounded-lg p-4'>
                <p className='text-sm text-muted-foreground mb-2'>Questions in the meantime?</p>
                <a href='mailto:support@markora.com.au' className='text-horizon font-semibold hover:underline text-lg'>
                  support@markora.com.au
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Modal */}
      <AnimatePresence>
        {showError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='fixed inset-0 z-9999 flex items-center justify-center p-4 bg-oceanic/60'
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className='bg-blackout rounded-2xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl relative'
            >
              <button
                onClick={() => setShowError(false)}
                title="Close error message"
                className='absolute top-4 right-4 w-8 h-8 bg-light-grey hover:bg-stone/30 rounded-full flex items-center justify-center transition-colors'
              >
                <IconX size={20} />
              </button>

              <h3 className='text-2xl font-bold text-oceanic mb-4'>Submission Failed</h3>
              <p className='text-lg text-muted-foreground mb-6'>{errorMessage}</p>
              <button
                onClick={() => setShowError(false)}
                title="Dismiss error"
                className='inline-block bg-horizon text-blackout px-6 py-3 rounded-lg font-semibold hover:bg-oceanic transition-colors'
              >
                Try Again
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </BgLayout>
  )
}
export default ContactPage
