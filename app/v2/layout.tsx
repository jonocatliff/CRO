import StickyMobileCta from "@/components/v2/StickyMobileCta";
import PhoneClickTracker from "@/components/posthog/PhoneClickTracker";

export const metadata = {
  title: "Landscaping Services Toronto | MGarden",
  description:
    "Toronto's trusted landscaping team. Free on-site quote in 24 hours. Licensed, insured, 4.7★ on Trustpilot.",
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white pb-24 text-[#1a1a1a] font-sans md:pb-0">
      <main id="main">{children}</main>
      <StickyMobileCta />
      <PhoneClickTracker />
    </div>
  );
}
