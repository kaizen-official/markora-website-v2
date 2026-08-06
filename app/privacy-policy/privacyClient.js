"use client";

import BgLayout from '@/components/layout/bgLayout'
import React from 'react'
import { motion } from 'motion/react'
import { IconHome, IconChevronRight } from '@tabler/icons-react'
import Link from 'next/link'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

function PrivacyPage() {
  return (
    <BgLayout>
      <section className='relative h-[50vh] mt-27 lg:mt-20 flex items-center justify-center overflow-hidden'>
        <div className='absolute inset-0'>
          <img
            src="/hero-2.jpg"
            alt="Privacy Policy"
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
            <span className='text-tailwind'>Privacy Policy</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-6'>
              Privacy <span className='text-tailwind'>Policy</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-10">
        <div className="container max-w-7xl mx-auto px-4 md:px-8 space-y-16">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-oceanic">1. Information We Collect</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                className="p-6 bg-white rounded-2xl shadow border border-light-grey/50"
                variants={fadeUp}
                transition={{ delay: 0.1 }}
              >
                <h3 className="text-xl font-semibold mb-3 text-oceanic">a) Personal Information</h3>
                <p className="mb-2 text-muted-foreground">
                  We may collect information that personally identifies you, such as:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>
                    Contact details: name, email address, phone number, institution name (when voluntarily provided - for enquiries, services, or consultation bookings).
                  </li>
                  <li>
                    Transactional data: details about services you request or engagement with Markora (if applicable).
                  </li>
                </ul>
              </motion.div>

              <motion.div
                className="p-6 bg-white rounded-2xl shadow border border-light-grey/50"
                variants={fadeUp}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-xl font-semibold mb-3 text-oceanic">b) Non-Personal Information</h3>
                <p className="mb-2 text-muted-foreground">Automatically collected when you use our Site, including:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Browser type, operating system, IP address, device type.</li>
                  <li>Pages you view, time spent, referring URLs, search terms, and other clickstream data.</li>
                  <li>Cookies and similar tracking technologies to enhance your browsing experience.</li>
                </ul>
              </motion.div>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">2. How We Use Your Information</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Provide and manage the requested services or resources.</li>
                <li>Respond to enquiries, comments, or customer support requests.</li>
                <li>Enhance and personalise your experience on our Site.</li>
                <li>Understand usage patterns to improve our Site and offerings.</li>
                <li>Communicate important information or updates about our services.</li>
                <li>Comply with legal obligations or enforce our policies.</li>
              </ul>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">3. Disclosure of Your Information</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>With service providers (hosting, IT support, analytics, etc.).</li>
                <li>During legal processes, if required by law.</li>
                <li>In the event of a business transfer (merger, acquisition, sale of assets).</li>
                <li>With your explicit consent for specific purposes.</li>
              </ul>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">4. Cookies &amp; Tracking Technologies</h2>
              <p className="mb-2 text-muted-foreground">We use cookies, web beacons, and similar methods to:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Remember your preferences.</li>
                <li>Analyse Site usage and performance.</li>
                <li>Serve relevant content and enhance functionality.</li>
              </ul>
              <p className="mt-2 text-muted-foreground">
                You can manage or disable cookies via your browser settings, but this may limit access to certain features.
              </p>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">5. Data Security &amp; Retention</h2>
              <p className="text-muted-foreground">
                We implement reasonable safeguards to protect your information from unauthorized access or misuse. We retain your Personal Information only as long as necessary to fulfill purposes outlined in this Policy, unless a longer retention period is legally required.
              </p>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">6. International Data Transfers</h2>
              <p className="text-muted-foreground">
                If your data is transferred internationally, we ensure appropriate protections - such as standard contractual clauses - are in place to maintain security and compliance with applicable Australian privacy legislation.
              </p>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">7. Your Rights</h2>
              <p className="mb-2 text-muted-foreground">Depending on applicable law, you may have rights to:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Access, correct, or update your personal information.</li>
                <li>Request deletion or restrict processing.</li>
                <li>Withdraw consent or object to certain processing.</li>
                <li>Lodge a complaint with a relevant data protection authority.</li>
              </ul>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">8. Children&apos;s Privacy</h2>
              <p className="text-muted-foreground">
                Our Site is intended for education providers and institutional representatives, not students under 18. We do not knowingly collect data from children. If we learn we have, we&apos;ll delete it immediately.
              </p>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">9. Third-Party Links</h2>
              <p className="text-muted-foreground">
                Our Site may contain links to third-party websites. We&apos;re not responsible for their privacy policies or content. Please review their policies before using those sites.
              </p>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">10. Updates to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Policy from time to time. The Effective Date at the top will reflect the latest revision. If we make significant changes, we&apos;ll notify you (e.g., via Site notice or email). Please review periodically.
              </p>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="p-6 bg-white rounded-2xl shadow border border-light-grey/50">
              <h2 className="text-2xl font-bold mb-4 text-oceanic">11. Contact Us</h2>
              <p className="mb-2 text-muted-foreground">
                If you have any questions about this Policy or wish to exercise your rights, contact us:
              </p>
              <ul className="list-disc list-inside text-muted-foreground">
                <li>
                  <span className="font-semibold text-oceanic">Company:</span> Markora
                </li>
                <li>
                  <span className="font-semibold text-oceanic">Email:</span> support@markora.com.au
                </li>
                <li>
                  <span className="font-semibold text-oceanic">Location:</span> Australia
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </BgLayout>
  )
}
export default PrivacyPage
