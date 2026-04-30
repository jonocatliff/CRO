"use client";

import { useEffect, useState } from "react";
import { useFeatureFlagVariantKey } from "posthog-js/react";

import V1Hero from "@/components/v1/Hero";
import V1About from "@/components/v1/About";
import V1Services from "@/components/v1/Services";
import V1Projects from "@/components/v1/Projects";
import V1Testimonials from "@/components/v1/Testimonials";
import V1BlogSection from "@/components/v1/BlogSection";

import V2Hero from "./Hero";
import TrustpilotWidget from "./TrustpilotWidget";
import FounderVideo from "./FounderVideo";
import BrandLogos from "./BrandLogos";
import WhyToronto from "./WhyToronto";
import ServicesGrid from "./ServicesGrid";
import VideoTestimonials from "./VideoTestimonials";
import WrittenTestimonials from "./WrittenTestimonials";
import CaseStudies from "./CaseStudies";
import BlogStrip from "./BlogStrip";
import Faq from "./Faq";
import QuoteForm from "./QuoteForm";

// PostHog Experiment `ab-testing`:
//   - control → render the original v1 home content (basic, multi-section)
//   - test    → render the optimized v2 landing (form-focused, social-proofed)
// Both variants serve at the same /v2 URL.
export default function ABSwitcher() {
  const variant = useFeatureFlagVariantKey("ab-testing");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid SSR/CSR hydration mismatch — render nothing until client knows variant.
  if (!mounted) return <div className="min-h-screen" aria-hidden />;

  if (variant === "test") {
    return (
      <>
        <V2Hero />
        <TrustpilotWidget />
        <FounderVideo />
        <BrandLogos />
        <WhyToronto />
        <ServicesGrid />
        <VideoTestimonials />
        <WrittenTestimonials />
        <CaseStudies />
        <BlogStrip />
        <Faq />
        <QuoteForm />
      </>
    );
  }

  // Default to control on undefined / control / first paint.
  return (
    <>
      <V1Hero />
      <V1About />
      <V1Services />
      <V1Projects />
      <V1Testimonials />
      <V1BlogSection />
    </>
  );
}
