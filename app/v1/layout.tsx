import V1Header from "@/components/v1/Header";
import V1Footer from "@/components/v1/Footer";

export const metadata = {
  title: "MGarden — Landscaping & Garden Care",
  description: "Professional landscaping, plant care, and garden maintenance services.",
};

export default function V1Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-sans">
      <V1Header />
      <main id="main">{children}</main>
      <V1Footer />
    </div>
  );
}
