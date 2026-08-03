"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IconChevronDown } from "@tabler/icons-react";
import Link from "next/link";

const FAQS = [
  {
    question: "Who does Markora work with?",
    answer:
      "We partner with education providers across Australia — universities, colleges, RTOs, and training organisations. Our focus is institutional growth marketing and student acquisition, not student-facing course listings or application portals.",
  },
  {
    question: "How does your process work?",
    answer:
      "We follow a five-stage partnership: Discover (understand your institution and goals), Strategize (build a tailored acquisition plan), Launch (activate campaigns and enquiry pathways), Optimise (refine based on performance), and Grow (scale sustainable systems). Every stage is collaborative and transparent.",
  },
  {
    question: "How is Markora different from a typical marketing agency?",
    answer:
      "We specialise exclusively in education. That means we understand enrolment cycles, compliance considerations, and the difference between enquiry volume and enquiry quality. We are not a generalist agency applying retail or B2B playbooks to your institution.",
  },
  {
    question: "How is Markora different from education agents?",
    answer:
      "Agents typically operate on commission and control the student relationship. Markora helps you build direct acquisition channels — so enquiries come to your institution through your own brand, and you own the pipeline from first contact onward.",
  },
  {
    question: "What does direct student acquisition mean?",
    answer:
      "It means prospective students discover your institution, engage with your brand, and submit enquiries through channels you control — your website, campaigns, content, and events — rather than through third-party intermediaries who charge commission per enrolment.",
  },
  {
    question: "What timelines should we expect?",
    answer:
      "Timelines depend on your starting point and goals. Brand and digital foundations typically take several weeks to establish. Campaign activity can begin once strategy is agreed. We set realistic expectations during the discovery phase — no exaggerated turnaround promises.",
  },
  {
    question: "What happens in a discovery consultation?",
    answer:
      "A discovery call is a no-obligation conversation where we learn about your institution, current acquisition channels, enrolment targets, and challenges. You will receive honest guidance on whether Markora is the right fit — and if so, what a partnership could look like.",
  },
  {
    question: "Do you work with institutions outside Australia?",
    answer:
      "Our primary focus is Australian education providers. If you are an international institution with Australian operations or targeting the Australian market, we are happy to discuss your needs during a discovery call.",
  },
  {
    question: "What do you need from us to get started?",
    answer:
      "Typically we need clarity on your course portfolio, target student profiles, current marketing activity, and enrolment goals. Access to existing analytics and brand assets helps, but is not essential for an initial conversation.",
  },
  {
    question: "How do we get in touch?",
    answer:
      "You can submit an enquiry through our website form, book a discovery call, or email us directly at hello@markora.com.au. We aim to respond within one business day.",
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
    <section className="py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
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
            className="text-lg text-muted-foreground max-w-3xl mx-auto"
          >
            Common questions about how Markora partners with education providers —
            from our process to what direct acquisition means for your institution.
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
                onClick={() => toggleFaq(index)}
                title={openIndex === index ? "Collapse answer" : "Expand answer"}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-light-grey/30 transition-colors duration-300"
              >
                <h3 className="text-lg font-semibold text-oceanic pr-4">
                  {faq.question}
                </h3>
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
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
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
          <h3 className="text-3xl font-bold text-blackout mb-3">
            Still have questions?
          </h3>
          <p className="text-blackout/75 text-xl mb-6">
            We are happy to talk through your institution&apos;s goals in a discovery call.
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
