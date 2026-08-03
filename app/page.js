import BgLayout from "@/components/layout/bgLayout";
import { ConstructionExcellence } from "@/components/sections/excellence";
import Services from "@/components/sections/services";
import Testimonials from "@/components/sections/testimonials";
import WhyUS from "@/components/sections/why-us";
import Hero from "@/components/sections/hero";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const MissionVision = dynamic(() => import("@/components/sections/mission-vision"), {
  loading: () => <div className="h-48" />,
});
const ContactForm = dynamic(() => import("@/components/sections/form"), {
  loading: () => <div className="h-48" />,
});
const Offering = dynamic(() => import("@/components/sections/offering"), {
  loading: () => <div className="h-48" />,
});
const Faqs = dynamic(() => import("@/components/sections/faqs"), {
  loading: () => <div className="h-48" />,
});

export const metadata = {
  title: "Markora | Build Your Market — Student Acquisition for Education Providers",
  description:
    "MARKORA helps education providers generate direct student enquiries through ethical, data-driven marketing. Build sustainable acquisition systems and reduce reliance on intermediaries.",
  keywords:
    "student acquisition, education marketing Australia, university marketing, RTO marketing, college enquiries, Markora",
  openGraph: {
    title: "Markora — Build Your Market.",
    description:
      "Own your student pipeline. Build direct relationships. Grow without intermediaries.",
    url: "https://markora.com.au",
    siteName: "Markora",
    images: [
      {
        url: "https://markora.com.au/mockup-hero.png",
        width: 1200,
        height: 630,
        alt: "Markora",
      },
    ],
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Markora — Build Your Market.",
    description:
      "Direct student acquisition systems for education providers across Australia.",
    images: ["https://markora.com.au/mockup-hero.png"],
  },
  alternates: {
    canonical: "https://markora.com.au",
  },
};

export default function Home() {
  return (
    <BgLayout>
      <Hero />
      <Services />
      <WhyUS />
      <Suspense fallback={<div className="h-48" />}>
        <ConstructionExcellence />
      </Suspense>
      <Suspense fallback={<div className="h-48" />}>
        <MissionVision />
      </Suspense>
      <Suspense fallback={<div className="h-48" />}>
        <ContactForm />
      </Suspense>
      <Suspense fallback={<div className="h-48" />}>
        <Offering />
      </Suspense>
      <Suspense fallback={<div className="h-48" />}>
        <Testimonials />
      </Suspense>
      <Suspense fallback={<div className="h-48" />}>
        <Faqs />
      </Suspense>
    </BgLayout>
  );
}
