"use client";

import Link from 'next/link'
import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react'
import { IconMenu2, IconX } from '@tabler/icons-react'
import { FaTimes } from 'react-icons/fa'
import { submitWebsiteForm } from '@/lib/submit-form-client'

function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hovered, setHovered] = useState(null);
    const [visible, setVisible] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [showThankYou, setShowThankYou] = useState(false);
    const [showError, setShowError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const ref = useRef(null);

    const { scrollY } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 100) {
            setVisible(true);
        } else {
            setVisible(false);
        }
    });

    useEffect(() => {
        if (showForm || showThankYou || showError) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [showForm, showThankYou, showError])

    useEffect(() => {
        if (showThankYou) {
            const timer = setTimeout(() => {
                setShowThankYou(false)
            }, 5000)
            return () => clearTimeout(timer)
        }
    }, [showThankYou])

    const navLinks = [
        { key: 'about', href: '/about', label: 'About' },
        { key: 'services', href: '/services', label: 'Services' },
        { key: 'process', href: '/process', label: 'Process' },
        { key: 'contact', href: '/contact', label: 'Contact' },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        const form = e.target
        const formData = new FormData(form)

        try {
            const result = await submitWebsiteForm({
                formType: 'cta',
                name: formData.get('name'),
                email: formData.get('email') || 'Not provided',
                phone: formData.get('phone'),
                service: formData.get('service') || 'Header Enquiry',
                message: `Header CTA - Source: ${window.location.pathname}`
            })

            if (result.success) {
                setShowForm(false)
                setShowThankYou(true)
                setIsSubmitting(false)
                form.reset()
            } else {
                console.error('Form submission failed:', result.error)
                setErrorMessage('Failed to submit your enquiry. Please try again or email support@markora.com.au.')
                setShowError(true)
                setIsSubmitting(false)
            }
        } catch (error) {
            console.error('Error:', error)
            setErrorMessage('Something went wrong. Please try again or email support@markora.com.au.')
            setShowError(true)
            setIsSubmitting(false)
        }
    }

    return (
        <header ref={ref}>
            {/* Desktop Header */}
            <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{
                    y: visible ? 0 : 0,
                    opacity: 1,
                    backdropFilter: visible ? "blur(10px)" : "none",
                    boxShadow: visible
                        ? "0 0 24px rgba(8, 24, 50, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(32, 58, 99, 0.04), 0 0 4px rgba(32, 58, 99, 0.08), 0 16px 68px rgba(8, 24, 50, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
                        : "0 10px 40px -10px rgba(8, 24, 50, 0.15)",
                    width: visible ? "90%" : "100%",
                    borderRadius: visible ? "0 0 30px 30px" : "0 0 1rem 1rem",
                }}
                transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 50,
                }}
                className='fixed top-0 left-0 right-0 hidden lg:flex flex-row justify-around mx-auto py-3 items-center rounded-b-2xl z-50 bg-blackout'
            >
                <div>
                    <Link href="/" title="Markora - Home">
                        <img src="/logo.png" alt="Markora logo" className='w-50' />
                    </Link>
                </div>

                <div>
                    <nav onMouseLeave={() => setHovered(null)} aria-label="Main navigation">
                        <ul className='flex flex-row justify-between gap-5 lg:gap-3 xl:gap-7 text-lg xl:text-xl text-oceanic'>
                            {navLinks.map((link) => (
                                <li key={link.key} className='relative'>
                                    <Link
                                        href={link.href}
                                        onMouseEnter={() => setHovered(link.key)}
                                        className='relative px-0 py-2 inline-block'
                                    >
                                        {hovered === link.key && (
                                            <motion.div
                                                layoutId="hovered"
                                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-tailwind"
                                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                            />
                                        )}
                                        <span className='relative z-20'>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className='flex flex-row items-center'>
                    <button
                        onClick={() => setShowForm(true)}
                        title="Book a discovery call"
                        className='bg-horizon text-blackout ml-4 hover:scale-105 rounded-2xl px-4 py-3 text-lg inline-block relative overflow-hidden transition-all duration-200 font-semibold'
                    >
                        <span className='relative z-10'>Book a Call</span>
                        <motion.div
                            className="absolute inset-0 w-full h-full"
                            initial={{ x: '-100%', opacity: 0 }}
                            animate={{
                                x: ['100%', '100%', '-100%'],
                                opacity: [0, 0.6, 0]
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                repeatDelay: 2.5,
                                ease: "easeInOut"
                            }}
                            style={{
                                background: 'linear-gradient(90deg, transparent, rgba(212, 177, 90, 0.5), transparent)',
                                transform: 'skewX(-20deg)'
                            }}
                        />
                    </button>
                </div>
            </motion.div>

            {/* Mobile Header */}
            <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 50,
                }}
                className='fixed top-0 left-0 right-0 bg-blackout flex lg:hidden flex-col max-w-[calc(100vw-2rem)] mx-auto mt-4 rounded-xl shadow-2xl z-50'
            >
                <div className='flex flex-row justify-between items-center px-4 py-4'>
                    <Link href="/" title="Markora - Home">
                        <img src="/logo.png" alt="Markora logo" className='w-55' />
                    </Link>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        title={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <IconX size={28} /> : <IconMenu2 size={28} />}
                    </button>
                </div>

                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className='overflow-hidden'
                        >
                            <nav className='px-4 pb-6' aria-label="Mobile navigation">
                                <ul className='flex flex-col gap-4 text-lg text-oceanic'>
                                    <li><Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
                                    {navLinks.map((link) => (
                                        <li key={link.key}>
                                            <Link href={link.href} onClick={() => setMobileMenuOpen(false)}>
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                                <div className='flex flex-col gap-3 mt-6'>
                                    <Link
                                        href="mailto:support@markora.com.au"
                                        className='text-center border border-light-grey rounded-md px-4 py-3 text-lg text-oceanic'
                                    >
                                        support@markora.com.au
                                    </Link>

                                    <button
                                        onClick={() => {
                                            setMobileMenuOpen(false);
                                            setShowForm(true);
                                        }}
                                        title="Book a discovery call"
                                        className='bg-horizon text-blackout text-center rounded-md px-4 py-3 text-lg relative overflow-hidden font-semibold'
                                    >
                                        <span className='relative z-10'>Book a Call</span>
                                        <motion.div
                                            className="absolute inset-0 w-full h-full"
                                            initial={{ x: '-100%', opacity: 0 }}
                                            animate={{
                                                x: ['100%', '100%', '-100%'],
                                                opacity: [0, 0.6, 0]
                                            }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: Infinity,
                                                repeatDelay: 3.5,
                                                ease: "easeInOut"
                                            }}
                                            style={{
                                                background: 'linear-gradient(90deg, transparent, rgba(212, 177, 90, 0.5), transparent)',
                                                transform: 'skewX(-20deg)'
                                            }}
                                        />
                                    </button>
                                </div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Enquire Modal */}
            {showForm && (
                <div className='fixed inset-0 bg-oceanic/80 flex items-center justify-center z-50 p-4'>
                    <div className='bg-blackout rounded-lg shadow-2xl w-full max-w-md relative animate-fadeIn'>
                        <button
                            onClick={() => setShowForm(false)}
                            title="Close enquiry form"
                            className='absolute top-4 right-4 text-muted-foreground hover:text-oceanic transition-colors'
                        >
                            <FaTimes className="text-2xl" />
                        </button>

                        <div className='p-6'>
                            <h2 className='text-2xl font-bold text-oceanic mb-2'>Book a Discovery Call</h2>
                            <p className='text-muted-foreground mb-6'>Share your details and we&apos;ll arrange a consultation tailored to your institution.</p>

                            <form onSubmit={handleSubmit} className='space-y-4'>
                                <div>
                                    <label htmlFor="header-name" className='block text-sm font-medium text-oceanic mb-1'>
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="header-name"
                                        name="name"
                                        required
                                        className='w-full px-4 py-2 border border-light-grey rounded-lg focus:ring-2 focus:ring-horizon focus:border-transparent outline-none transition-all text-oceanic bg-white'
                                        placeholder='Your name'
                                    />
                                </div>

                                <div>
                                    <label htmlFor="header-email" className='block text-sm font-medium text-oceanic mb-1'>
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="header-email"
                                        name="email"
                                        className='w-full px-4 py-2 border border-light-grey rounded-lg focus:ring-2 focus:ring-horizon focus:border-transparent outline-none transition-all text-oceanic bg-white'
                                        placeholder='your@institution.edu.au'
                                    />
                                </div>

                                <div>
                                    <label htmlFor="header-phone" className='block text-sm font-medium text-oceanic mb-1'>
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        id="header-phone"
                                        name="phone"
                                        required
                                        pattern="[0-9]{8,15}"
                                        className='w-full px-4 py-2 border border-light-grey rounded-lg focus:ring-2 focus:ring-horizon focus:border-transparent outline-none transition-all text-oceanic bg-white'
                                        placeholder='Your phone number'
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    title="Submit enquiry"
                                    className='w-full bg-tailwind text-oceanic py-3 rounded-lg font-semibold hover:brightness-95 transition-colors mt-6 disabled:opacity-70 disabled:cursor-not-allowed'
                                >
                                    {isSubmitting ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Submitting...
                                        </span>
                                    ) : (
                                        'Submit Enquiry'
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Thank You Modal */}
            {showThankYou && (
                <div className='fixed inset-0 bg-oceanic/80 flex items-center justify-center z-50 p-4'>
                    <div className='bg-blackout rounded-lg shadow-2xl w-full max-w-md relative animate-fadeIn p-8 text-center'>
                        <button
                            onClick={() => setShowThankYou(false)}
                            title="Close thank you message"
                            className='absolute top-4 right-4 text-muted-foreground hover:text-oceanic transition-colors'
                        >
                            <FaTimes className="text-2xl" />
                        </button>

                        <div className='w-20 h-20 bg-horizon/10 rounded-full flex items-center justify-center mx-auto mb-4'>
                            <svg className="w-10 h-10 text-horizon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>

                        <h2 className='text-3xl font-bold text-oceanic mb-3'>Thank You!</h2>
                        <p className='text-muted-foreground text-lg mb-2'>Your enquiry has been submitted successfully.</p>
                        <p className='text-muted-foreground text-sm'>We&apos;ll be in touch shortly to arrange your discovery call.</p>
                        <p className='text-muted-foreground/70 text-xs mt-6'>This window will close automatically in 5 seconds</p>
                    </div>
                </div>
            )}

            {/* Error Modal */}
            {showError && (
                <div className='fixed inset-0 bg-oceanic/80 flex items-center justify-center z-50 p-4'>
                    <div className='bg-blackout rounded-lg shadow-2xl w-full max-w-md relative animate-fadeIn p-8 text-center'>
                        <button
                            onClick={() => setShowError(false)}
                            title="Close error message"
                            className='absolute top-4 right-4 text-muted-foreground hover:text-oceanic transition-colors'
                        >
                            <FaTimes className="text-2xl" />
                        </button>

                        <h2 className='text-2xl font-bold text-oceanic mb-3'>Submission Failed</h2>
                        <p className='text-muted-foreground mb-6'>{errorMessage}</p>
                        <button
                            onClick={() => setShowError(false)}
                            title="Dismiss error"
                            className='inline-block bg-horizon text-blackout px-6 py-3 rounded-lg font-semibold hover:bg-oceanic hover:text-blackout transition-colors'
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Header
