"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IconCheck, IconX, IconPhone, IconMail, IconUser } from "@tabler/icons-react";
import { submitWebsiteForm } from "@/lib/submit-form-client";

function ContactForm() {
  const [showThankYou, setShowThankYou] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (showThankYou) {
      const timer = setTimeout(() => {
        setShowThankYou(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showThankYou]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await submitWebsiteForm({
        formType: "cta",
        name: formData.name,
        email: formData.email || "Not provided",
        phone: formData.phone,
        service: "Home Page Form",
        message: `Home page enquiry - Source: ${window.location.pathname}`,
      });

      if (result.success) {
        resetForm();
        setShowThankYou(true);
      } else {
        setErrorMessage(result.error || "Failed to submit form. Please try again.");
        setShowError(true);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setErrorMessage("Failed to submit form. Please try again or email us directly.");
      setShowError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full py-16 lg:py-24 bg-linear-to-br from-oceanic via-horizon to-oceanic relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-blackout"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Ready to build your market?
            </h2>
            <p className="text-lg text-blackout/75 mb-8 leading-relaxed">
              Book a discovery call with our team. We work with education providers across
              Australia to design ethical, direct student acquisition strategies tailored to
              your institution.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <IconCheck size={24} className="text-tailwind" />
                </div>
                <div>
                  <p className="font-semibold text-lg">Discovery consultation</p>
                  <p className="text-blackout/65 text-sm">
                    Understand your goals, markets, and current acquisition channels
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <IconCheck size={24} className="text-tailwind" />
                </div>
                <div>
                  <p className="font-semibold text-lg">Custom growth roadmap</p>
                  <p className="text-blackout/65 text-sm">
                    A clear plan aligned to your enrolment calendar and course portfolio
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <IconCheck size={24} className="text-tailwind" />
                </div>
                <div>
                  <p className="font-semibold text-lg">Transparent partnership</p>
                  <p className="text-blackout/65 text-sm">
                    No exaggerated claims — honest guidance from sector specialists
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-10"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-oceanic mb-6">
              Book a Discovery Call
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-oceanic mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <IconUser size={20} className="text-muted-foreground" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full pl-12 pr-4 py-3 bg-light-grey/50 rounded-lg border border-light-grey focus:ring-2 focus:ring-horizon focus:border-transparent transition-all disabled:bg-light-grey text-oceanic"
                    placeholder="Your full name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-oceanic mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <IconMail size={20} className="text-muted-foreground" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full pl-12 pr-4 py-3 bg-light-grey/50 rounded-lg border border-light-grey focus:ring-2 focus:ring-horizon focus:border-transparent transition-all disabled:bg-light-grey text-oceanic"
                    placeholder="you@institution.edu.au"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-oceanic mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <IconPhone size={20} className="text-muted-foreground" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full pl-12 pr-4 py-3 bg-light-grey/50 rounded-lg border border-light-grey focus:ring-2 focus:ring-horizon focus:border-transparent transition-all disabled:bg-light-grey text-oceanic"
                    placeholder="Your contact number"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                title="Submit enquiry"
                className="w-full bg-tailwind text-oceanic py-4 px-8 rounded-lg font-semibold text-lg hover:brightness-95 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 disabled:bg-stone disabled:cursor-not-allowed disabled:transform-none"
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

              <p className="text-xs text-muted-foreground text-center">
                By submitting, you agree to our Terms of Service and Privacy Policy
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showThankYou && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-9999 flex items-center justify-center p-4 bg-black/60"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setShowThankYou(false)}
                title="Close"
                className="absolute top-4 right-4 w-8 h-8 bg-light-grey hover:bg-stone/30 rounded-full flex items-center justify-center transition-colors"
              >
                <IconX size={20} />
              </button>

              <div className="w-20 h-20 bg-horizon/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <IconCheck size={40} className="text-horizon" />
              </div>

              <h3 className="text-3xl font-bold text-oceanic mb-4">Thank you</h3>
              <p className="text-lg text-muted-foreground mb-6">
                We&apos;ve received your enquiry. Our team will be in touch within one business day.
              </p>

              <div className="bg-light-grey rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground mb-2">Prefer email?</p>
                <a
                  href="mailto:hello@markora.com.au"
                  className="text-horizon font-semibold hover:underline"
                >
                  hello@markora.com.au
                </a>
              </div>

              <p className="text-sm text-muted-foreground">
                This message will close automatically in 5 seconds
              </p>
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
            className="fixed inset-0 z-9999 flex items-center justify-center p-4 bg-black/60"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setShowError(false)}
                title="Close"
                className="absolute top-4 right-4 w-8 h-8 bg-light-grey hover:bg-stone/30 rounded-full flex items-center justify-center transition-colors"
              >
                <IconX size={20} />
              </button>

              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5">
                <IconX size={32} className="text-red-600" />
              </div>

              <h3 className="text-2xl font-bold text-oceanic mb-3">Submission failed</h3>
              <p className="text-muted-foreground mb-6">{errorMessage}</p>

              <a
                href="mailto:hello@markora.com.au"
                className="inline-block bg-horizon text-white px-6 py-3 rounded-lg font-semibold hover:bg-oceanic transition-colors"
              >
                Email hello@markora.com.au
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ContactForm;
