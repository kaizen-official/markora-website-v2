"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaEnvelope, FaTimes } from "react-icons/fa";
import { IconMessageCircle } from "@tabler/icons-react";
import { submitWebsiteForm } from "@/lib/submit-form-client";

function FloatCta() {
  const [isVisible, setIsVisible] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector("footer");
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (footerRect.top <= windowHeight) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
    };

    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledHandleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", throttledHandleScroll);
  }, []);

  useEffect(() => {
    if (showForm || showThankYou || showError) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showForm, showThankYou, showError]);

  useEffect(() => {
    if (showThankYou) {
      const timer = setTimeout(() => {
        setShowThankYou(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showThankYou]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.target;
    const formData = new FormData(form);

    try {
      const result = await submitWebsiteForm({
        formType: "cta",
        name: formData.get("name"),
        email: formData.get("email") || "Not provided",
        phone: formData.get("phone"),
        service: formData.get("service") || "General Inquiry",
        message: `Footer CTA Form - Source: ${window.location.pathname}`,
      });

      if (result.success) {
        setShowForm(false);
        setShowThankYou(true);
        form.reset();
      } else {
        setErrorMessage(result.error || "Failed to submit form. Please try again.");
        setShowError(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage("Something went wrong. Please try again or email us directly.");
      setShowError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isVisible) return null;

  return (
    <>
      <section className="fixed bottom-0 sm:hidden left-0 right-0 flex justify-center z-35">
        <div className="w-full flex shadow-2xl">
          <button
            type="button"
            onClick={() => setShowForm(true)}
            title="Book a Call"
            className="w-1/2 text-base bg-horizon text-blackout py-3 font-semibold hover:bg-oceanic hover:text-blackout transition-colors flex items-center justify-center"
          >
            Book a Call
          </button>

          <div className="w-1/2 bg-white flex">
            <Link
              href="mailto:support@markora.com.au"
              title="Email Markora"
              className="w-1/2 flex items-center justify-center hover:bg-light-grey transition-colors"
            >
              <FaEnvelope className="text-2xl text-horizon" />
            </Link>

            <Link
              href="/contact"
              title="Enquire"
              className="w-1/2 flex items-center justify-center hover:bg-light-grey transition-colors border-l border-light-grey"
            >
              <IconMessageCircle className="text-2xl text-horizon" stroke={1.5} />
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-lg shadow-2xl w-full max-w-md relative"
            >
              <button
                type="button"
                onClick={() => setShowForm(false)}
                title="Close form"
                className="absolute top-4 right-4 text-muted-foreground hover:text-oceanic transition-colors"
              >
                <FaTimes className="text-2xl" />
              </button>

              <div className="p-6">
                <h2 className="text-2xl font-bold text-oceanic mb-2">Book a Discovery Call</h2>
                <p className="text-muted-foreground mb-6">
                  Share your details and we will be in touch within one business day.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="float-name" className="block text-sm font-medium text-oceanic mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="float-name"
                      name="name"
                      required
                      className="w-full px-4 py-2 border border-light-grey rounded-lg focus:ring-2 focus:ring-horizon focus:border-transparent outline-none transition-all text-oceanic"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="float-email" className="block text-sm font-medium text-oceanic mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="float-email"
                      name="email"
                      className="w-full px-4 py-2 border border-light-grey rounded-lg focus:ring-2 focus:ring-horizon focus:border-transparent outline-none transition-all text-oceanic"
                      placeholder="you@institution.edu.au"
                    />
                  </div>

                  <div>
                    <label htmlFor="float-phone" className="block text-sm font-medium text-oceanic mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="float-phone"
                      name="phone"
                      required
                      className="w-full px-4 py-2 border border-light-grey rounded-lg focus:ring-2 focus:ring-horizon focus:border-transparent outline-none transition-all text-oceanic"
                      placeholder="Your contact number"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    title="Submit enquiry"
                    className="w-full bg-tailwind text-oceanic py-3 rounded-lg font-semibold hover:brightness-95 transition-colors mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      "Submit Enquiry"
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showThankYou && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-lg shadow-2xl w-full max-w-md relative p-8 text-center"
            >
              <button
                type="button"
                onClick={() => setShowThankYou(false)}
                title="Close"
                className="absolute top-4 right-4 text-muted-foreground hover:text-oceanic transition-colors"
              >
                <FaTimes className="text-2xl" />
              </button>

              <div className="w-20 h-20 bg-horizon/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-horizon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h2 className="text-3xl font-bold text-oceanic mb-3">Thank you</h2>
              <p className="text-muted-foreground text-lg mb-2">Your enquiry has been submitted.</p>
              <p className="text-muted-foreground text-sm">We&apos;ll be in touch within one business day.</p>
              <p className="text-muted-foreground text-xs mt-6">This window will close automatically in 5 seconds</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-lg shadow-2xl w-full max-w-md relative p-8 text-center"
            >
              <button
                type="button"
                onClick={() => setShowError(false)}
                title="Close"
                className="absolute top-4 right-4 text-muted-foreground hover:text-oceanic transition-colors"
              >
                <FaTimes className="text-2xl" />
              </button>

              <h2 className="text-2xl font-bold text-oceanic mb-3">Submission failed</h2>
              <p className="text-muted-foreground mb-6">{errorMessage}</p>

              <a
                href="mailto:support@markora.com.au"
                className="inline-block bg-horizon text-blackout px-6 py-3 rounded-lg font-semibold hover:bg-oceanic transition-colors"
              >
                Email support@markora.com.au
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default FloatCta;
