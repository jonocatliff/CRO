import V1Hero from "@/components/v1/Hero";
import V1About from "@/components/v1/About";
import V1Services from "@/components/v1/Services";
import V1Projects from "@/components/v1/Projects";
import V1Testimonials from "@/components/v1/Testimonials";
import V1BlogSection from "@/components/v1/BlogSection";

export const metadata = {
  title: "MGarden — Landscaping & Garden Care",
  description: "Professional landscaping, plant care, and garden maintenance services.",
};

export default function HomePage() {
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
