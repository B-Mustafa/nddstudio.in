import { pageMetadata, pages } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import SelectedWork from "@/components/SelectedWork";
import { clientReviews } from "@/data/reviews";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import HostingerPartner from "@/components/HostingerPartner";

export const metadata = pageMetadata("/", pages["/"]);

export default function Home() {
  return (
    <>
      <Cursor />
      <main>
        <Navbar quoteHref="/contact?from=home#contact-form" />
        <Hero />
        <SelectedWork />
        <Services />
        <HostingerPartner />
        <Process />
        {clientReviews.length > 0 && <Testimonials />}
        <CTASection />
        <Footer animate={false} />
      </main>
    </>
  );
}
