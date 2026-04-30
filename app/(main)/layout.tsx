import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import LocalBusinessJsonLd from "@/components/seo/LocalBusinessJsonLd";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <LocalBusinessJsonLd />
      <OrganizationJsonLd />
    </>
  );
}
