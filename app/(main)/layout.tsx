import V1Header from "@/components/v1/Header";
import V1Footer from "@/components/v1/Footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-sans">
      <V1Header />
      <main id="main">{children}</main>
      <V1Footer />
    </div>
  );
}
