"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IconChevronDown } from "@tabler/icons-react";
import Link from "next/link";

const FAQS = [
  {
    question: "Who does Markora work with?",
    answer:
      "We partner with education providers across Australia: universities, colleges, RTOs, and training organisations. Our focus is institutional growth marketing and student acquisition, not student-facing course listings.",
  },
  {
    question: "How does your process work?",
    answer:
      "We follow five stages: Discover, Strategize, Launch, Optimise, and Grow. Every stage is collaborative and transparent. Visit our Process page for the full breakdown.",
  },
  {
    question: "How is Markora different from a typical marketing agency?",
    answer:
      "We specialise exclusively in education. That means we understand enrolment cycles, compliance considerations, and the difference between enquiry volume and enquiry quality.",
  },
  {
    question: "How is Markora different from education agents?",
    answer:
      "Agents typically operate on commission and control the student relationship. Markora helps you build direct acquisition channels so enquiries come through your own brand.",
  },
  {
    question: "What does direct student acquisition mean?",
    answer:
      "Prospective students discover your institution, engage with your brand, and submit enquiries through channels you control: your website, campaigns, content, and events.",
  },
  {
    question: "How do we get in touch?",
    answer:
      "Submit an enquiry through our website form, book a discovery call, or email us at support@markora.com.au. We aim to respond within one business day.",
  },
];

function Faqs() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-16 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-oceanic"
          >
            Frequently Asked <span className="text-horizon">Questions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Quick answers about how Markora partners with education providers.
          </motion.p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-linear-to-br from-light-grey/40 to-white border border-light-grey rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <button
                type="button"
                title={openIndex === index ? "Collapse answer" : "Expand answer"}
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-light-grey/20 transition-colors duration-300"
              >
                <h3 className="text-lg font-semibold text-oceanic pr-4">{faq.question}</h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0"
                >
                  <IconChevronDown size={24} className="text-horizon" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12 p-8 bg-horizon rounded-2xl"
        >
          <h3 className="text-3xl font-bold text-blackout mb-3">Still have questions?</h3>
          <p className="text-blackout/80 text-xl mb-6">
            Our team is happy to talk through your goals and whether Markora is the right fit.
          </p>
          <Link
            href="/contact"
            title="Contact Markora"
            className="inline-block bg-tailwind text-oceanic px-8 py-3 rounded-lg text-xl font-semibold hover:brightness-95 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default Faqs;
